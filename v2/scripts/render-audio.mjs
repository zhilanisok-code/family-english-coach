import { spawnSync } from "node:child_process";
import { mkdtemp, mkdir, rm, stat, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

import { episodes } from "../content/week-01.mjs";

const scriptDirectory = dirname(fileURLToPath(import.meta.url));
const v2Directory = resolve(scriptDirectory, "..");
const outputDirectory = resolve(v2Directory, "audio/week-01");
const ffmpegPath = process.env.FFMPEG_PATH || "/tmp/family-v2-tools/node_modules/ffmpeg-static/ffmpeg";
const temporaryDirectory = await mkdtemp(resolve(tmpdir(), "family-language-v2-audio-"));
const packOnly = process.env.PACK_ONLY === "1";
const selectedEpisodes = process.env.ONLY_EPISODE
  ? episodes.filter((episode) => episode.id === process.env.ONLY_EPISODE)
  : episodes;

if (selectedEpisodes.length === 0) {
  throw new Error(`Unknown ONLY_EPISODE: ${process.env.ONLY_EPISODE}`);
}

function run(command, args, options = {}) {
  const result = spawnSync(command, args, { encoding: "utf8", ...options });
  if (result.status !== 0) {
    const detail = [result.stdout, result.stderr].filter(Boolean).join("\n").trim();
    throw new Error(`${command} failed${detail ? `:\n${detail}` : ""}`);
  }
  return result;
}

function readDurationSeconds(filePath) {
  const result = spawnSync(ffmpegPath, ["-hide_banner", "-i", filePath, "-f", "null", "-"], { encoding: "utf8" });
  const match = result.stderr.match(/Duration:\s*(\d+):(\d+):(\d+(?:\.\d+)?)/);
  if (!match) throw new Error(`Could not read duration for ${filePath}`);
  return Number(match[1]) * 3600 + Number(match[2]) * 60 + Number(match[3]);
}

function formatDuration(seconds) {
  const rounded = Math.round(seconds);
  return `${Math.floor(rounded / 60)}:${String(rounded % 60).padStart(2, "0")}`;
}

const writeUtf8ZipScript = String.raw`
import sys
import zipfile

output_path, folder_name, *pairs = sys.argv[1:]
if len(pairs) % 2:
    raise ValueError("ZIP entries must be source/name pairs")

with zipfile.ZipFile(output_path, "w", compression=zipfile.ZIP_STORED, allowZip64=False) as archive:
    folder = zipfile.ZipInfo(folder_name)
    folder.external_attr = 0o40755 << 16
    archive.writestr(folder, b"")
    for source_path, archive_name in zip(pairs[::2], pairs[1::2]):
        archive.write(source_path, archive_name)
`;

function writeUtf8Zip(packPath, entries) {
  const folderName = "今晚英语笑谜/";
  const pairs = entries.flatMap(({ sourcePath, archiveName }) => [sourcePath, archiveName]);
  run("python3", ["-c", writeUtf8ZipScript, packPath, folderName, ...pairs]);
}

await mkdir(outputDirectory, { recursive: true });

const results = [];

try {
  for (const episode of selectedEpisodes) {
    const basename = episode.audioSrc.split("/").at(-1);
    const concatFile = resolve(temporaryDirectory, `${episode.id}-concat.txt`);
    const mp3File = resolve(outputDirectory, basename);
    const concatEntries = [];

    if (!packOnly) for (const [index, segment] of episode.segments.entries()) {
      const stem = `${episode.id}-${String(index + 1).padStart(2, "0")}`;
      const speechFile = resolve(temporaryDirectory, `${stem}.txt`);
      const aiffFile = resolve(temporaryDirectory, `${stem}.aiff`);
      const voice = segment.voice || (segment.lang === "zh" ? "Tingting" : "Daniel");
      const rate = Number.isFinite(segment.rate) ? segment.rate : segment.lang === "zh" ? 165 : 118;
      const pauseSeconds = Math.max(0, Number(segment.pauseAfter) || 0);

      await writeFile(speechFile, String(segment.text), "utf8");
      run("say", ["-v", voice, "-r", String(rate), "-f", speechFile, "-o", aiffFile]);
      concatEntries.push(`file '${aiffFile}'`);

      if (pauseSeconds > 0) {
        const silenceFile = resolve(temporaryDirectory, `${stem}-pause.aiff`);
        run(ffmpegPath, [
          "-hide_banner", "-loglevel", "error", "-y",
          "-f", "lavfi",
          "-i", "anullsrc=r=22050:cl=mono",
          "-t", String(pauseSeconds),
          "-codec:a", "pcm_s16be",
          silenceFile,
        ]);
        concatEntries.push(`file '${silenceFile}'`);
      }
    }

    if (!packOnly) {
      await writeFile(concatFile, concatEntries.join("\n"), "utf8");
      const audioTempo = Number.isFinite(episode.audioTempo) ? episode.audioTempo : 0.67;
      if (audioTempo < 0.5 || audioTempo > 2) {
        throw new Error(`${episode.id} has invalid audio tempo ${audioTempo}`);
      }
      run(ffmpegPath, [
        "-hide_banner", "-loglevel", "error", "-y",
        "-f", "concat",
        "-safe", "0",
        "-i", concatFile,
        "-map_metadata", "-1",
        "-ac", "1",
        "-ar", "24000",
        "-filter:a", `atempo=${audioTempo}`,
        "-codec:a", "libmp3lame",
        "-b:a", "40k",
        mp3File,
      ]);
    }

    const durationSeconds = readDurationSeconds(mp3File);
    const fileStats = await stat(mp3File);
    if (durationSeconds < 720 || durationSeconds > 990) {
      throw new Error(`${basename} has unexpected duration ${formatDuration(durationSeconds)}; expected 12:00–16:30`);
    }
    if (fileStats.size >= 10 * 1024 * 1024) {
      throw new Error(`${basename} is ${fileStats.size} bytes; expected less than 10 MB`);
    }

    results.push({ episode, basename, durationSeconds, bytes: fileStats.size });
    process.stdout.write(`${basename}\t${formatDuration(durationSeconds)}\t${(fileStats.size / 1024 / 1024).toFixed(2)} MB\n`);
  }

  if (selectedEpisodes.length === episodes.length) {
    const readme = [
      "今晚英语笑谜｜第 1 周 K9 Pro 音频",
      "",
      "请在倾听者中建立固定文件夹“今晚英语笑谜”，按周一到周日顺序传入以下 7 个 MP3。",
      "网页不会自动播放；孩子在设备上自己点开当天一集。网页播完会停止，K9 Pro 是否自动跳到下一集请先实机确认。",
      "",
      ...results.map(({ episode, basename, durationSeconds, bytes }) =>
        `周${"一二三四五六日"[episode.order - 1]}｜${episode.title}｜${basename}｜${formatDuration(durationSeconds)}｜${(bytes / 1024 / 1024).toFixed(2)} MB`,
      ),
      "",
      "实机试运行前，请确认 K9 Pro 的排序、播放结束行为，以及自传 MP3 是否进入家长端播放记录。",
      "",
    ].join("\n");
    const readmePath = resolve(outputDirectory, "README.txt");
    const packPath = resolve(outputDirectory, "week-01-k9-pack.zip");

    await writeFile(readmePath, readme, "utf8");
    const packEntries = [];
    for (const { episode, basename } of [...results].sort((left, right) => left.episode.order - right.episode.order)) {
      const weekday = `周${"一二三四五六日"[episode.order - 1]}`;
      const transferName = `${String(episode.order).padStart(2, "0")}-${weekday}-${episode.title}.mp3`;
      packEntries.push({
        sourcePath: resolve(outputDirectory, basename),
        archiveName: `今晚英语笑谜/${transferName}`,
      });
    }
    packEntries.push({ sourcePath: readmePath, archiveName: "今晚英语笑谜/使用说明.txt" });
    await rm(packPath, { force: true });
    writeUtf8Zip(packPath, packEntries);
  }
} finally {
  await rm(temporaryDirectory, { recursive: true, force: true });
}
