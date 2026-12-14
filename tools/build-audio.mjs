#!/usr/bin/env node
/**
 * Builds offline MP3 pronunciations for the phrasebook.
 *
 * For every phrase in js/extras.js it asks Google Translate TTS for Thai audio
 * and stores it as audio/th-<hash>.mp3. The app hashes the same Thai text, so
 * no per-phrase id has to be maintained by hand.
 *
 * Usage: node tools/build-audio.mjs [--force] [--only=id]
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(ROOT, "audio");
const force = process.argv.includes("--force");

function soundId(text) {
  var h = 5381;
  for (var i = 0; i < text.length; i++) h = ((h << 5) + h + text.charCodeAt(i)) >>> 0;
  return "th-" + h.toString(36);
}

const w = {};
new Function("window", "self", fs.readFileSync(path.join(ROOT, "js/extras.js"), "utf8") + "\n;return window;")(w, w);
const phrases = (w.GUIDE5 && w.GUIDE5.phrases) || [];
if (!phrases.length) throw new Error("no phrases found in js/extras.js");

fs.mkdirSync(OUT, { recursive: true });
let made = 0, kept = 0, failed = 0;
const files = [];

for (const p of phrases) {
  const id = soundId(p.thai);
  const file = path.join(OUT, id + ".mp3");
  files.push(id + ".mp3");
  const ok = fs.existsSync(file) && fs.statSync(file).size > 2000;
  if (ok && !force) { kept++; continue; }
  const url = "https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=th&total=1&idx=0&textlen=" +
    p.thai.length + "&q=" + encodeURIComponent(p.thai);
  try {
    const res = await fetch(url, { headers: { "user-agent": "Mozilla/5.0 Chrome/122" } });
    const buf = Buffer.from(await res.arrayBuffer());
    const type = res.headers.get("content-type") || "";
    if (res.status !== 200 || !type.includes("audio") || buf.length < 2000) {
      throw new Error(`${res.status} ${type} ${buf.length}b`);
    }
    fs.writeFileSync(file, buf);
    made++;
    console.log("ok", id, p.thai, buf.length + "b");
  } catch (err) {
    failed++;
    console.warn("fail", id, p.thai, err.message);
  }
  await new Promise((r) => setTimeout(r, 180));
}

const total = files.reduce((a, f) => a + (fs.existsSync(path.join(OUT, f)) ? fs.statSync(path.join(OUT, f)).size : 0), 0);
const sorted = [...new Set(files)].sort();
fs.writeFileSync(path.join(OUT, "index.json"), JSON.stringify({ version: 1, count: sorted.length, files: sorted }, null, 0) + "\n");
console.log(JSON.stringify({ phrases: phrases.length, made, kept, failed, files: sorted.length, totalKB: Math.round(total / 1024) }, null, 2));
if (failed) process.exitCode = 1;
