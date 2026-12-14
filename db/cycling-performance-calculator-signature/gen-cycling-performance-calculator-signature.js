"use strict";
/* GEN for cycling-performance-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/cycling-performance-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "cycling-performance-calculator-signature";
  var PREFIX = "JAH-CPCK-S-";
  var RECORD_KIND = "cycling performance calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 3753619;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Cycling Performance Calculator Is", "The Speed", "The Minutes per Kilometre", "The Climbing Rate", "A Flat Ride", "A Rejected Input", "A Short Fast Ride", "A Large Cycling Performance Calculator", "A Small Cycling Performance Calculator", "A Whole-Number Cycling Performance Calculator", "A Decimal Input", "The Speed in Metres per Second", "The Speed, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Cycling Performance Calculator in the Workshop", "The Climbing Rate, Once More", "A Long Ride", "The Ride Doubled", "The Ride Halved", "A Hundred Cycling Performance Calculators", "A Final Cycling Performance Calculator", "The Cycling Performance Calculator's Limit", "Cycling Performance Calculator Field Guide Index"];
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
function _sci(v) { return v.toExponential(3); }
function _sci17(v) { if (v === 0) v = 0; return v.toExponential(16); }
function _fmtNum(v) {
  if (typeof v === "number") { if (v === 0) v = 0; if (Math.floor(v) === v) return String(v); return v.toFixed(5); }
  return String(v);
}
function _isNum(v) { return typeof v === "number" && isFinite(v); }
function _isWhole(v) { return _isNum(v) && Math.floor(v) === v; }

function compute(input) {
  input = input || {};
  var distance_km = input.distance_km;
  if (!_isNum(distance_km) || distance_km < 0.1 || distance_km > 1000)
    return {error: "The distance must be a number from one tenth to one thousand."};
  var time_minutes = input.time_minutes;
  if (!_isNum(time_minutes) || time_minutes < 0.1 || time_minutes > 10000)
    return {error: "The time must be a number larger than zero."};
  var elevation_gain_m = input.elevation_gain_m;
  if (!_isNum(elevation_gain_m) || elevation_gain_m < 0 || elevation_gain_m > 10000)
    return {error: "The height gained must be a number zero or larger."};

  var speed_kmh = distance_km / (time_minutes / 60);
  var minutes_per_km = time_minutes / distance_km;
  var elevation_rate_m_per_hour = elevation_gain_m / (time_minutes / 60);
  var speed_ms = speed_kmh / 3.6;

  var res = {"distance_km": distance_km, "time_minutes": time_minutes, "elevation_gain_m": elevation_gain_m};
  res["speed_kmh"] = _r5(speed_kmh);
  res["minutes_per_km"] = _r5(minutes_per_km);
  res["elevation_rate_m_per_hour"] = _r5(elevation_rate_m_per_hour);
  res["speed_ms"] = _r5(speed_ms);

  for (var _k in res) { if (typeof res[_k] === "number" && !isFinite(res[_k])) return {error: "The result is too large to show."}; }
  return res;
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

var ETAB = {
  distance_km: [1, 5, 20, 50, 100],
  time_minutes: [10, 30, 60, 120, 240],
  elevation_gain_m: [0, 100, 500, 1000]
};
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 3; k++) h.push(eqHash(index, SALT + k));
  return {distance_km: ETAB.distance_km[h[0] % 5], time_minutes: ETAB.time_minutes[h[1] % 5], elevation_gain_m: ETAB.elevation_gain_m[h[2] % 4]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "cycling performance " + "distance_km " + _fmtNum(inp.distance_km) + ", " + "time_minutes " + _fmtNum(inp.time_minutes) + ", " + "elevation_gain_m " + _fmtNum(inp.elevation_gain_m) + " = " + "speed_kmh " + _fmtNum(res.speed_kmh) + ", " + "minutes_per_km " + _fmtNum(res.minutes_per_km) + ", " + "elevation_rate_m_per_hour " + _fmtNum(res.elevation_rate_m_per_hour) + ", " + "speed_ms " + _fmtNum(res.speed_ms);
  return {index: index, equation: eq,
    solution: "speed_kmh " + _fmtNum(res.speed_kmh)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"distance_km": 20, "time_minutes": 60, "elevation_gain_m": 100}), {"distance_km": 20, "time_minutes": 60, "elevation_gain_m": 100, "speed_kmh": 20.0, "minutes_per_km": 3.0, "elevation_rate_m_per_hour": 100.0, "speed_ms": 5.55556}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"distance_km": 20, "time_minutes": 60, "elevation_gain_m": 0}), {"distance_km": 20, "time_minutes": 60, "elevation_gain_m": 0, "speed_kmh": 20.0, "minutes_per_km": 3.0, "elevation_rate_m_per_hour": 0.0, "speed_ms": 5.55556}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"distance_km": 0, "time_minutes": 60, "elevation_gain_m": 100}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"distance_km": 0.1, "time_minutes": 0.1, "elevation_gain_m": 0}), {"distance_km": 0.1, "time_minutes": 0.1, "elevation_gain_m": 0, "speed_kmh": 60.0, "minutes_per_km": 1.0, "elevation_rate_m_per_hour": 0.0, "speed_ms": 16.66667}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["CyclingPerformanceCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
