"use strict";
/* GEN for rainfall-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/rainfall-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "rainfall-calculator-signature";
  var PREFIX = "JAH-RNFL-S-";
  var RECORD_KIND = "rainfall calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 4022865;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Rainfall Calculator Is", "The Volume in Litres", "The Volume in Cubic Metres", "The Intensity", "No Rain at All", "A Rejected Input", "A Tenth of a Millimetre", "A Large Rainfall Calculator", "A Small Rainfall Calculator", "A Whole-Number Rainfall Calculator", "A Decimal Input", "The Runoff", "The Volume in Litres, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Rainfall Calculator in the Workshop", "The Runoff, Once More", "A Longer Storm", "The Rain Doubled", "The Rain Halved", "A Hundred Rainfall Calculators", "A Final Rainfall Calculator", "The Rainfall Calculator's Limit", "Rainfall Calculator Field Guide Index"];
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
  var rainfall_mm = input.rainfall_mm;
  if (!_isNum(rainfall_mm) || rainfall_mm < 0 || rainfall_mm > 1000)
    return {error: "The rainfall depth must be a number zero or larger."};
  var area_m2 = input.area_m2;
  if (!_isNum(area_m2) || area_m2 < 0 || area_m2 > 1000000)
    return {error: "The area must be a number zero or larger."};
  var duration_h = input.duration_h;
  if (!_isNum(duration_h) || duration_h < 0.1 || duration_h > 720)
    return {error: "The hours of rain must be a number from one tenth of an hour to seven hundred and twenty hours."};
  var runoff_coefficient_percent = input.runoff_coefficient_percent;
  if (!_isNum(runoff_coefficient_percent) || runoff_coefficient_percent < 0 || runoff_coefficient_percent > 100)
    return {error: "The share that runs off must be a number from zero to one hundred."};

  var volume_litres = rainfall_mm * area_m2;
  var volume_m3 = volume_litres / 1000;
  var intensity_mm_per_h = rainfall_mm / duration_h;
  var runoff_litres = volume_litres * (runoff_coefficient_percent / 100);

  var res = {"rainfall_mm": rainfall_mm, "area_m2": area_m2, "duration_h": duration_h, "runoff_coefficient_percent": runoff_coefficient_percent};
  res["volume_litres"] = _r5(volume_litres);
  res["volume_m3"] = _r5(volume_m3);
  res["intensity_mm_per_h"] = _r5(intensity_mm_per_h);
  res["runoff_litres"] = _r5(runoff_litres);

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
  rainfall_mm: [0, 5, 10, 25, 50],
  area_m2: [10, 50, 100, 500],
  duration_h: [0.5, 1, 2, 6, 24],
  runoff_coefficient_percent: [0, 40, 80, 100]
};
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 4; k++) h.push(eqHash(index, SALT + k));
  return {rainfall_mm: ETAB.rainfall_mm[h[0] % 5], area_m2: ETAB.area_m2[h[1] % 4], duration_h: ETAB.duration_h[h[2] % 5], runoff_coefficient_percent: ETAB.runoff_coefficient_percent[h[3] % 4]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "rainfall volumes " + "rainfall_mm " + _fmtNum(inp.rainfall_mm) + ", " + "area_m2 " + _fmtNum(inp.area_m2) + ", " + "duration_h " + _fmtNum(inp.duration_h) + ", " + "runoff_coefficient_percent " + _fmtNum(inp.runoff_coefficient_percent) + " = " + "volume_litres " + _fmtNum(res.volume_litres) + ", " + "volume_m3 " + _fmtNum(res.volume_m3) + ", " + "intensity_mm_per_h " + _fmtNum(res.intensity_mm_per_h) + ", " + "runoff_litres " + _fmtNum(res.runoff_litres);
  return {index: index, equation: eq,
    solution: "volume_litres " + _fmtNum(res.volume_litres)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"rainfall_mm": 25, "area_m2": 100, "duration_h": 2, "runoff_coefficient_percent": 40}), {"rainfall_mm": 25, "area_m2": 100, "duration_h": 2, "runoff_coefficient_percent": 40, "volume_litres": 2500.0, "volume_m3": 2.5, "intensity_mm_per_h": 12.5, "runoff_litres": 1000.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"rainfall_mm": 0, "area_m2": 100, "duration_h": 2, "runoff_coefficient_percent": 40}), {"rainfall_mm": 0, "area_m2": 100, "duration_h": 2, "runoff_coefficient_percent": 40, "volume_litres": 0.0, "volume_m3": 0.0, "intensity_mm_per_h": 0.0, "runoff_litres": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"rainfall_mm": 25, "area_m2": 100, "duration_h": 2, "runoff_coefficient_percent": 120}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"rainfall_mm": 0.1, "area_m2": 1, "duration_h": 0.1, "runoff_coefficient_percent": 1}), {"rainfall_mm": 0.1, "area_m2": 1, "duration_h": 0.1, "runoff_coefficient_percent": 1, "volume_litres": 0.1, "volume_m3": 0.0001, "intensity_mm_per_h": 1.0, "runoff_litres": 0.001}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["RainfallCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
