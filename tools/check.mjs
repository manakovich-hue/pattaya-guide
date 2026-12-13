import fs from "node:fs";
import path from "node:path";
let ok = true;
for (const f of ["js/app.js", "js/data.js", "js/data2.js", "js/faq.js", "js/food.js", "sw.js"]) {
  try { new Function(fs.readFileSync(f, "utf8")); } catch (e) { ok = false; console.log("SYNTAX FAIL", f, e.message); }
}
for (const f of ["data/live.json", "manifest.webmanifest", "images/credits.json"]) {
  try { JSON.parse(fs.readFileSync(f, "utf8")); } catch (e) { ok = false; console.log("JSON FAIL", f, e.message); }
}
const imgs = fs.readdirSync("images").filter((f) => f.endsWith(".jpg"));
const sw = fs.readFileSync("sw.js", "utf8");
const cache = /const CACHE_NAME = "(.+?)"/.exec(sw)[1];
const inPrecache = (sw.match(/\.\/images\//g) || []).length;
const missing = imgs.filter((f) => !sw.includes("./images/" + f));
console.log(JSON.stringify({
  ok,
  jpgs: imgs.length,
  cache,
  inPrecache,
  missing,
  totalMB: Math.round(fs.readdirSync("images").reduce((a, f) => a + (f.endsWith(".jpg") ? fs.statSync(path.join("images", f)).size : 0), 0) / 1048576 * 100) / 100
}, null, 2));
