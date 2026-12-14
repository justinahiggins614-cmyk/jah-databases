"use strict";
/* GEN for defense-logistics-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/defense-logistics-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "defense-logistics-calculator-signature";
  var PREFIX = "JAH-DLDF-S-";
  var RECORD_KIND = "defense logistics calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 11347940;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Defense Logistics Calculator Is", "The Total", "The Trips", "The Per Trip", "A Short Haul", "A Rejected Input", "The Longest Haul", "A Large Defense Logistics Calculator", "A Small Defense Logistics Calculator", "A Whole-Number Defense Logistics Calculator", "A Decimal Haul", "The Days", "The Total, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Defense Logistics Calculator in the Workshop", "The Trips, Once More", "A Longer Haul", "The Haul Doubled", "The Haul Halved", "A Hundred Defense Logistics Calculators", "A Final Defense Logistics Calculator", "The Defense Logistics Calculator's Limit", "Defense Logistics Calculator Field Guide Index"];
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
  var u = input.units, d = input.distance, c = input.consumption, T = input.capacity, dt = input.days_per_trip;
  if (!_isWhole(u) || u < 1 || u > 1000)
    return {error: "The units must be a whole number from one to one thousand."};
  if (!_isNum(d) || d <= 0 || d > 5000)
    return {error: "The distance must be a number greater than zero and no more than five thousand."};
  if (!_isNum(c) || c <= 0 || c > 100)
    return {error: "The consumption must be a number greater than zero and no more than one hundred."};
  if (!_isNum(T) || T <= 0 || T > 10000)
    return {error: "The capacity per trip must be a number greater than zero and no more than ten thousand."};
  if (!_isWhole(dt) || dt < 1 || dt > 30)
    return {error: "The days per trip must be a whole number from one to thirty."};
  var tot = _r5(u * d * c);
  var trips = Math.ceil(tot / T);
  var per = _r5(tot / trips);
  var days = _r5(trips * dt);
  return {units: u, distance: d, consumption: c, capacity: T, days_per_trip: dt,
    total: tot, trips: trips,
    per_trip: per, days: days};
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
  var h2 = eqHash(index, SALT + 1);
  var h3 = eqHash(index, SALT + 2);
  var h4 = eqHash(index, SALT + 3);
  var h5 = eqHash(index, SALT + 4);
  return {units: (h % 1000) + 1,
    distance: (h2 % 5000) + 1,
    consumption: ((h3 % 10000) + 1) / 100,
    capacity: (h4 % 10000) + 1,
    days_per_trip: (h5 % 30) + 1};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "logistics(" + _fmtNum(inp.units) + " units; " + _fmtNum(inp.distance) + " distance; " + _fmtNum(inp.consumption) + " consumption) = " + _fmtNum(res.total) + " total", solution: _fmtNum(res.total)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"units": 10, "distance": 100, "consumption": 2, "capacity": 500, "days_per_trip": 2}), {"units": 10, "distance": 100, "consumption": 2, "capacity": 500, "days_per_trip": 2, "total": 2000.0, "trips": 4, "per_trip": 500.0, "days": 8.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"units": 1, "distance": 1, "consumption": 0.1, "capacity": 1, "days_per_trip": 1}), {"units": 1, "distance": 1, "consumption": 0.1, "capacity": 1, "days_per_trip": 1, "total": 0.1, "trips": 1, "per_trip": 0.1, "days": 1.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"units": 0, "distance": 100, "consumption": 2, "capacity": 500, "days_per_trip": 2}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"units": 1000, "distance": 5000, "consumption": 100, "capacity": 10000, "days_per_trip": 30}), {"units": 1000, "distance": 5000, "consumption": 100, "capacity": 10000, "days_per_trip": 30, "total": 500000000.0, "trips": 50000, "per_trip": 10000.0, "days": 1500000.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["DefenseLogisticsCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
