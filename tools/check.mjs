import fs from "node:fs";
import path from "node:path";
let ok = true;
for (const f of ["js/app.js", "js/data.js", "js/data2.js", "js/extras.js", "js/faq.js", "js/food.js", "sw.js"]) {
  try { new Function(fs.readFileSync(f, "utf8")); } catch (e) { ok = false; console.log("SYNTAX FAIL", f, e.message); }
}
for (const f of ["data/live.json", "data/news.json", "manifest.webmanifest", "images/credits.json"]) {
  try { JSON.parse(fs.readFileSync(f, "utf8")); } catch (e) { ok = false; console.log("JSON FAIL", f, e.message); }
}
const imgs = fs.readdirSync("images").filter((f) => /\.(jpg|svg)$/.test(f));
const sw = fs.readFileSync("sw.js", "utf8");
const cache = /const CACHE_NAME = "(.+?)"/.exec(sw)[1];
const inPrecache = (sw.match(/\.\/images\//g) || []).length;
const missing = imgs.filter((f) => !sw.includes("./images/" + f));

// every phrase must have a bundled MP3 (see tools/build-audio.mjs)
const w = {};
new Function("window", "self", fs.readFileSync("js/extras.js", "utf8") + "\n;return window;")(w, w);
const phrases = (w.GUIDE5 && w.GUIDE5.phrases) || [];
const hash = (text) => {
  let h = 5381;
  for (let i = 0; i < text.length; i++) h = ((h << 5) + h + text.charCodeAt(i)) >>> 0;
  return "th-" + h.toString(36);
};
const noAudio = phrases.filter((p) => !fs.existsSync(path.join("audio", hash(p.thai) + ".mp3")));

// news feed (see tools/update-news.mjs): every item needs both languages
const news = JSON.parse(fs.readFileSync("data/news.json", "utf8"));
const newsItems = (news.items || []).filter((i) => {
  const t = i.title || {};
  return typeof t.ru === "string" && t.ru.trim() && typeof t.en === "string" && t.en.trim() && /^https:\/\//.test(i.link || "");
});

console.log(JSON.stringify({
  ok: ok && newsItems.length === (news.items || []).length && (news.items || []).length > 0,
  images: imgs.length,
  cache,
  inPrecache,
  missing,
  phrases: phrases.length,
  noAudio,
  news: { items: (news.items || []).length, valid: newsItems.length, sources: (news.sources || []).length },
  audioMB: fs.existsSync("audio") ? Math.round(fs.readdirSync("audio").reduce((a, f) => a + (f.endsWith(".mp3") ? fs.statSync(path.join("audio", f)).size : 0), 0) / 1048576 * 100) / 100 : 0,
  totalMB: Math.round(fs.readdirSync("images").reduce((a, f) => a + (/\.(jpg|svg)$/.test(f) ? fs.statSync(path.join("images", f)).size : 0), 0) / 1048576 * 100) / 100
}, null, 2));
