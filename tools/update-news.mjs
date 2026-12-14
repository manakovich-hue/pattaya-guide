#!/usr/bin/env node
/**
 * Pattaya Guide — news aggregator (data/news.json).
 *
 * Pulls headlines from official Thai sources and quality Thai media, keeps the
 * ones that matter for a Pattaya trip, and translates every title + summary to
 * Russian and English, so the app can show the feed in either language.
 *
 * Sources:
 *   - Pattaya City Hall (pattaya.go.th)      — official, Thai
 *   - Tourism Authority of Thailand (TAT)    — official, English
 *   - Khaosod English, The Thaiger, Bangkok Post — English
 *
 * Requirements: Node.js 18+ (global fetch). No dependencies.
 * Usage: node tools/update-news.mjs
 *
 * Network problems are never fatal: on a total failure the previous
 * data/news.json is left untouched.
 */

import { mkdir, readdir, readFile, stat, unlink, writeFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const NEWS_FILE = join(ROOT, "data", "news.json");
const NEWS_IMG_DIR = join(ROOT, "images", "news");
const IMAGE_MAX_BYTES = 2.5 * 1024 * 1024;

const MAX_ITEMS = 24;
const MAX_AGE_DAYS = 30;
const FETCH_TIMEOUT_MS = 20000;
const TRANSLATE_TIMEOUT_MS = 15000;
const TRANSLATE_DELAY_MS = 120;
const SUMMARY_MAX = 260;

const FEEDS = [
  {
    id: "pattaya-city",
    url: "https://www.pattaya.go.th/feed",
    lang: "th",
    official: true,
    weight: 6,
    name: { ru: "Мэрия Паттайи", en: "Pattaya City Hall" },
    short: { ru: "Паттайя", en: "Pattaya" },
  },
  {
    id: "tat",
    url: "https://www.tatnews.org/feed/",
    lang: "en",
    official: true,
    weight: 5,
    name: { ru: "Туристическое управление Таиланда", en: "Tourism Authority of Thailand" },
    short: { ru: "TAT", en: "TAT" },
  },
  {
    id: "tat-pattaya",
    url: "https://www.tatnews.org/tag/pattaya/feed/",
    lang: "en",
    official: true,
    weight: 5,
    name: { ru: "TAT · Паттайя", en: "TAT · Pattaya" },
    short: { ru: "TAT", en: "TAT" },
  },
  {
    id: "khaosod-pattaya",
    url: "https://www.khaosodenglish.com/tag/pattaya/feed/",
    lang: "en",
    official: false,
    weight: 4,
    name: { ru: "Khaosod English", en: "Khaosod English" },
    short: { ru: "Khaosod", en: "Khaosod" },
  },
  {
    id: "thaiger-pattaya",
    url: "https://thethaiger.com/tag/pattaya/feed",
    lang: "en",
    official: false,
    weight: 4,
    name: { ru: "The Thaiger", en: "The Thaiger" },
    short: { ru: "Thaiger", en: "Thaiger" },
  },
  {
    id: "khaosod",
    url: "https://www.khaosodenglish.com/feed/",
    lang: "en",
    official: false,
    weight: 3,
    name: { ru: "Khaosod English", en: "Khaosod English" },
    short: { ru: "Khaosod", en: "Khaosod" },
  },
  {
    id: "bangkokpost",
    url: "https://www.bangkokpost.com/rss/data/thailand.xml",
    lang: "en",
    official: false,
    weight: 3,
    name: { ru: "Bangkok Post", en: "Bangkok Post" },
    short: { ru: "Bangkok Post", en: "Bangkok Post" },
  },
];

/* Keywords that make a story useful for a traveller in Pattaya. */
const KEYWORDS = [
  [/pattaya|jomtien|bang\s?lamung|na\s?jomtien|sattahip|koh\s?larn|ko\s?lan|walking street/i, 6, "pattaya"],
  [/thailand|thai\b|bangkok|phuket|chiang/i, 1, "thailand"],
  [/touris|travel|visitor|holiday|vacation|high season|low season/i, 2, "tourism"],
  [/visa|immigration|entry|border|tm30|90.day/i, 3, "visa"],
  [/flight|airport|airline|suvarnabhumi|don mueang|u.tapeo|utp|bkk|dmk/i, 3, "transport"],
  [/songkran|festival|concert|countdown|firework|parade|fair|exhibition/i, 2, "event"],
  [/baht|currency|exchange rate|cost of living|price|inflation/i, 2, "money"],
  [/rain|flood|storm|monsoon|heat|weather|typhoon|earthquake|smog|pm\s?2\.5/i, 2, "weather"],
  [/beach|island|sea|temple|nightlife|restaurant|hotel|resort/i, 1, "leisure"],
  [/police|arrest|crash|fire|drown|accident|scam|warning/i, 1, "safety"],
];

const DROP = [
  /royal cremation|royal funeral/i,
  /lottery|horoscope|zodiac/i,
  /air quality report|pm\s?2\.5 report/i,
  /FAM trip|travel trade|roadshow|sales mission|agents visit/i,
  /^\s*$/,
];

/* Stories we keep, but lower: crime and politics are not why people open a guide. */
const PENALTIES = [
  [/arrest|detain|suspect|court|trial|autopsy|police|behind bars|jailed/i, 4],
  [/murder|killed|dead body|found dead|robbery|theft|scam|fraud|smuggl|meth|drug|brawl|clash|assault|rape|suicide/i, 5],
  [/cannabis|politics|protest|parliament|election|military|coup|border dispute/i, 3],
  [/russia|ukrain|israel|gaza|myanmar|china sea/i, 2],
];

/* Keep the feed readable: no single outlet or topic should own the list. */
const CAP_PER_SOURCE = {
  "pattaya-city": 6,
  tat: 6,
  "tat-pattaya": 3,
  "khaosod-pattaya": 4,
  "thaiger-pattaya": 5,
  khaosod: 3,
  bangkokpost: 3,
};
const MAX_SAFETY = 3;

/* Machine translation gets a few proper nouns wrong; fix the ones we know. */
const GLOSSARY_RU = [
  [/Земля будущего/gi, "Tomorrowland"],
  [/Страна будущего/gi, "Tomorrowland"],
  [/Земле будущего/gi, "Tomorrowland"],
  [/Tomorrowland Thai(?!land)/gi, "Tomorrowland Thailand"],
  [/готовится взорваться в битве/gi, "готовится к битве"],
  [/зафиксируется в/gi, "пройдёт в"],
  [/столкнутся с негативной реакцией/gi, "вызвали волну критики"],
  [/сталкиваются с негативной реакцией/gi, "вызывают волну критики"],
  [/Пхукете/gi, "Пхукете"],
];

// Thai dates often use the Buddhist era, abbreviated to two digits (ม.ค. 70 = Jan 2027)
// or spelled in full (พ.ศ. 2570). Machine translation turns those into 2077 or 2570,
// so convert them to the Gregorian year before translating.
const THAI_MONTHS = "(?:ม\\.ค\\.|ก\\.พ\\.|มี\\.ค\\.|เม\\.ย\\.|พ\\.ค\\.|มิ\\.ย\\.|ก\\.ค\\.|ส\\.ค\\.|ก\\.ย\\.|ต\\.ค\\.|พ\\.ย\\.|ธ\\.ค\\.)";
const THAI_MONTH_YEAR = new RegExp(`(${THAI_MONTHS})\\s*(\\d{2})(?!\\d)`, "g");
const THAI_FULL_YEAR = /(?:พ\.ศ\.\s*|ปี\s*)?\b(25\d{2}|26\d{2})\b/g;
function normalizeThaiYears(text) {
  return String(text || "")
    .replace(THAI_MONTH_YEAR, (m, month, yy) => `${month} ${1957 + Number(yy)}`)
    .replace(THAI_FULL_YEAR, (m, y) => String(Number(y) - 543));
}

const EMOJI = /[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}\u{200D}]/gu;

// Publisher photos are hotlink-protected (they break on GitHub Pages) and not
// offline. Pull a resized copy through images.weserv.nl into images/news/ so the
// feed has real pictures that survive the plane and the cache.
async function localizeImage(link, remote) {
  if (!remote || !/^https?:\/\//.test(remote)) return "";
  const name = createHash("sha1").update(link).digest("hex").slice(0, 12) + ".jpg";
  const file = join(NEWS_IMG_DIR, name);
  try {
    const st = await stat(file);
    if (st.size > 2000) return "images/news/" + name;
  } catch (e) {}
  const bare = remote.replace(/^https?:\/\//, "");
  const src = `https://images.weserv.nl/?url=${encodeURIComponent(bare)}&w=800&output=jpg&q=78`;
  try {
    const res = await fetch(src, {
      headers: { "user-agent": "Mozilla/5.0" },
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
    });
    if (!res.ok) return "";
    if (!/^image\//.test(res.headers.get("content-type") || "")) return "";
    const buf = Buffer.from(await res.arrayBuffer());
    if (buf.length < 2000 || buf.length > IMAGE_MAX_BYTES) return "";
    await mkdir(NEWS_IMG_DIR, { recursive: true });
    await writeFile(file, buf);
    return "images/news/" + name;
  } catch (err) {
    return "";
  }
}

async function pruneNewsImages(used) {
  try {
    await mkdir(NEWS_IMG_DIR, { recursive: true });
    const keep = new Set(used.map((p) => p.split("/").pop()));
    for (const f of await readdir(NEWS_IMG_DIR)) {
      if (!/\.jpg$/.test(f) || keep.has(f)) continue;
      await unlink(join(NEWS_IMG_DIR, f)).catch(() => {});
    }
  } catch (e) {}
}

const ENTITIES = {
  amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ",
  ldquo: "“", rdquo: "”", lsquo: "‘", rsquo: "’", mdash: "—", ndash: "–",
  hellip: "…", laquo: "«", raquo: "»", middot: "·", deg: "°",
};

function decodeEntities(text) {
  return String(text || "")
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => safeChar(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec) => safeChar(parseInt(dec, 10)))
    .replace(/&([a-z]+);/gi, (m, name) => {
      const key = name.toLowerCase();
      return Object.prototype.hasOwnProperty.call(ENTITIES, key) ? ENTITIES[key] : m;
    });
}

function safeChar(code) {
  try {
    return String.fromCodePoint(code);
  } catch {
    return "";
  }
}

function stripHtml(html) {
  return decodeEntities(
    String(html || "")
      .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
      .replace(/<script[\s\S]*?<\/script>/gi, " ")
      .replace(/<style[\s\S]*?<\/style>/gi, " ")
      .replace(/<[^>]*>/g, " ")
  )
    .replace(/\s+/g, " ")
    .trim();
}

function clean(text) {
  return String(text || "")
    .replace(EMOJI, " ")
    .replace(/\s+/g, " ")
    .replace(/\s+([,.;:!?])/g, "$1")
    .trim();
}

function clip(text, max) {
  const s = String(text || "").trim();
  if (s.length <= max) return s;
  const cut = s.slice(0, max);
  const stop = Math.max(cut.lastIndexOf(". "), cut.lastIndexOf("! "), cut.lastIndexOf("? "));
  if (stop > max * 0.55) return cut.slice(0, stop + 1).trim();
  return cut.replace(/[\s,;:—-]+\S*$/, "").trim() + "…";
}

function firstMatch(block, tag) {
  const re = new RegExp(`<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)</${tag}>`, "i");
  const m = block.match(re);
  return m ? m[1] : "";
}

function attrMatch(block, tag, attr) {
  const re = new RegExp(`<${tag}[^>]*\\s${attr}=["']([^"']+)["']`, "i");
  const m = block.match(re);
  return m ? decodeEntities(m[1]) : "";
}

function parseFeed(xml, feed) {
  const items = [];
  const blocks = xml.match(/<item[\s\S]*?<\/item>/gi) || xml.match(/<entry[\s\S]*?<\/entry>/gi) || [];
  for (const block of blocks) {
    const title = stripHtml(firstMatch(block, "title"));
    if (!title) continue;
    const cleanTitle = clean(title).replace(/\s*\((?:Issue|Выпуск|ฉบับ)[^)]*\)\s*$/i, "").trim() || clean(title);

    let link = stripHtml(firstMatch(block, "link"));
    if (!link) link = attrMatch(block, "link", "href");
    if (!link || !/^https?:\/\//i.test(link)) continue;

    const dateRaw =
      stripHtml(firstMatch(block, "pubDate")) ||
      stripHtml(firstMatch(block, "published")) ||
      stripHtml(firstMatch(block, "updated")) ||
      stripHtml(firstMatch(block, "dc:date"));
    const time = dateRaw ? Date.parse(dateRaw) : NaN;

    const bodyHtml =
      firstMatch(block, "content:encoded") ||
      firstMatch(block, "description") ||
      firstMatch(block, "summary") ||
      firstMatch(block, "content");
    let summary = stripHtml(bodyHtml)
      .replace(/The post .*? appeared first on .*?$/i, "")
      .replace(/Continue reading.*$/i, "")
      .replace(/^\s*The post\b.*$/i, "")
      .trim();

    let image =
      attrMatch(block, "media:content", "url") ||
      attrMatch(block, "media:thumbnail", "url") ||
      attrMatch(block, "enclosure", "url");
    if (!image) {
      const img = bodyHtml.match(/<img[^>]*\ssrc=["']([^"']+)["']/i);
      if (img) image = decodeEntities(img[1]);
    }
    if (image && !/^https:\/\//i.test(image)) image = "";

    items.push({
      source: feed.id,
      title: cleanTitle,
      link,
      summary: clean(summary),
      image,
      time: Number.isFinite(time) ? time : Date.now(),
      lang: feed.lang,
    });
  }
  return items;
}

async function fetchText(url) {
  const response = await fetch(url, {
    headers: {
      accept: "application/rss+xml, application/xml, text/xml;q=0.9, */*;q=0.8",
      "user-agent":
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0 Safari/537.36 pattaya-guide-news/1.1",
    },
    signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
  });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return response.text();
}

function scoreItem(item, feed) {
  const haystack = `${item.title} ${item.summary}`;
  let score = feed.weight;
  let penalty = 0;
  let keyword = 0;
  const tags = new Set();
  if (feed.official) tags.add("official");
  for (const [re, points, tag] of KEYWORDS) {
    if (re.test(haystack)) {
      keyword += points;
      tags.add(tag);
    }
  }
  for (const [re, points] of PENALTIES) {
    if (re.test(haystack)) penalty += points;
  }
  if (item.lang === "th") tags.add("official");
  // Cap the keyword bonus so a clickbait-y outlet cannot outrank official sources;
  // official channels get a fixed bump instead.
  const officialBonus = feed.official ? 4 : 0;
  return { score: feed.weight + Math.min(8, keyword) + officialBonus - penalty, penalty, tags: [...tags] };
}

function words(title) {
  return String(title)
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .split(/\s+/)
    .filter((w) => w.length > 3);
}

function similar(a, b) {
  const wa = new Set(words(a));
  const wb = new Set(words(b));
  if (!wa.size || !wb.size) return false;
  let shared = 0;
  for (const w of wa) if (wb.has(w)) shared += 1;
  return shared / Math.min(wa.size, wb.size) >= 0.7;
}

async function translate(text, from, to) {
  const q = String(text || "").trim();
  if (!q) return "";
  if (from === to) return q;
  const url =
    "https://translate.googleapis.com/translate_a/single?client=gtx&dt=t" +
    `&sl=${encodeURIComponent(from)}&tl=${encodeURIComponent(to)}&q=${encodeURIComponent(q)}`;
  const response = await fetch(url, {
    headers: { "user-agent": "Mozilla/5.0" },
    signal: AbortSignal.timeout(TRANSLATE_TIMEOUT_MS),
  });
  if (!response.ok) throw new Error(`translate HTTP ${response.status}`);
  const data = await response.json();
  const chunks = Array.isArray(data && data[0]) ? data[0] : [];
  const out = chunks.map((c) => (Array.isArray(c) ? c[0] : "")).join("");
  return String(out || "").replace(/\s+/g, " ").trim();
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function glossary(text) {
  let out = String(text || "");
  for (const [re, replacement] of GLOSSARY_RU) out = out.replace(re, replacement);
  return out;
}

const GLOSSARY_EN = [
  [/preparing to explode in (?:the )?/gi, "gearing up for a "],
  [/prepares to explode in (?:the )?/gi, "gears up for a "],
];

/** Final pass on a translated headline: glossary, no emoji, no "Issue 1,300/69". */
function tidy(text) {
  return glossary(clean(text))
    .replace(/\s*\((?:Issue|Выпуск|ฉบับ)[^)]*\)\s*$/i, "")
    .replace(/\s{2,}/g, " ")
    .trim();
}

function tidyEn(text) {
  let out = tidy(text);
  for (const [re, replacement] of GLOSSARY_EN) out = out.replace(re, replacement);
  return out.replace(/\s{2,}/g, " ").trim();
}

async function bilingual(text, from) {
  const value = clip(from === "th" ? normalizeThaiYears(clean(text)) : clean(text), SUMMARY_MAX);
  if (!value) return { ru: "", en: "" };
  if (from === "en") {
    let ru = "";
    try {
      ru = await translate(value, "en", "ru");
    } catch (err) {
      console.warn(`[warn] ru translation failed: ${err.message}`);
    }
    return { ru: glossary(ru || value), en: value };
  }
  // Thai source: need both languages.
  let en = "";
  let ru = "";
  try {
    en = await translate(value, "th", "en");
  } catch (err) {
    console.warn(`[warn] th→en translation failed: ${err.message}`);
  }
  try {
    ru = await translate(value, "th", "ru");
  } catch (err) {
    console.warn(`[warn] th→ru translation failed: ${err.message}`);
  }
  return { ru: glossary(ru || en || value), en: en || value };
}

function slug(text) {
  return String(text)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48);
}

function relPath() {
  return relative(ROOT, NEWS_FILE).replaceAll("\\", "/");
}

async function loadPrevious() {
  try {
    const raw = JSON.parse(await readFile(NEWS_FILE, "utf8"));
    if (raw && Array.isArray(raw.items)) return raw;
  } catch {
    /* no previous file */
  }
  return null;
}

/** Reuse already translated items so a re-run costs no translation calls. */
function previousTranslations(previous) {
  const map = new Map();
  if (!previous) return map;
  for (const item of previous.items) {
    if (!item || !item.link) continue;
    map.set(item.link, item);
  }
  return map;
}

async function main() {
  const previous = await loadPrevious();
  const cache = previousTranslations(previous);

  const collected = [];
  for (const feed of FEEDS) {
    try {
      const xml = await fetchText(feed.url);
      const parsed = parseFeed(xml, feed);
      console.log(`[ok] ${feed.id}: ${parsed.length} items`);
      for (const item of parsed) {
        const { score, penalty, tags } = scoreItem(item, feed);
        collected.push({ ...item, score, penalty, safety: penalty >= 5, tags, feed });
      }
    } catch (err) {
      console.warn(`[warn] ${feed.id}: ${err.message} — skipped`);
    }
  }

  if (!collected.length) {
    console.error("[error] no feed could be read — keeping the previous data/news.json");
    process.exitCode = 1;
    return;
  }

  const cutoff = Date.now() - MAX_AGE_DAYS * 86400000;
  const fresh = collected
    .filter((item) => item.time >= cutoff)
    .filter((item) => item.score >= 4)
    .filter((item) => !DROP.some((re) => re.test(item.title)))
    .sort((a, b) => b.score - a.score || b.time - a.time);

  const picked = [];
  const perSource = {};
  let safetyCount = 0;
  for (const item of fresh) {
    if (picked.length >= MAX_ITEMS + 10) break;
    if ((perSource[item.source] || 0) >= (CAP_PER_SOURCE[item.source] || 4)) continue;
    if (item.safety && safetyCount >= MAX_SAFETY) continue;
    if (picked.some((other) => similar(other.title, item.title))) continue;
    picked.push(item);
    perSource[item.source] = (perSource[item.source] || 0) + 1;
    if (item.safety) safetyCount += 1;
  }

  const items = [];
  for (const item of picked) {
    if (items.length >= MAX_ITEMS) break;
    const cached = cache.get(item.link);
    let title;
    let summary;
    if (cached && cached.title && cached.title.ru && cached.title.en) {
      title = { ru: tidy(cached.title.ru), en: tidyEn(cached.title.en) };
      summary = {
        ru: cached.summary ? clean(cached.summary.ru || "") : "",
        en: cached.summary ? clean(cached.summary.en || "") : "",
      };
    } else {
      const rawTitle = await bilingual(item.title, item.lang);
      title = { ru: tidy(rawTitle.ru), en: tidyEn(rawTitle.en) };
      await sleep(TRANSLATE_DELAY_MS);
      summary = await bilingual(item.summary, item.lang);
      await sleep(TRANSLATE_DELAY_MS);
    }

    // Drop-by-topic also works for Thai sources, where only the translation matches.
    const probe = `${item.title} ${title.ru} ${title.en}`;
    if (DROP.some((re) => re.test(probe))) {
      console.log(`[skip] ${title.en.slice(0, 70)}`);
      continue;
    }

    items.push({
      id: slug(item.link.split("?")[0].replace(/^https?:\/\/[^/]+/, "")) || String(item.time),
      source: item.source,
      official: !!item.feed.official,
      tags: item.tags,
      date: new Date(item.time).toISOString(),
      link: item.link,
      image: await localizeImage(item.link, item.image),
      lang: item.lang,
      title,
      summary,
      original: { lang: item.lang, title: item.title },
    });
  }

  const payload = {
    version: (previous && Number.isInteger(previous.version) ? previous.version : 0) + 1,
    updatedAt: new Date().toISOString(),
    sources: FEEDS.map((f) => ({
      id: f.id,
      url: f.url.replace(/\/feed\/?$/, "/"),
      official: !!f.official,
      name: f.name,
      short: f.short,
    })),
    items,
  };

  await mkdir(dirname(NEWS_FILE), { recursive: true });
  await writeFile(NEWS_FILE, `${JSON.stringify(payload, null, 2)}\n`, "utf8");
  await pruneNewsImages(items.map((i) => i.image).filter(Boolean));

  console.log(`\nPattaya Guide — news`);
  console.log(`  file:    ${relPath()}`);
  console.log(`  items:   ${items.length}`);
  console.log(`  pattaya: ${items.filter((i) => i.tags.includes("pattaya")).length}`);
  console.log(`  official:${items.filter((i) => i.official).length}`);
  console.log(`  newest:  ${items[0] ? items[0].date.slice(0, 16) : "-"}`);
}

function isDirectInvocation() {
  const arg = process.argv[1];
  if (!arg) return false;
  const current = fileURLToPath(import.meta.url);
  const compare = (a, b) => (process.platform === "win32" ? a.toLowerCase() === b.toLowerCase() : a === b);
  return compare(resolve(arg), resolve(current));
}

export { FEEDS, parseFeed, stripHtml, bilingual, scoreItem, main };

if (isDirectInvocation()) {
  main().catch((err) => {
    console.error(`[error] ${err && err.message ? err.message : err}`);
    process.exitCode = 1;
  });
}
