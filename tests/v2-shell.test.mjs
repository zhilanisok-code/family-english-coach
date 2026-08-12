import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const file = (name) => readFile(new URL(`../v2/${name}`, import.meta.url), "utf8");

test("keeps V2 isolated, child-started, and linked back to V1", async () => {
  const [html, app, styles] = await Promise.all([file("index.html"), file("app.mjs"), file("styles.css")]);

  assert.match(html, /今天听什么？/);
  assert.match(html, /倾听者 K9 Pro/);
  assert.match(html, /href="\.\.\/index\.html"/);
  assert.match(html, /week-01-k9-pack\.zip/);
  assert.doesNotMatch(html, /<audio[^>]+autoplay/i);
  assert.match(app, /audio\.addEventListener\("ended"/);
  assert.match(app, /family-language-v2-completed/);
  assert.match(styles, /\.completion-card\[hidden\]\s*\{\s*display:\s*none/);
});

test("ships an independent PWA shell without pre-caching the audio pack", async () => {
  const [manifestText, serviceWorker] = await Promise.all([file("manifest.webmanifest"), file("sw.js")]);
  const manifest = JSON.parse(manifestText);
  const shellLiteral = serviceWorker.match(/const APP_SHELL = \[(.*?)\];/s)?.[1] ?? "";

  assert.equal(manifest.start_url, "./index.html");
  assert.equal(manifest.scope, "./");
  assert.match(serviceWorker, /family-language-v2-shell-/);
  assert.doesNotMatch(shellLiteral, /\.mp3/);
  assert.match(serviceWorker, /request\.destination === "audio"/);
});

test("shows the natural eight-to-ten-minute episode window across the V2 shell", async () => {
  const [html, app, manifest, readme, serviceWorker] = await Promise.all([
    file("index.html"),
    file("app.mjs"),
    file("manifest.webmanifest"),
    file("README.md"),
    file("sw.js"),
  ]);
  const shellSources = [html, app, manifest, readme].join("\n");

  assert.match(html, /8–10 分钟/);
  assert.match(app, /selectedEpisode\?\.durationLabel/);
  assert.doesNotMatch(shellSources, /约 15 分钟/);
  assert.match(serviceWorker, /family-language-v2-shell-20260813-natural-female-1/);
});

test("does not add third-party tracking or remote child-data endpoints", async () => {
  const sources = await Promise.all([file("index.html"), file("app.mjs"), file("styles.css")]);
  const combined = sources.join("\n");
  const urls = combined.match(/https?:\/\/[^"'\s<]+/gi) ?? [];

  assert.deepEqual(urls, [
    "https://zhilanisok-code.github.io/family-english-coach/v2/",
    "https://zhilanisok-code.github.io/family-english-coach/v2/og.png",
  ]);
  assert.doesNotMatch(combined, /analytics|segment\.com|posthog|mixpanel/i);
  assert.doesNotMatch(combined, /mediaDevices|getUserMedia|MediaRecorder/);
});
