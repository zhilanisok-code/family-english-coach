import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFile } from "node:fs/promises";
import test from "node:test";

const contentModuleUrl = new URL("../v2/content/week-01.mjs", import.meta.url);
const minimumEnglishWords = [1210, 1145, 1210, 1155, 1215, 1180, 1210];

function listenerDetectiveSentenceLengths(episode) {
  const text = episode.segments.find((segment) => segment.text.startsWith("Listener detective moment."))?.text;
  assert.ok(text, `${episode.id} needs a listener detective segment`);
  return text
    .split(/(?<=[.!?])\s+/)
    .map((sentence) => sentence.match(/[A-Za-z]+(?:['’-][A-Za-z]+)*/g)?.length ?? 0)
    .filter(Boolean);
}

test("gives every episode exactly one listener detective moment", async () => {
  const { episodes } = await import(contentModuleUrl);

  for (const episode of episodes) {
    const detectiveMoments = episode.segments.filter((segment) => segment.text.startsWith("Listener detective moment."));
    assert.equal(detectiveMoments.length, 1, `${episode.id} has ${detectiveMoments.length} listener detective moments`);
  }
});

test("ships seven ordered episodes with three explicit calibration levels", async () => {
  const { episodes } = await import(contentModuleUrl);

  assert.equal(episodes.length, 7);
  assert.deepEqual(episodes.slice(0, 3).map((episode) => episode.level), ["gentle", "steady", "stretch"]);
  assert.deepEqual(episodes.map((episode) => episode.order), [1, 2, 3, 4, 5, 6, 7]);
  assert.equal(new Set(episodes.map((episode) => episode.id)).size, 7);
});

test("uses the approved natural female voice without episode-wide slowdown", async () => {
  const { episodes } = await import(contentModuleUrl);
  for (const episode of episodes) {
    const english = episode.segments.filter((segment) => segment.lang === "en");
    assert.deepEqual([...new Set(english.map((segment) => segment.voice))], ["Samantha"]);
    assert.deepEqual([...new Set(english.map((segment) => segment.rate))], [120]);
    assert.equal("audioTempo" in episode, false);
    assert.match(episode.audioSrc, /-natural-female-v2\.mp3$/);
    assert.equal(episode.durationLabel, "约8–10分钟");
  }
});

test("keeps calibration validation independent of non-increasing English word density", async () => {
  const { episodes } = await import(contentModuleUrl);
  const result = execFileSync(process.execPath, ["v2/scripts/verify-audio.mjs"], {
    cwd: new URL("..", import.meta.url),
    encoding: "utf8",
    env: { ...process.env, FFMPEG_PATH: process.env.FFMPEG_PATH ?? "/tmp/family-v2-tools/node_modules/ffmpeg-static/ffmpeg" },
  });
  const densityLine = result.match(/calibration density \(diagnostic\)\t(.+)/)?.[1];
  assert.ok(densityLine, "verify-audio must print diagnostic calibration density");
  const densities = [...densityLine.matchAll(/(\d+(?:\.\d+)?) English words\/min/g)].map((match) => Number(match[1]));

  assert.deepEqual(episodes.slice(0, 3).map((episode) => [...new Set(episode.segments.filter((segment) => segment.lang === "en").map((segment) => segment.rate))]), [[120], [120], [120]]);
  assert.equal(densities.length, 3);
  assert.equal(densities[0] < densities[1] && densities[1] < densities[2], false);
});

test("makes listener detective language progressively more complex across calibration episodes", async () => {
  const { episodes } = await import(contentModuleUrl);
  const metrics = episodes.slice(0, 3).map((episode) => {
    const lengths = listenerDetectiveSentenceLengths(episode);
    return { average: lengths.reduce((sum, length) => sum + length, 0) / lengths.length, longest: Math.max(...lengths) };
  });

  assert.ok(metrics[0].average < metrics[1].average && metrics[1].average < metrics[2].average, JSON.stringify(metrics));
  assert.ok(metrics[0].longest < metrics[1].longest && metrics[1].longest < metrics[2].longest, JSON.stringify(metrics));
});

test("keeps every episode original, bilingual, and mapped to a deterministic MP3", async () => {
  const { episodes } = await import(contentModuleUrl);
  const protectedNames = /conan|harry potter|柯南|哈利[·・ ]?波特/i;

  for (const episode of episodes) {
    assert.match(episode.audioSrc, /^\.\/audio\/week-01\/0[1-7]-[a-z0-9-]+-natural-female-v2\.mp3$/);
    assert.equal(episode.durationLabel, "约8–10分钟");
    assert.ok(episode.segments.some((segment) => segment.lang === "zh"));
    assert.ok(episode.segments.some((segment) => segment.lang === "en"));
    assert.ok(episode.segments.some((segment) => segment.pauseAfter >= 6));
    assert.doesNotMatch(episode.segments.map((segment) => segment.text).join(" "), protectedNames);
  }
});

test("provides a child-safe hint and a next-day hook without exposing the answer", async () => {
  const { episodes } = await import(contentModuleUrl);

  for (const episode of episodes) {
    assert.ok(episode.hook.length >= 10);
    assert.ok(episode.hint.length >= 6);
    assert.ok(episode.nextHook.length >= 8);
    assert.notEqual(episode.hint, episode.answer);
  }
});

test("contains enough spoken story for a natural eight-to-ten-minute episode", async () => {
  const { episodes } = await import(contentModuleUrl);

  for (const episode of episodes) {
    const englishWords = episode.segments
      .filter((segment) => segment.lang === "en")
      .flatMap((segment) => segment.text.match(/[A-Za-z]+(?:['’-][A-Za-z]+)*/g) ?? []);
    const longPauses = episode.segments.filter((segment) => segment.pauseAfter >= 6);

    assert.ok(
      englishWords.length >= minimumEnglishWords[episode.order - 1],
      `${episode.id} has only ${englishWords.length} English words; needs ${minimumEnglishWords[episode.order - 1]}`,
    );
    assert.ok(longPauses.length >= 2, `${episode.id} needs at least two thinking pauses`);
  }
});
