import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import test from "node:test";

const expected = {
  "index.html": "264b9a01291cd2e843207ebbd648f62475245e44b6edc86f32e6258a63fedcea",
  "app.js": "c05558bbb13293ded5338a1285c5e1453d13113f779cde93f60db5b926107f38",
  "styles.css": "0bde9463f18ae77a560bd545f290a0c3f811a4a506305982093dd0c7edd0d6b1",
  "sw.js": "2bcaf3fa940d4c424df57dada0531127aa0023bd640f9d00d829a8874fa3ca17",
  "manifest.webmanifest": "7d84f592af4de319ebc6e1bf6dfe0064af89fa716851058cfb8c46f28857ef2a",
};

for (const [name, digest] of Object.entries(expected)) {
  test(`keeps V1 ${name} unchanged`, async () => {
    const body = await readFile(new URL(`../${name}`, import.meta.url));
    assert.equal(createHash("sha256").update(body).digest("hex"), digest);
  });
}
