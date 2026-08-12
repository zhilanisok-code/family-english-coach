import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { chmod, cp, mkdtemp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, resolve } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const testDirectory = dirname(fileURLToPath(import.meta.url));
const rendererSource = resolve(testDirectory, "../v2/scripts/render-audio.mjs");

async function writeExecutable(path, source) {
  await writeFile(path, source, "utf8");
  await chmod(path, 0o755);
}

test("renders natural female speech as mono 24 kHz MP3 without whole-track speed filtering", async (t) => {
  const fixtureDirectory = await mkdtemp(resolve(tmpdir(), "family-v2-render-test-"));
  t.after(() => rm(fixtureDirectory, { recursive: true, force: true }));

  const scriptsDirectory = resolve(fixtureDirectory, "scripts");
  const contentDirectory = resolve(fixtureDirectory, "content");
  const binDirectory = resolve(fixtureDirectory, "bin");
  const logPath = resolve(fixtureDirectory, "commands.log");
  const rendererPath = resolve(scriptsDirectory, "render-audio.mjs");
  await Promise.all([mkdir(scriptsDirectory, { recursive: true }), mkdir(contentDirectory, { recursive: true }), mkdir(binDirectory, { recursive: true })]);
  await cp(rendererSource, rendererPath);
  await writeFile(resolve(contentDirectory, "week-01.mjs"), `
export const episodes = [{
  id: "fixture",
  order: 1,
  level: "gentle",
  title: "Fixture",
  audioSrc: "./audio/week-01/01-fixture-natural-female-v2.mp3",
  durationLabel: "约8–10分钟",
  segments: [
    { lang: "en", voice: "Samantha", rate: 120, text: "A short fixture sentence.", pauseAfter: 1 },
    { lang: "zh", voice: "Tingting", rate: 165, text: "一段中文。", pauseAfter: 0 }
  ]
}];
`, "utf8");
  await writeExecutable(resolve(binDirectory, "say"), `#!/usr/bin/env bash
printf 'say %s\\n' "$*" >> "$COMMAND_LOG"
output=""
for ((index=1; index<=$#; index++)); do
  if [ "\${!index}" = "-o" ]; then
    next=$((index + 1))
    output="\${!next}"
  fi
done
printf 'aiff' > "$output"
`);
  await writeExecutable(resolve(binDirectory, "ffmpeg"), `#!/usr/bin/env bash
printf 'ffmpeg %s\\n' "$*" >> "$COMMAND_LOG"
last="\${!#}"
if [ "$last" = "-" ]; then
  printf 'Duration: 00:08:30.00\\n' >&2
else
  printf 'audio' > "$last"
fi
`);
  await writeExecutable(resolve(binDirectory, "python3"), `#!/usr/bin/env bash
printf 'python3 %s\\n' "$*" >> "$COMMAND_LOG"
`);

  execFileSync(process.execPath, [rendererPath], {
    env: {
      ...process.env,
      COMMAND_LOG: logPath,
      FFMPEG_PATH: resolve(binDirectory, "ffmpeg"),
      ONLY_EPISODE: "fixture",
      PATH: `${binDirectory}:${process.env.PATH}`,
    },
    stdio: "pipe",
  });

  const commandLog = await readFile(logPath, "utf8");
  assert.match(commandLog, /say -v Samantha -r 120/);
  const finalFfmpeg = commandLog.split("\n").filter((line) => line.startsWith("ffmpeg ") && line.endsWith(".mp3")).at(-1);
  assert.ok(finalFfmpeg, "renderer must invoke FFmpeg to encode the final MP3");
  assert.match(finalFfmpeg, /-ac 1/);
  assert.match(finalFfmpeg, /-ar 24000/);
  assert.match(finalFfmpeg, /-codec:a libmp3lame/);
  assert.doesNotMatch(commandLog, /atempo/);
  assert.doesNotMatch(commandLog, /-filter:a/);
});
