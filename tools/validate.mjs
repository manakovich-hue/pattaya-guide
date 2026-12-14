import fs from "node:fs";

const w = {};
const loadJs = (f) => {
  const code = fs.readFileSync(f, "utf8");
  const fn = new Function("window", "self", code + "\n;return window;");
  fn(w, w);
};

for (const f of ["js/data.js", "js/data2.js", "js/extras.js", "js/food.js", "js/faq.js"]) loadJs(f);

const G = w.GUIDE || {};
const G2 = w.GUIDE2 || {};
const G4 = w.GUIDE4 || {};
const G3 = w.GUIDE3 || {};
const G5 = w.GUIDE5 || {};

const monthIds = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];
let ok = true;

// events: valid months, unique ids
const eventIds = (G.events || []).map((e) => e.id);
for (const e of G.events || []) {
  if (!monthIds.includes(e.month)) { ok = false; console.log("bad event month", e.id, e.month); }
}
if (new Set(eventIds).size !== eventIds.length) { ok = false; console.log("dup event ids"); }
console.log("events:", eventIds.length, "months:", [...new Set((G.events || []).map((e) => e.month))].join(","));

// climate: 12 entries, valid month ids
const climate = G.climate || [];
console.log("climate:", climate.length);
if (climate.length !== 12) ok = false;
for (const c of climate) {
  if (!c.m || (!c.m.ru || !c.m.en)) { ok = false; console.log("bad climate entry", JSON.stringify(c.m)); }
}

const counts = {
  beaches: (G.beaches || []).length,
  islands: (G.islands || []).length,
  markets: (G2.markets || []).length,
  malls: (G2.malls || []).length,
  sights: (G2.sights || []).length,
  transport: (G2.transport || []).length,
  info: (G2.info || []).length,
  phrases: (G5.phrases || []).length,
  phraseGroups: (G5.phraseGroups || []).length,
  airportHubs: Object.keys((G5.airport || {}).hubs || {}).length,
  moneyPlaces: ((G5.money || {}).places || []).length,
  itineraries: (G2.itineraries || []).length,
  budget: (G2.budget || []).length,
  faq: (G3 && G3.faq || []).length,
  food: (G4.food || []).length,
  dishes: (G4.dishes || []).length,
};
console.log("counts:", JSON.stringify(counts));
for (const [k, v] of Object.entries(counts)) if (v < 1) { ok = false; console.log("empty", k); }

// phrasebook: every phrase has a known category, thai text and both languages
const catIds = new Set((G5.phraseGroups || []).map((g) => g.id));
const seenThai = new Set();
for (const p of G5.phrases || []) {
  if (!catIds.has(p.cat)) { ok = false; console.log("phrase bad cat", p.cat, p.en); }
  if (!p.thai || !p.pron || !p.ru || !p.en) { ok = false; console.log("phrase incomplete", JSON.stringify(p)); }
  if (seenThai.has(p.thai)) { ok = false; console.log("duplicate thai", p.thai); }
  seenThai.add(p.thai);
}

// airport: three hubs with transfers and steps
for (const id of ["bkk", "dmk", "utp"]) {
  const h = (G5.airport || {}).hubs && G5.airport.hubs[id];
  if (!h) { ok = false; console.log("missing hub", id); continue; }
  if (!(h.transfer || []).length || !(h.steps || []).length) { ok = false; console.log("hub incomplete", id); }
  if (!h.name || !h.name.ru || !h.name.en) { ok = false; console.log("hub name", id); }
}

// money: channels and places
if (!((G5.money || {}).channels || []).length) { ok = false; console.log("money channels missing"); }
for (const p of (G5.money || {}).places || []) {
  if (!p.name || !p.area || !p.hours) { ok = false; console.log("money place incomplete", p.name); }
}

const sw = fs.readFileSync("sw.js", "utf8");
if (!/const CACHE_NAME = "pattaya-guide-v/.test(sw)) { ok = false; console.log("cache name wrong"); }

console.log(ok ? "ALL OK" : "ISSUES FOUND");
