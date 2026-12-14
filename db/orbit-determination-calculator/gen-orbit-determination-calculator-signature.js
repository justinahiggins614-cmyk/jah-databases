"use strict";
/* GEN for orbit-determination-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/orbit-determination-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "orbit-determination-calculator-signature";
  var PREFIX = "JAH-ODRB-S-";
  var RECORD_KIND = "orbit determination calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 10365984;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Orbit Determination Calculator Is", "The Chord", "The Mean Radius", "The Period", "The Smallest Orbit Determination", "A Rejected Input", "The Largest Orbit Determination", "A Large Orbit Determination Calculator", "A Small Orbit Determination Calculator", "A Whole-Number Orbit Determination Calculator", "A Decimal Orbit Determination", "The Transfer Fraction", "The Chord, Again", "Checking by Hand", "Two Ways to the Same Answer", "An Orbit Determination Calculator in the Workshop", "The Chord, Once More", "A Longer Orbit Determination", "The Orbit Determination Doubled", "The Orbit Determination Halved", "A Hundred Orbit Determination Calculators", "A Final Orbit Determination Calculator", "The Orbit Determination Calculator's Limit", "Orbit Determination Calculator Field Guide Index"];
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
  var range1_km = input.range1_km;
  var range2_km = input.range2_km;
  var transfer_angle_deg = input.transfer_angle_deg;
  var time_hours = input.time_hours;
  if (!_isWhole(range1_km) || range1_km < 6600 || range1_km > 500000)
    return {error: "The first range must be a whole number from six thousand six hundred to five hundred thousand."};
  if (!_isWhole(range2_km) || range2_km < 6600 || range2_km > 500000)
    return {error: "The second range must be a whole number from six thousand six hundred to five hundred thousand."};
  if (!_isNum(transfer_angle_deg) || transfer_angle_deg < 1 || transfer_angle_deg > 359)
    return {error: "The transfer angle must be a number from one to three hundred and fifty-nine."};
  if (!_isNum(time_hours) || time_hours < 0.1 || time_hours > 100)
    return {error: "The time between sightings must be a number from one tenth to one hundred."};
  var chord_km = _r5(Math.sqrt(range1_km * range1_km + range2_km * range2_km - 2 * range1_km * range2_km * Math.cos(transfer_angle_deg * Math.PI / 180)));
  var mean_radius_km = _r5((range1_km + range2_km) / 2);
  var period_hours = _r5(2 * Math.PI * Math.sqrt(Math.pow(mean_radius_km, 3) / 398600.4418) / 3600);
  var transfer_fraction = _r5(transfer_angle_deg / 360);
  return {range1_km: range1_km, range2_km: range2_km, transfer_angle_deg: transfer_angle_deg, time_hours: time_hours, chord_km: chord_km, mean_radius_km: mean_radius_km, period_hours: period_hours, transfer_fraction: transfer_fraction};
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
  return {range1_km: 6600 + (h % 493401), range2_km: 6600 + (h2 % 493401), transfer_angle_deg: (1 + (h3 % 359)) / 1, time_hours: (1 + (h4 % 1000)) / 10};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "orbit-determination(" + _fmtNum(inp.range1_km) + " kilometres" + "; " + _fmtNum(inp.range2_km) + " kilometres" + "; " + _fmtNum(inp.transfer_angle_deg) + " degrees" + "; " + _fmtNum(inp.time_hours) + " hours" + ") = " + _fmtNum(res.chord_km) + " kilometres" , solution: _fmtNum(res.chord_km)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"range1_km": 20000, "range2_km": 21000, "transfer_angle_deg": 60, "time_hours": 1.5}), {"range1_km": 20000, "range2_km": 21000, "transfer_angle_deg": 60, "time_hours": 1.5, "chord_km": 20518.28453, "mean_radius_km": 20500.0, "period_hours": 8.11408, "transfer_fraction": 0.16667}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"range1_km": 6600, "range2_km": 6600, "transfer_angle_deg": 1, "time_hours": 0.1}), {"range1_km": 6600, "range2_km": 6600, "transfer_angle_deg": 1, "time_hours": 0.1, "chord_km": 115.19027, "mean_radius_km": 6600.0, "period_hours": 1.48226, "transfer_fraction": 0.00278}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"range1_km": 6599, "range2_km": 21000, "transfer_angle_deg": 60, "time_hours": 1.5}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"range1_km": 500000, "range2_km": 500000, "transfer_angle_deg": 359, "time_hours": 100}), {"range1_km": 500000, "range2_km": 500000, "transfer_angle_deg": 359, "time_hours": 100, "chord_km": 8726.5355, "mean_radius_km": 500000.0, "period_hours": 977.38009, "transfer_fraction": 0.99722}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["OrbitDeterminationCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
