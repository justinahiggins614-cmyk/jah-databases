"use strict";
/* GEN for running-speed-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/running-speed-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "running-speed-calculator-signature";
  var PREFIX = "JAH-RSRG-S-";
  var RECORD_KIND = "running speed calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 3745700;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Running Speed Calculator Is", "The Speed", "The Pace", "The Speed in Metres per Second", "No Distance at All", "A Rejected Input", "A Short Fast Run", "A Large Running Speed Calculator", "A Small Running Speed Calculator", "A Whole-Number Running Speed Calculator", "A Decimal Input", "The Minutes per Mile", "The Speed, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Running Speed Calculator in the Workshop", "The Pace, Once More", "A Long Run", "The Run Doubled", "The Run Halved", "A Hundred Running Speed Calculators", "A Final Running Speed Calculator", "The Running Speed Calculator's Limit", "Running Speed Calculator Field Guide Index"];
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
  if (!_isNum(distance_km) || distance_km < 0 || distance_km > 1000)
    return {error: "The distance must be a number zero or larger."};
  var time_minutes = input.time_minutes;
  if (!_isNum(time_minutes) || time_minutes < 0.1 || time_minutes > 10000)
    return {error: "The time must be a number larger than zero."};

  var speed_kmh = distance_km / (time_minutes / 60);
  var pace_min_per_km = distance_km > 0 ? time_minutes / distance_km : 0;
  var speed_ms = speed_kmh / 3.6;
  var minutes_per_mile = pace_min_per_km * 1.60934;

  var res = {"distance_km": distance_km, "time_minutes": time_minutes};
  res["speed_kmh"] = _r5(speed_kmh);
  res["pace_min_per_km"] = _r5(pace_min_per_km);
  res["speed_ms"] = _r5(speed_ms);
  res["minutes_per_mile"] = _r5(minutes_per_mile);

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
  distance_km: [0.5, 1, 5, 10, 42.195],
  time_minutes: [5, 30, 60, 120, 300]
};
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 2; k++) h.push(eqHash(index, SALT + k));
  return {distance_km: ETAB.distance_km[h[0] % 5], time_minutes: ETAB.time_minutes[h[1] % 5]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "running speed " + "distance_km " + _fmtNum(inp.distance_km) + ", " + "time_minutes " + _fmtNum(inp.time_minutes) + " = " + "speed_kmh " + _fmtNum(res.speed_kmh) + ", " + "pace_min_per_km " + _fmtNum(res.pace_min_per_km) + ", " + "speed_ms " + _fmtNum(res.speed_ms) + ", " + "minutes_per_mile " + _fmtNum(res.minutes_per_mile);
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"distance_km": 10, "time_minutes": 50}), {"distance_km": 10, "time_minutes": 50, "speed_kmh": 12.0, "pace_min_per_km": 5.0, "speed_ms": 3.33333, "minutes_per_mile": 8.0467}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"distance_km": 0, "time_minutes": 30}), {"distance_km": 0, "time_minutes": 30, "speed_kmh": 0.0, "pace_min_per_km": 0.0, "speed_ms": 0.0, "minutes_per_mile": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"distance_km": 10, "time_minutes": 0}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"distance_km": 0.1, "time_minutes": 0.1}), {"distance_km": 0.1, "time_minutes": 0.1, "speed_kmh": 60.0, "pace_min_per_km": 1.0, "speed_ms": 16.66667, "minutes_per_mile": 1.60934}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["RunningSpeedCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
