import { spawnSync } from "node:child_process";
import { readFile, stat } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

import { episodes } from "../content/week-01.mjs";

const scriptDirectory = dirname(fileURLToPath(import.meta.url));
const v2Directory = resolve(scriptDirectory, "..");
const audioDirectory = resolve(v2Directory, "audio/week-01");
const ffmpegPath = process.env.FFMPEG_PATH || "/tmp/family-v2-tools/node_modules/ffmpeg-static/ffmpeg";

function run(command, args) {
  const result = spawnSync(command, args, { encoding: "utf8" });
  if (result.status !== 0) {
    throw new Error(`${command} failed:\n${[result.stdout, result.stderr].filter(Boolean).join("\n")}`);
  }
  return `${result.stdout}\n${result.stderr}`;
}

function durationFrom(output) {
  const match = output.match(/Duration:\s*(\d+):(\d+):(\d+(?:\.\d+)?)/);
  if (!match) throw new Error("Missing duration metadata");
  return Number(match[1]) * 3600 + Number(match[2]) * 60 + Number(match[3]);
}

function formatDuration(seconds) {
  const rounded = Math.round(seconds);
  return `${Math.floor(rounded / 60)}:${String(rounded % 60).padStart(2, "0")}`;
}

function readCentralDirectoryEntries(archive) {
  const endOfCentralDirectory = archive.lastIndexOf(Buffer.from([0x50, 0x4b, 0x05, 0x06]));
  if (endOfCentralDirectory === -1) throw new Error("K9 pack is missing the ZIP end-of-central-directory record");

  const entryCount = archive.readUInt16LE(endOfCentralDirectory + 10);
  let offset = archive.readUInt32LE(endOfCentralDirectory + 16);
  const entries = [];
  for (let index = 0; index < entryCount; index += 1) {
    if (archive.readUInt32LE(offset) !== 0x02014b50) throw new Error("K9 pack has an invalid central-directory record");
    const flags = archive.readUInt16LE(offset + 8);
    const filenameLength = archive.readUInt16LE(offset + 28);
    const extraLength = archive.readUInt16LE(offset + 30);
    const commentLength = archive.readUInt16LE(offset + 32);
    entries.push({
      flags,
      name: archive.subarray(offset + 46, offset + 46 + filenameLength).toString("utf8"),
    });
    offset += 46 + filenameLength + extraLength + commentLength;
  }
  return entries;
}

function assertK9PackLayout(entries) {
  const folderName = "今晚英语笑谜/";
  const expectedMp3Names = episodes.map((episode) =>
    `${folderName}${String(episode.order).padStart(2, "0")}-周${"一二三四五六日"[episode.order - 1]}-${episode.title}.mp3`,
  );
  const actualMp3Names = entries.filter(({ name }) => name.endsWith(".mp3")).map(({ name }) => name);

  if (!entries.every(({ flags }) => flags & 0x0800)) {
    throw new Error("K9 pack must set the UTF-8 filename flag on every central-directory entry");
  }
  if (!entries.some(({ name }) => name === folderName) || !entries.some(({ name }) => name === `${folderName}使用说明.txt`)) {
    throw new Error("K9 pack is missing its Chinese folder or usage instructions");
  }
  if (JSON.stringify(actualMp3Names) !== JSON.stringify(expectedMp3Names)) {
    throw new Error(`K9 pack MP3 order is invalid: ${actualMp3Names.join(", ")}`);
  }
}

function assertAudibleEdge(filePath, edge) {
  const seekArgs = edge === "opening" ? ["-t", "20"] : ["-sseof", "-20"];
  const output = run(ffmpegPath, [
    "-hide_banner", ...seekArgs, "-i", filePath,
    "-af", "volumedetect", "-f", "null", "-",
  ]);
  const meanVolume = Number(output.match(/mean_volume:\s*(-?\d+(?:\.\d+)?) dB/)?.[1]);
  if (!Number.isFinite(meanVolume) || meanVolume <= -45) {
    throw new Error(`${edge} is unexpectedly silent: ${filePath}`);
  }
}

const audioEvidence = [];

for (const episode of episodes) {
  const basename = episode.audioSrc.split("/").at(-1);
  const filePath = resolve(audioDirectory, basename);
  const fileStats = await stat(filePath);
  const output = run(ffmpegPath, [
    "-hide_banner", "-i", filePath,
    "-af", "silencedetect=noise=-48dB:d=5", "-f", "null", "-",
  ]);
  const duration = durationFrom(output);
  const longPauses = [...output.matchAll(/silence_duration:\s*(\d+(?:\.\d+)?)/g)]
    .map((match) => Number(match[1]))
    .filter((seconds) => seconds >= 8);

  if (!/Audio:\s*mp3/i.test(output) || !/24000 Hz, mono/i.test(output)) {
    throw new Error(`${basename} is not a mono 24 kHz MP3`);
  }
  if (duration < 720 || duration > 990) {
    throw new Error(`${basename} duration ${formatDuration(duration)} is outside 12:00–16:30`);
  }
  if (fileStats.size <= 0 || fileStats.size >= 10 * 1024 * 1024) {
    throw new Error(`${basename} has invalid size ${fileStats.size}`);
  }
  if (longPauses.length < 2) {
    throw new Error(`${basename} has only ${longPauses.length} detectable thinking pauses`);
  }

  assertAudibleEdge(filePath, "opening");
  assertAudibleEdge(filePath, "ending");
  audioEvidence.push({ episode, duration });
  process.stdout.write(`${basename}\t${formatDuration(duration)}\t${longPauses.length} thinking pauses\n`);
}

const calibrationDensity = audioEvidence.slice(0, 3).map(({ episode, duration }) => {
  const englishWords = episode.segments
    .filter((segment) => segment.lang === "en")
    .flatMap((segment) => segment.text.match(/[A-Za-z]+(?:['’-][A-Za-z]+)*/g) ?? [])
    .length;
  return englishWords / (duration / 60);
});
if (!(calibrationDensity[0] < calibrationDensity[1] && calibrationDensity[1] < calibrationDensity[2])) {
  throw new Error(`Calibration audio density must increase: ${calibrationDensity.map((value) => value.toFixed(1)).join(" / ")}`);
}
process.stdout.write(`calibration density\t${calibrationDensity.map((value) => `${value.toFixed(1)} English words/min`).join(" < ")}\n`);

const packPath = resolve(audioDirectory, "week-01-k9-pack.zip");
const packStats = await stat(packPath);
if (packStats.size <= 0 || packStats.size >= 100 * 1024 * 1024) {
  throw new Error(`K9 pack has invalid size ${packStats.size}`);
}
assertK9PackLayout(readCentralDirectoryEntries(await readFile(packPath)));
run("/usr/bin/unzip", ["-t", packPath]);
process.stdout.write(`week-01-k9-pack.zip\t${(packStats.size / 1024 / 1024).toFixed(2)} MB\tarchive OK\n`);
