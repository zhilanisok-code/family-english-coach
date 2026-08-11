import assert from "node:assert/strict";
import test from "node:test";

const contentModuleUrl = new URL("../v2/content/week-01.mjs", import.meta.url);

test("ships seven ordered episodes with three explicit calibration levels", async () => {
  const { episodes } = await import(contentModuleUrl);

  assert.equal(episodes.length, 7);
  assert.deepEqual(episodes.slice(0, 3).map((episode) => episode.level), ["gentle", "steady", "stretch"]);
  assert.deepEqual(episodes.map((episode) => episode.order), [1, 2, 3, 4, 5, 6, 7]);
  assert.equal(new Set(episodes.map((episode) => episode.id)).size, 7);
});

test("writes the three calibration levels into every spoken English segment", async () => {
  const { episodes } = await import(contentModuleUrl);
  const calibration = episodes.slice(0, 3);
  const rates = calibration.map((episode) => {
    const spokenRates = new Set(episode.segments.filter((segment) => segment.lang === "en").map((segment) => segment.rate));
    assert.equal(spokenRates.size, 1, `${episode.id} must have one actual English playback rate`);
    return [...spokenRates][0];
  });

  assert.deepEqual(rates, [64, 72, 76]);
  assert.ok(rates[0] < rates[1] && rates[1] < rates[2], "calibration rates must strictly increase");
  assert.deepEqual(
    calibration.map((episode) => episode.audioTempo),
    [0.6, 0.67, 0.67],
    "the gentle master must remain audibly slower after synthesis",
  );
  for (const episode of episodes.slice(3)) {
    assert.deepEqual(
      [...new Set(episode.segments.filter((segment) => segment.lang === "en").map((segment) => segment.rate))],
      [72],
      `${episode.id} should keep the standard playback rate`,
    );
  }
});

test("keeps every episode original, bilingual, and mapped to a deterministic MP3", async () => {
  const { episodes } = await import(contentModuleUrl);
  const protectedNames = /conan|harry potter|柯南|哈利[·・ ]?波特/i;

  for (const episode of episodes) {
    assert.match(episode.audioSrc, /^\.\/audio\/week-01\/0[1-7]-[a-z0-9-]+\.mp3$/);
    assert.equal(episode.durationLabel, "约15分钟");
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

test("contains enough spoken story for a real ten-to-fifteen-minute episode", async () => {
  const { episodes } = await import(contentModuleUrl);

  for (const episode of episodes) {
    const englishWords = episode.segments
      .filter((segment) => segment.lang === "en")
      .flatMap((segment) => segment.text.match(/[A-Za-z]+(?:['’-][A-Za-z]+)*/g) ?? []);
    const longPauses = episode.segments.filter((segment) => segment.pauseAfter >= 6);

    assert.ok(englishWords.length >= 1000, `${episode.id} has only ${englishWords.length} English words`);
    assert.ok(longPauses.length >= 2, `${episode.id} needs at least two thinking pauses`);
  }
});
