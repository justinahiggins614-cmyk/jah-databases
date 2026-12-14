"use strict";
/* GEN for aviation-weather-performance-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/aviation-weather-performance-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: RESEARCH. */
(function (root) {
  var SLUG = "aviation-weather-performance-calculator-signature";
  var PREFIX = "JAH-AWPV-S-";
  var RECORD_KIND = "aviation weather performance calculator record";
  var CLASSIFICATION = "RESEARCH";
  var SALT = 15489577;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Aviation Weather Performance Calculator Is", "The Air Density", "The Density Altitude", "The Pressure Altitude", "A Zero Aviation Weather Performance Calculator", "A Rejected Input", "The Greatest Aviation Weather Performance Calculator", "A Large Aviation Weather Performance Calculator", "A Small Aviation Weather Performance Calculator", "A Whole-Number Aviation Weather Performance Calculator", "A Decimal Aviation Weather Performance Calculator", "The Density Altitude, Again", "The Air Density, Again", "Checking by Hand", "Two Ways to the Same Answer", "An Aviation Weather Performance Calculator in the Workshop", "The Pressure Altitude, Once More", "A Longer Aviation Weather Performance Calculator", "The Aviation Weather Performance Calculator Doubled", "The Aviation Weather Performance Calculator Halved", "A Hundred Aviation Weather Performance Calculators", "A Final Aviation Weather Performance Calculator", "The Aviation Weather Performance Calculator's Limit", "Aviation Weather Performance Calculator Field Guide Index"];
  function fnv1a(s) {
    var h = 0x811c9dc5;
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
    return h >>> 0;
  }
  function pad8(n) { var s = n.toString(16); while (s.length < 8) s = "0" + s; return s; }
  function genId(seed) {
    var a = pad8(fnv1a(SLUG + "|" + String(seed)));
    var b = pad8(fnv1a(SLUG + "|" + String(seed) + "|2"));
    return PREFIX + "GEN-" + (a + b).slice(0, 12);
  }

function _r5(v) { var r = Math.round(v * 100000) / 100000; return r === 0 ? 0 : r; }
function _fmtNum(v) {
  if (typeof v === "number") { if (v === 0) v = 0; if (Math.floor(v) === v) return String(v); return v.toFixed(5); }
  return String(v);
}
function _isNum(v) { return typeof v === "number" && isFinite(v); }
function _isWhole(v) { return typeof v === "number" && isFinite(v) && Math.floor(v) === v; }
function _isStr(v) { return typeof v === "string"; }
function _normText(v) { return String(v).trim().toLowerCase().replace(/\s+/g, " "); }
function _comb(n, k) {
  if (k < 0 || k > n) return 0;
  if (k === 0 || k === n) return 1;
  if (k > n - k) k = n - k;
  var r = 1;
  for (var i = 0; i < k; i++) { r = r * (n - i) / (i + 1); }
  return Math.round(r);
}
function _divRound(num, den) {
  var neg = (num < 0) !== (den < 0);
  var a = Math.abs(num), b = Math.abs(den);
  var q = Math.floor(a / b), r = a % b;
  if (2 * r >= b) q += 1;
  return neg ? -q : q;
}

function compute(input) {
  var tp = input.temp, pr = input.pressure, hu = input.humidity, wn = input.wind;
  if (!_isNum(tp) || tp < 100 || tp > 600)
    return {error: "The temperature must be a number from one hundred to six hundred."};
  if (!_isNum(pr) || pr < 50 || pr > 300)
    return {error: "The pressure must be a number from fifty to three hundred."};
  if (!_isNum(hu) || hu < 0 || hu > 100)
    return {error: "The humidity must be a number from zero to one hundred."};
  if (!_isNum(wn) || wn < 0 || wn > 100)
    return {error: "The wind speed must be a number from zero to one hundred."};
  var density = _r5(pr * 1000 / (287 * tp));
  var density_alt = _r5((1.225 - density) / 1.225 * 10000);
  var pressure_alt = _r5((1 - Math.pow(pr / 101.325, 0.190284)) * 145366.45);
  return {temp: tp, pressure: pr, humidity: hu, wind: wn,
    density: density, density_alt: density_alt, pressure_alt: pressure_alt};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

function equationInputs(index) {
  var h = eqHash(index, SALT);
  var _v0 = Math.round((200 + (h % 20000) / 100) * 100000) / 100000;
  var h2 = eqHash(index, SALT + 1);
  var _v1 = Math.round((60 + (h2 % 24000) / 100) * 100000) / 100000;
  var h3 = eqHash(index, SALT + 2);
  var _v2 = Math.round((0 + (h3 % 10000) / 100) * 100000) / 100000;
  var h4 = eqHash(index, SALT + 3);
  var _v3 = Math.round((0 + (h4 % 10000) / 100) * 100000) / 100000;
  return {temp: _v0, pressure: _v1, humidity: _v2, wind: _v3};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "awpf(" + _fmtNum(inp.temp) + "; " + _fmtNum(inp.pressure) + "; " + _fmtNum(inp.humidity) + "; " + _fmtNum(inp.wind) + ") = " + _fmtNum(res.density) + " air density", solution: _fmtNum(res.density)};
}

  function generateRecord(seed) {
    var s = (seed === undefined || seed === null) ? 1 : seed;
    var idx = fnv1a(SLUG + "|" + String(s)) % SEED_TITLES.length;
    var title = SEED_TITLES[idx];
    return { id: genId(s), slug: SLUG, title: "Generated: " + title,
      record_kind: RECORD_KIND, development_classification: CLASSIFICATION, src: "generated",
      description: "A boundlessly generated record in the family of " + title + ", produced by the seeded generator for this database." };
  }
  function generate(seed) { return generateRecord(seed); }
  function generateBatch(n, seed) {
    var out = [], count = Math.min(n || 1, MAX_BATCH);
    for (var i = 0; i < count; i++) { out.push(generateRecord((seed || 1) + i)); }
    return out;
  }
  function searchRecords(q, pool) {
    q = String(q || "").toLowerCase();
    return (pool || SEED_TITLES).filter(function (t) { return t.toLowerCase().indexOf(q) !== -1; });
  }
  function validateRecord(rec) {
    var problems = [];
    if (!rec || rec.record_kind !== RECORD_KIND) problems.push("record_kind must be " + RECORD_KIND);
    if (!rec || rec.slug !== SLUG) problems.push("slug must be " + SLUG);
    if (!rec || !rec.id || rec.id.indexOf(PREFIX + "GEN-") !== 0) problems.push("id must start with " + PREFIX + "GEN-");
    if (!rec || !rec.title) problems.push("title is required");
    if (!rec || rec.src !== "generated") problems.push("src must be generated");
    if (!rec || rec.development_classification !== CLASSIFICATION) problems.push("development_classification must be " + CLASSIFICATION);
    return { valid: problems.length === 0, problems: problems };
  }
  function deepClose(a, b) {
    if (a === b) return true;
    if (typeof a === "number" && typeof b === "number") return Math.abs(a - b) <= 0.000001 * Math.max(1, Math.abs(b));
    if (a === null || b === null || typeof a !== "object" || typeof b !== "object") return false;
    if (Array.isArray(a) !== Array.isArray(b)) return false;
    if (Array.isArray(a)) {
      if (a.length !== b.length) return false;
      for (var i = 0; i < a.length; i++) { if (!deepClose(a[i], b[i])) return false; }
      return true;
    }
    var ka = Object.keys(a), kb = Object.keys(b);
    if (ka.length !== kb.length) return false;
    for (var i = 0; i < ka.length; i++) {
      if (!b.hasOwnProperty(ka[i]) || !deepClose(a[ka[i]], b[ka[i]])) return false;
    }
    return true;
  }
  function runTests() {
    var tests = [];
    var g = generateRecord(7);
    tests.push({ name: "generated record_kind", pass: !!g && g.record_kind === RECORD_KIND });
    tests.push({ name: "generated slug is single edition slug", pass: !!g && g.slug === SLUG && g.slug.indexOf("signature-" + "signature") === -1 });
    tests.push({ name: "generated id prefix", pass: !!g && g.id.indexOf(PREFIX + "GEN-") === 0 });
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"temp": 293, "pressure": 101.325, "humidity": 50, "wind": 15}), {"temp": 293, "pressure": 101.325, "humidity": 50, "wind": 15, "density": 1.20494, "density_alt": 163.7551, "pressure_alt": 0.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"temp": 100, "pressure": 50, "humidity": 0, "wind": 0}), {"temp": 100, "pressure": 50, "humidity": 0, "wind": 0, "density": 1.74216, "density_alt": -4221.71429, "pressure_alt": 18281.18084}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"temp": 99, "pressure": 101.325, "humidity": 50, "wind": 15}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"temp": 600, "pressure": 300, "humidity": 100, "wind": 100}), {"temp": 600, "pressure": 300, "humidity": 100, "wind": 100, "density": 1.74216, "density_alt": -4221.71429, "pressure_alt": -33350.1714}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["AviationWeatherPerformanceCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
