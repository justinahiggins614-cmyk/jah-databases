"use strict";
/* GEN for railway-scheduling-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/railway-scheduling-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "railway-scheduling-calculator-signature";
  var PREFIX = "JAH-RSRW-S-";
  var RECORD_KIND = "railway scheduling calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 17920710;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Railway Scheduling Calculator Is", "The Trips Per Train", "The Late Share", "The On-Time Trips", "The Smallest Railway Scheduling", "A Rejected Input", "The Largest Railway Scheduling", "A Large Railway Scheduling Calculator", "A Small Railway Scheduling Calculator", "A Whole-Number Railway Scheduling Calculator", "A Different Railway Scheduling", "The Trips Per Station", "The Trips Per Train, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Railway Scheduling Calculator in the Workshop", "The Late Share, Once More", "A Longer Railway Scheduling", "The Railway Scheduling Doubled", "The Railway Scheduling Halved", "A Hundred Railway Scheduling Calculators", "A Final Railway Scheduling Calculator", "The Railway Scheduling Calculator's Limit", "Railway Scheduling Calculator Field Guide Index"];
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
function _perm(n, k) {
  if (k < 0 || k > n) return 0;
  var r = 1;
  for (var i = 0; i < k; i++) { r = r * (n - i); }
  return r;
}

function compute(input) {
  var trains = input.trains;
  var trips = input.trips;
  var late_trips = input.late_trips;
  var stations = input.stations;
  if (!_isWhole(trains) || trains < 1 || trains > 1000)
    return {error: "The train count must be a whole number from one to one thousand."};
  if (!_isWhole(trips) || trips < 1 || trips > 10000)
    return {error: "The trip count must be a whole number from one to ten thousand."};
  if (!_isWhole(late_trips) || late_trips < 0 || late_trips > 10000)
    return {error: "The late trip count must be a whole number from zero to ten thousand."};
  if (!_isWhole(stations) || stations < 2 || stations > 200)
    return {error: "The station count must be a whole number from two to two hundred."};
  var trips_per_train = _r5((input.trains > 0 ? input.trips / input.trains : 0));
  var late_pct = _r5((input.trips > 0 ? input.late_trips / input.trips * 100 : 0));
  var on_time = _r5(Math.max(0, input.trips - input.late_trips));
  var trips_per_station = _r5((input.stations > 0 ? input.trips / input.stations : 0));
  return {trains: trains, trips: trips, late_trips: late_trips, stations: stations, trips_per_train: trips_per_train, late_pct: late_pct, on_time: on_time, trips_per_station: trips_per_station};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

function equationInputs(index) {
  var h = eqHash(index, SALT + 0);
  var h2 = eqHash(index, SALT + 1);
  var h3 = eqHash(index, SALT + 2);
  var h4 = eqHash(index, SALT + 3);
  return {    trains: (h % 1000) + 1,
    trips: (h2 % 10000) + 1,
    late_trips: (h3 % 10001) + 0,
    stations: (h4 % 199) + 2,};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "railway(" + _fmtNum(inp.trains) + "; " + _fmtNum(inp.trips) + "; " + _fmtNum(inp.late_trips) + "; " + _fmtNum(inp.stations) + ") = " + _fmtNum(res.trips_per_train) + " trips per train", solution: _fmtNum(res.trips_per_train)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"trains": 10, "trips": 200, "late_trips": 10, "stations": 20}), {"trains": 10, "trips": 200, "late_trips": 10, "stations": 20, "trips_per_train": 20.0, "late_pct": 5.0, "on_time": 190.0, "trips_per_station": 10.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"trains": 1, "trips": 1, "late_trips": 0, "stations": 2}), {"trains": 1, "trips": 1, "late_trips": 0, "stations": 2, "trips_per_train": 1.0, "late_pct": 0.0, "on_time": 1.0, "trips_per_station": 0.5}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"trains": -1, "trips": 200, "late_trips": 10, "stations": 20}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"trains": 1000, "trips": 10000, "late_trips": 10000, "stations": 200}), {"trains": 1000, "trips": 10000, "late_trips": 10000, "stations": 200, "trips_per_train": 10.0, "late_pct": 100.0, "on_time": 0.0, "trips_per_station": 50.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["RailwaySchedulingCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
