#!/usr/bin/env node
/**
 * Pattaya Guide — updater of live data (data/live.json).
 *
 * Refreshes:
 *   - THB exchange rates (open.er-api.com)
 *   - 7-day forecast for Pattaya (open-meteo.com)
 *
 * Keeps untouched: events, prices, and any extra fields in the file.
 *
 * Requirements: Node.js 18+ (global fetch, AbortSignal.timeout). No dependencies.
 * Usage (from the project root):
 *   node tools/update-data.mjs
 *
 * Network problems are never fatal: the previous values are kept and a warning
 * is printed, so a failed run can still bump the version/updatedAt.
 */

import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const LIVE_FILE = join(ROOT, "data", "live.json");

const RATES_URL = "https://open.er-api.com/v6/latest/THB";
const WEATHER_URL =
  "https://api.open-meteo.com/v1/forecast" +
  "?latitude=12.9236&longitude=100.8825" +
  "&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum" +
  "&timezone=Asia%2FBangkok";

const LAT = 12.9236;
const LON = 100.8825;
const CURRENCIES = ["RUB", "USD", "EUR", "GBP", "CNY", "ILS", "AUD", "JPY", "KRW"];
const FETCH_TIMEOUT_MS = 20000;
const SEED_UPDATED_AT = "2026-12-12T00:00:00Z";

const SEED_PRICES = [
  {
    id: "bahtbus",
    name: { ru: "Бас (сонгтэу) по городу", en: "Baht bus in town" },
    value: { ru: "10–20 THB", en: "10–20 THB" },
    asOf: "2026-12",
  },
  {
    id: "moto-short",
    name: { ru: "Мотобайк-такси, короткая поездка", en: "Motorbike taxi, short hop" },
    value: { ru: "20–40 THB", en: "20–40 THB" },
    asOf: "2026-12",
  },
  {
    id: "grab-town",
    name: { ru: "Grab через город", en: "Grab across town" },
    value: { ru: "80–150 THB", en: "80–150 THB" },
    asOf: "2026-12",
  },
  {
    id: "ferry-kohlarn",
    name: { ru: "Паром на Ко Лан", en: "Ferry to Koh Larn" },
    value: { ru: "30 THB", en: "30 THB" },
    asOf: "2026-12",
  },
  {
    id: "speedboat-kohlarn",
    name: { ru: "Спидбот на Ко Лан", en: "Speedboat to Koh Larn" },
    value: { ru: "150–250 THB", en: "150–250 THB" },
    asOf: "2026-12",
  },
  {
    id: "big-buddha",
    name: { ru: "Вход на Большого Будду", en: "Big Buddha entry" },
    value: { ru: "Бесплатно (пожертвование)", en: "Free (donation)" },
    asOf: "2026-12",
  },
  {
    id: "sanctuary-of-truth",
    name: { ru: "Sanctuary of Truth", en: "Sanctuary of Truth" },
    value: { ru: "500 THB", en: "500 THB" },
    asOf: "2026-12",
  },
  {
    id: "nong-nooch",
    name: { ru: "Нонг Нуч (сад)", en: "Nong Nooch Garden" },
    value: { ru: "500 THB", en: "500 THB" },
    asOf: "2026-12",
  },
  {
    id: "tiffany-show",
    name: { ru: "Шоу Tiffany's", en: "Tiffany's show" },
    value: { ru: "800–1200 THB", en: "800–1200 THB" },
    asOf: "2026-12",
  },
  {
    id: "sunbed",
    name: { ru: "Лежак на пляже", en: "Sunbed on the beach" },
    value: { ru: "100 THB", en: "100 THB" },
    asOf: "2026-12",
  },
  {
    id: "airport-bus",
    name: { ru: "Автобус до Суварнабхуми", en: "Airport bus to Suvarnabhumi" },
    value: { ru: "150 THB", en: "150 THB" },
    asOf: "2026-12",
  },
  {
    id: "moto-rent",
    name: { ru: "Аренда байка, сутки", en: "Motorbike rental per day" },
    value: { ru: "200–300 THB", en: "200–300 THB" },
    asOf: "2026-12",
  },
  {
    id: "thai-massage",
    name: { ru: "Тайский массаж, 1 час", en: "Thai massage, 1 hour" },
    value: { ru: "250–350 THB", en: "250–350 THB" },
    asOf: "2026-12",
  },
  {
    id: "pad-thai",
    name: { ru: "Пад тай на улице", en: "Pad thai on the street" },
    value: { ru: "50–70 THB", en: "50–70 THB" },
    asOf: "2026-12",
  },
  {
    id: "chang-beer",
    name: { ru: "Большой Chang в 7-Eleven", en: "Large Chang beer in 7-Eleven" },
    value: { ru: "65–75 THB", en: "65–75 THB" },
    asOf: "2026-12",
  },
  {
    id: "atm-fee",
    name: { ru: "Комиссия банкомата", en: "ATM fee" },
    value: { ru: "220 THB", en: "220 THB" },
    asOf: "2026-12",
  },
];

function defaultLive() {
  return {
    version: 1,
    updatedAt: SEED_UPDATED_AT,
    rates: {
      base: "THB",
      RUB: 2.45,
      USD: 0.031,
      EUR: 0.027,
      GBP: 0.024,
      CNY: 0.22,
      ILS: 0.098,
      AUD: 0.045,
      JPY: 4.75,
      KRW: 39.05,
      updatedAt: SEED_UPDATED_AT,
    },
    weather: { lat: LAT, lon: LON, daily: [] },
    events: [],
    prices: SEED_PRICES,
  };
}

function isObject(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

/** Merge whatever is on disk with sane defaults, preserving unknown fields. */
function normalizeLive(raw) {
  const base = defaultLive();
  if (!isObject(raw)) return base;

  const live = { ...base, ...raw };
  live.version = Number.isInteger(raw.version) ? raw.version : base.version;
  live.updatedAt = typeof raw.updatedAt === "string" ? raw.updatedAt : base.updatedAt;

  live.rates = { ...base.rates, ...(isObject(raw.rates) ? raw.rates : {}) };
  if (typeof live.rates.base !== "string" || !live.rates.base) live.rates.base = "THB";

  live.weather = { ...base.weather, ...(isObject(raw.weather) ? raw.weather : {}) };
  live.weather.lat = Number.isFinite(Number(live.weather.lat)) ? Number(live.weather.lat) : LAT;
  live.weather.lon = Number.isFinite(Number(live.weather.lon)) ? Number(live.weather.lon) : LON;
  if (!Array.isArray(live.weather.daily)) live.weather.daily = [];

  live.events = Array.isArray(raw.events) ? raw.events : base.events;
  live.prices = Array.isArray(raw.prices) ? raw.prices : base.prices;

  return live;
}

async function loadLive() {
  try {
    const text = await readFile(LIVE_FILE, "utf8");
    const parsed = JSON.parse(text);
    return { live: normalizeLive(parsed), existed: true };
  } catch (err) {
    if (err && err.code === "ENOENT") {
      console.log(`[info] ${relPath()} not found — creating it with default values`);
      return { live: defaultLive(), existed: false };
    }
    if (err instanceof SyntaxError) {
      // Do not silently overwrite a broken file: prices and events could be lost.
      throw new Error(`${relPath()} is not valid JSON: ${err.message}`);
    }
    throw err;
  }
}

function relPath() {
  return relative(ROOT, LIVE_FILE).replaceAll("\\", "/");
}

/** Round to 4 significant digits (2.4567 → 2.457, 0.03123 → 0.03123). */
function round4(value) {
  return Number(Number(value).toPrecision(4));
}

async function fetchJson(url) {
  const response = await fetch(url, {
    headers: {
      accept: "application/json",
      "user-agent": "pattaya-guide-updater/1.0 (+https://github.com/)",
    },
    signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
  });
  if (!response.ok) {
    throw new Error(`HTTP ${response.status} ${response.statusText}`);
  }
  return response.json();
}

async function updateRates(live) {
  try {
    const json = await fetchJson(RATES_URL);
    const table = json && json.rates;
    if (!isObject(table)) throw new Error("response has no rates object");

    const next = {};
    for (const code of CURRENCIES) {
      const value = Number(table[code]);
      if (!Number.isFinite(value) || value <= 0) {
        throw new Error(`missing or invalid rate for ${code}`);
      }
      next[code] = round4(value);
    }

    live.rates = { ...live.rates, ...next, updatedAt: new Date().toISOString() };
    return { ok: true, rates: next };
  } catch (err) {
    console.warn(`[warn] exchange rates not updated: ${err.message} - keeping previous values`);
    return { ok: false };
  }
}

async function updateWeather(live) {
  try {
    const json = await fetchJson(WEATHER_URL);
    const daily = json && json.daily;
    if (!isObject(daily) || !Array.isArray(daily.time) || daily.time.length === 0) {
      throw new Error("response has no daily forecast");
    }

    const codes = Array.isArray(daily.weather_code) ? daily.weather_code : [];
    const tmaxs = Array.isArray(daily.temperature_2m_max) ? daily.temperature_2m_max : [];
    const tmins = Array.isArray(daily.temperature_2m_min) ? daily.temperature_2m_min : [];
    const rains = Array.isArray(daily.precipitation_sum) ? daily.precipitation_sum : [];

    const days = [];
    for (let i = 0; i < daily.time.length; i += 1) {
      const date = String(daily.time[i] || "").slice(0, 10);
      const tmax = Number(tmaxs[i]);
      const tmin = Number(tmins[i]);
      if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) continue;
      if (!Number.isFinite(tmax) || !Number.isFinite(tmin)) continue;

      const code = Number(codes[i]);
      const rain = Number(rains[i]);

      days.push({
        date,
        code: Number.isFinite(code) ? Math.round(code) : 0,
        tmax: Math.round(tmax),
        tmin: Math.round(tmin),
        rain: Number.isFinite(rain) ? Math.max(0, Math.round(rain)) : 0,
      });
    }

    if (days.length === 0) throw new Error("forecast contained no usable days");

    live.weather = { ...live.weather, lat: LAT, lon: LON, daily: days };
    return { ok: true, days };
  } catch (err) {
    console.warn(`[warn] weather not updated: ${err.message} - keeping previous values`);
    return { ok: false };
  }
}

function printSummary({ live, rates, weather, existed }) {
  const ratesLine = rates.ok
    ? CURRENCIES.map((code) => `${code} ${live.rates[code]}`).join(", ")
    : "kept previous values";
  const weatherLine = weather.ok
    ? `${live.weather.daily.length} days, ${live.weather.daily[0].date} .. ${
        live.weather.daily[live.weather.daily.length - 1].date
      }`
    : `kept previous values (${live.weather.daily.length} days on file)`;

  console.log("Pattaya Guide - live data");
  console.log(`  file:      ${relPath()}${existed ? "" : " (new)"}`);
  console.log(`  version:   ${live.version}`);
  console.log(`  updatedAt: ${live.updatedAt}`);
  console.log(`  rates:     ${ratesLine}`);
  console.log(`  weather:   ${weatherLine}`);
  console.log(`  events:    ${live.events.length} (untouched)`);
  console.log(`  prices:    ${live.prices.length} (untouched)`);
}

async function main() {
  const { live, existed } = await loadLive();

  // Both helpers catch their own network/parse errors and report a result.
  const rates = await updateRates(live);
  const weather = await updateWeather(live);

  live.version = (Number.isInteger(live.version) ? live.version : 0) + 1;
  live.updatedAt = new Date().toISOString();

  await mkdir(dirname(LIVE_FILE), { recursive: true });
  await writeFile(LIVE_FILE, `${JSON.stringify(live, null, 2)}\n`, "utf8");

  printSummary({ live, rates, weather, existed });
}

/**
 * Network failures are handled inside updateRates/updateWeather, so this guard
 * only reports non-network problems (invalid JSON, unwritable file).
 */
function isDirectInvocation() {
  const arg = process.argv[1];
  if (!arg) return false;
  const current = fileURLToPath(import.meta.url);
  const compare = (a, b) => (process.platform === "win32" ? a.toLowerCase() === b.toLowerCase() : a === b);
  return compare(resolve(arg), resolve(current));
}

export { defaultLive, normalizeLive, updateRates, updateWeather, main };

if (isDirectInvocation()) {
  main().catch((err) => {
    console.error(`[error] ${err && err.message ? err.message : err}`);
    process.exitCode = 1;
  });
}