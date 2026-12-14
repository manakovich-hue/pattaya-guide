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

// TDAC guide: official links, bilingual copy, complete structure
const tdac = G5.tdac || {};
const needBi = (obj, label) => {
  if (!obj || typeof obj.ru !== "string" || !obj.ru.trim() || typeof obj.en !== "string" || !obj.en.trim()) {
    ok = false; console.log("tdac not bilingual:", label);
  }
};
if (!/^https:\/\/tdac\.immigration\.go\.th/.test(tdac.official || "")) { ok = false; console.log("tdac official url wrong"); }
if (!/^https:\/\/tdac\.immigration\.go\.th\/manual\/en/.test(tdac.manual || "")) { ok = false; console.log("tdac manual url wrong"); }
if ((tdac.facts || []).length < 4) { ok = false; console.log("tdac facts missing"); }
if ((tdac.steps || []).length !== 8) { ok = false; console.log("tdac steps should be 8"); }
for (const f of tdac.facts || []) { needBi(f.k, "fact.k"); needBi(f.v, "fact.v"); needBi(f.s, "fact.s"); }
for (const s of tdac.steps || []) { needBi(s.t, "step.t"); needBi(s.d, "step.d"); if (s.tip) needBi(s.tip, "step.tip"); }
let tdacFields = 0;
for (const g of tdac.fields || []) {
  needBi(g.g, "field group");
  for (const r of g.rows || []) {
    tdacFields++;
    needBi(r.k, "field.k"); needBi(r.v, "field.v");
    if (typeof r.ex !== "string" || !r.ex.trim()) { ok = false; console.log("tdac field example missing", r.k && r.k.en); }
  }
}
if (tdacFields < 12) { ok = false; console.log("tdac too few fields", tdacFields); }
if ((tdac.checklist || []).length < 4) { ok = false; console.log("tdac checklist missing"); }
for (const c of tdac.checklist || []) needBi(c, "checklist");
for (const t of tdac.tips || []) needBi(t, "tip");
if ((tdac.faq || []).length < 5) { ok = false; console.log("tdac faq missing"); }
for (const q of tdac.faq || []) { needBi(q.q, "faq.q"); needBi(q.a, "faq.a"); }
console.log("tdac: facts", (tdac.facts || []).length, "steps", (tdac.steps || []).length, "fields", tdacFields, "checklist", (tdac.checklist || []).length, "faq", (tdac.faq || []).length);

const sw = fs.readFileSync("sw.js", "utf8");
if (!/const CACHE_NAME = "pattaya-guide-v/.test(sw)) { ok = false; console.log("cache name wrong"); }

// news feed: bilingual items, https links, known sources
const news = JSON.parse(fs.readFileSync("data/news.json", "utf8"));
const srcIds = new Set((news.sources || []).map((s) => s.id));
const newsItems = news.items || [];
if (!newsItems.length) { ok = false; console.log("news: empty"); }
const seenLinks = new Set();
for (const it of newsItems) {
  const t = it.title || {};
  const s = it.summary || {};
  if (!t.ru || !t.en) { ok = false; console.log("news title not bilingual", it.link); }
  if (typeof s.ru !== "string" || typeof s.en !== "string") { ok = false; console.log("news summary not bilingual", it.link); }
  if (!/^https:\/\//.test(it.link || "")) { ok = false; console.log("news link not https", it.link); }
  if (!srcIds.has(it.source)) { ok = false; console.log("news unknown source", it.source); }
  if (!Array.isArray(it.tags)) { ok = false; console.log("news tags missing", it.link); }
  if (it.image) {
    if (!/^images\/news\/[a-f0-9]+\.jpg$/.test(it.image)) { ok = false; console.log("news image not local", it.image); }
    else if (!fs.existsSync(it.image) || fs.statSync(it.image).size < 2000) { ok = false; console.log("news image missing on disk", it.image); }
  }
  if (seenLinks.has(it.link)) { ok = false; console.log("news duplicate link", it.link); }
  seenLinks.add(it.link);
}
console.log("news:", newsItems.length, "sources:", srcIds.size, "official:", newsItems.filter((i) => i.official).length);

console.log(ok ? "ALL OK" : "ISSUES FOUND");
