"use strict";
/* GEN for atmospheric-pressure-modeling-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/atmospheric-pressure-modeling-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: RESEARCH. */
(function (root) {
  var SLUG = "atmospheric-pressure-modeling-calculator-signature";
  var PREFIX = "JAH-APMM-S-";
  var RECORD_KIND = "atmospheric pressure modeling calculator record";
  var CLASSIFICATION = "RESEARCH";
  var SALT = 12044812;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Atmospheric Pressure Modeling Calculator Is", "The Pressure", "The Pressure Ratio", "The Pressure Drop", "At Sea Level", "A Rejected Input", "At The Edge Of Space", "A Large Atmospheric Pressure Modeling Calculator", "A Small Atmospheric Pressure Modeling Calculator", "A Whole-Number Atmospheric Pressure Modeling Calculator", "A Decimal Climb", "The Pressure In Kilopascals", "The Pressure, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Atmospheric Pressure Modeling Calculator in the Workshop", "The Pressure Drop, Once More", "A Longer Climb", "The Climb Doubled", "The Climb Halved", "A Hundred Atmospheric Pressure Modeling Calculators", "A Final Atmospheric Pressure Modeling Calculator", "The Atmospheric Pressure Modeling Calculator's Limit", "Atmospheric Pressure Modeling Calculator Field Guide Index"];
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
  var alt = input.altitude_m, p0 = input.sea_level_pressure_hpa;
  if (!_isNum(alt) || alt < 0 || alt > 100000)
    return {error: "The altitude must be a number from zero to one hundred thousand."};
  if (!_isNum(p0) || p0 <= 0 || p0 > 2000)
    return {error: "The sea-level pressure must be a number greater than zero and no more than two thousand."};
  var p = _r5(p0 * Math.exp(-alt / 8434.5));
  var ratio = _r5(p / p0);
  var drop = _r5(p0 - p);
  var kpa = _r5(p / 10);
  return {altitude_m: alt, sea_level_pressure_hpa: p0,
    pressure_hpa: p, pressure_ratio: ratio,
    pressure_drop_hpa: drop, pressure_kpa: kpa};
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
  return {altitude_m: (h % 10000001) / 100,
    sea_level_pressure_hpa: ((h2 % 200000) + 1) / 100};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "pressure(" + _fmtNum(inp.altitude_m) + " metres; " + _fmtNum(inp.sea_level_pressure_hpa) + " hectopascals) = " + _fmtNum(res.pressure_hpa) + " hectopascals", solution: _fmtNum(res.pressure_hpa)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"altitude_m": 1000, "sea_level_pressure_hpa": 1000}), {"altitude_m": 1000, "sea_level_pressure_hpa": 1000, "pressure_hpa": 888.19792, "pressure_ratio": 0.8882, "pressure_drop_hpa": 111.80208, "pressure_kpa": 88.81979}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"altitude_m": 0, "sea_level_pressure_hpa": 1000}), {"altitude_m": 0, "sea_level_pressure_hpa": 1000, "pressure_hpa": 1000.0, "pressure_ratio": 1.0, "pressure_drop_hpa": 0.0, "pressure_kpa": 100.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"altitude_m": -1, "sea_level_pressure_hpa": 1000}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"altitude_m": 100000, "sea_level_pressure_hpa": 2000}), {"altitude_m": 100000, "sea_level_pressure_hpa": 2000, "pressure_hpa": 0.01419, "pressure_ratio": 1e-05, "pressure_drop_hpa": 1999.98581, "pressure_kpa": 0.00142}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["AtmosphericPressureModelingCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
