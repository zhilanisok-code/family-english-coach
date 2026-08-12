import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import test from "node:test";

import { episodes } from "../v2/content/week-01.mjs";

const packUrl = new URL("../v2/audio/week-01/week-01-k9-pack.zip", import.meta.url);

function centralDirectoryEntries(archive) {
  const endOfCentralDirectory = archive.lastIndexOf(Buffer.from([0x50, 0x4b, 0x05, 0x06]));
  assert.notEqual(endOfCentralDirectory, -1, "ZIP end-of-central-directory record is missing");

  const entryCount = archive.readUInt16LE(endOfCentralDirectory + 10);
  let offset = archive.readUInt32LE(endOfCentralDirectory + 16);
  const entries = [];
  for (let index = 0; index < entryCount; index += 1) {
    assert.equal(archive.readUInt32LE(offset), 0x02014b50, "central-directory signature is invalid");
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

test("K9 pack marks Chinese filenames as UTF-8 and keeps the seven MP3 entries ordered", async () => {
  const entries = centralDirectoryEntries(await readFile(packUrl));
  const mp3Names = entries.filter(({ name }) => name.endsWith(".mp3")).map(({ name }) => name);
  const expectedMp3Names = episodes.map((episode) =>
    `今晚英语笑谜/${String(episode.order).padStart(2, "0")}-周${"一二三四五六日"[episode.order - 1]}-${episode.title}.mp3`,
  );

  assert.ok(entries.every(({ flags }) => flags & 0x0800), "every ZIP entry must set the UTF-8 filename flag");
  assert.deepEqual(mp3Names, expectedMp3Names);

  const readme = spawnSync("/usr/bin/unzip", ["-p", fileURLToPath(packUrl), "今晚英语笑谜/使用说明.txt"], { encoding: "utf8" });
  assert.equal(readme.status, 0, readme.stderr);
  for (const name of expectedMp3Names) {
    assert.match(readme.stdout, new RegExp(`｜${name.slice("今晚英语笑谜/".length).replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}｜`));
  }
});
