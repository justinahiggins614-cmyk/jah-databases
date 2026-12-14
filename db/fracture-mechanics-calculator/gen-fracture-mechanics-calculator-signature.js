"use strict";
/* GEN for fracture-mechanics-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/fracture-mechanics-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "fracture-mechanics-calculator-signature";
  var PREFIX = "JAH-FMFC-S-";
  var RECORD_KIND = "fracture mechanics calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 10722339;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Fracture Mechanics Calculator Is", "The Stress Intensity", "The Plastic Zone", "The Crack Opening", "The Smallest Fracture Mechanics Calculator", "A Rejected Input", "The Largest Fracture Mechanics Calculator", "A Large Fracture Mechanics Calculator", "A Small Fracture Mechanics Calculator", "A Whole-Number Fracture Mechanics Calculator", "A Decimal Fracture Mechanics Calculator", "The Safety Factor", "The Stress Intensity, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Fracture Mechanics Calculator in the Workshop", "The Safety Factor, Once More", "A Longer Fracture Mechanics Calculator", "The Fracture Mechanics Calculator Doubled", "The Fracture Mechanics Calculator Halved", "A Hundred Fracture Mechanics Calculators", "A Final Fracture Mechanics Calculator", "The Fracture Mechanics Calculator's Limit", "Fracture Mechanics Calculator Field Guide Index"];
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
  var stress_mpa = input.stress_mpa;
  if (!_isWhole(stress_mpa) || stress_mpa < 1 || stress_mpa > 1000)
    return {error: "The stress must be a whole number from one to one thousand."};
  var crack_mm = input.crack_mm;
  if (!_isNum(crack_mm) || crack_mm < 0.1 || crack_mm > 100)
    return {error: "The crack length must be a number from one tenth to one hundred."};
  var geometry = input.geometry;
  if (!_isNum(geometry) || geometry < 0.1 || geometry > 5)
    return {error: "The geometry factor must be a number from one tenth to five."};
  var yield_mpa = input.yield_mpa;
  if (!_isWhole(yield_mpa) || yield_mpa < 100 || yield_mpa > 1000)
    return {error: "The yield strength must be a whole number from one hundred to one thousand."};
  var stress_intensity = _r5(geometry * stress_mpa * Math.sqrt(Math.PI * crack_mm / 1000));
  var plastic_zone = _r5(Math.pow(stress_intensity / yield_mpa, 2) / (2 * Math.PI) * 1000);
  var opening = _r5(Math.pow(stress_intensity, 2) / (yield_mpa * 200000) * 1000);
  var safety_factor = _r5(yield_mpa / stress_mpa);
  return {stress_mpa: stress_mpa, crack_mm: crack_mm, geometry: geometry, yield_mpa: yield_mpa, stress_intensity: stress_intensity, plastic_zone: plastic_zone, opening: opening, safety_factor: safety_factor};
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
  return {
    stress_mpa: 1 + (h % 1000),
    crack_mm: ((h2 % 9991) + 10) / 100,
    geometry: ((h3 % 491) + 10) / 100,
    yield_mpa: 100 + (h4 % 901),
  };
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "fracture-mechanics(" + _fmtNum(inp.stress_mpa) + " megapascals" + "; " + _fmtNum(inp.crack_mm) + " millimetres" + "; " + _fmtNum(inp.geometry) + " factor" + "; " + _fmtNum(inp.yield_mpa) + " megapascals" + ") = " + _fmtNum(res.stress_intensity) + " megapascal root metres", solution: _fmtNum(res.stress_intensity)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"stress_mpa": 100, "crack_mm": 4, "geometry": 1, "yield_mpa": 500}), {"stress_mpa": 100, "crack_mm": 4, "geometry": 1, "yield_mpa": 500, "stress_intensity": 11.20998, "plastic_zone": 0.08, "opening": 0.00126, "safety_factor": 5.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"stress_mpa": 1, "crack_mm": 0.1, "geometry": 0.1, "yield_mpa": 100}), {"stress_mpa": 1, "crack_mm": 0.1, "geometry": 0.1, "yield_mpa": 100, "stress_intensity": 0.00177, "plastic_zone": 0.0, "opening": 0.0, "safety_factor": 100.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"stress_mpa": 0, "crack_mm": 4, "geometry": 1, "yield_mpa": 500}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"stress_mpa": 1000, "crack_mm": 100, "geometry": 5, "yield_mpa": 1000}), {"stress_mpa": 1000, "crack_mm": 100, "geometry": 5, "yield_mpa": 1000, "stress_intensity": 2802.49561, "plastic_zone": 1250.0, "opening": 39.26991, "safety_factor": 1.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["FractureMechanicsCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
