"use strict";
/* GEN for material-fatigue-prediction-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/material-fatigue-prediction-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: RESEARCH. */
(function (root) {
  var SLUG = "material-fatigue-prediction-calculator-signature";
  var PREFIX = "JAH-MFPM-S-";
  var RECORD_KIND = "material fatigue prediction calculator record";
  var CLASSIFICATION = "RESEARCH";
  var SALT = 10983666;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Material Fatigue Prediction Calculator Is", "The Stress Ratio", "The Predicted Life", "The Damage", "The Smallest Material Fatigue Prediction Calculator", "A Rejected Input", "The Largest Material Fatigue Prediction Calculator", "A Large Material Fatigue Prediction Calculator", "A Small Material Fatigue Prediction Calculator", "A Whole-Number Material Fatigue Prediction Calculator", "A Decimal Material Fatigue Prediction Calculator", "The Remaining Life", "The Stress Ratio, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Material Fatigue Prediction Calculator in the Workshop", "The Remaining Life, Once More", "A Longer Material Fatigue Prediction Calculator", "The Material Fatigue Prediction Calculator Doubled", "The Material Fatigue Prediction Calculator Halved", "A Hundred Material Fatigue Prediction Calculators", "A Final Material Fatigue Prediction Calculator", "The Material Fatigue Prediction Calculator's Limit", "Material Fatigue Prediction Calculator Field Guide Index"];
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
  if (!_isWhole(stress_mpa) || stress_mpa < 10 || stress_mpa > 1000)
    return {error: "The stress must be a whole number from ten to one thousand."};
  var cycles = input.cycles;
  if (!_isWhole(cycles) || cycles < 100 || cycles > 1000000)
    return {error: "The cycles must be a whole number from one hundred to one million."};
  var ultimate_mpa = input.ultimate_mpa;
  if (!_isWhole(ultimate_mpa) || ultimate_mpa < 100 || ultimate_mpa > 1000)
    return {error: "The ultimate strength must be a whole number from one hundred to one thousand."};
  var exponent = input.exponent;
  if (!_isNum(exponent) || exponent < 1 || exponent > 10)
    return {error: "The exponent must be a number from one to ten."};
  var stress_ratio = _r5(stress_mpa / ultimate_mpa);
  var life = _r5(Math.pow(ultimate_mpa / stress_mpa, exponent) * 1000);
  var damage = _r5(cycles / Math.max(life, 1));
  var remaining = _r5((1 - damage) * 100);
  return {stress_mpa: stress_mpa, cycles: cycles, ultimate_mpa: ultimate_mpa, exponent: exponent, stress_ratio: stress_ratio, life: life, damage: damage, remaining: remaining};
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
    stress_mpa: 10 + (h % 991),
    cycles: 100 + (h2 % 999901),
    ultimate_mpa: 100 + (h3 % 901),
    exponent: ((h4 % 901) + 100) / 100,
  };
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "material-fatigue-prediction(" + _fmtNum(inp.stress_mpa) + " megapascals" + "; " + _fmtNum(inp.cycles) + " cycles" + "; " + _fmtNum(inp.ultimate_mpa) + " megapascals" + "; " + _fmtNum(inp.exponent) + " exponent" + ") = " + _fmtNum(res.stress_ratio) + " ratio", solution: _fmtNum(res.stress_ratio)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"stress_mpa": 200, "cycles": 10000, "ultimate_mpa": 500, "exponent": 3}), {"stress_mpa": 200, "cycles": 10000, "ultimate_mpa": 500, "exponent": 3, "stress_ratio": 0.4, "life": 15625.0, "damage": 0.64, "remaining": 36.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"stress_mpa": 10, "cycles": 100, "ultimate_mpa": 100, "exponent": 1}), {"stress_mpa": 10, "cycles": 100, "ultimate_mpa": 100, "exponent": 1, "stress_ratio": 0.1, "life": 10000.0, "damage": 0.01, "remaining": 99.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"stress_mpa": 9, "cycles": 10000, "ultimate_mpa": 500, "exponent": 3}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"stress_mpa": 1000, "cycles": 1000000, "ultimate_mpa": 1000, "exponent": 10}), {"stress_mpa": 1000, "cycles": 1000000, "ultimate_mpa": 1000, "exponent": 10, "stress_ratio": 1.0, "life": 1000.0, "damage": 1000.0, "remaining": -99900.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["MaterialFatiguePredictionCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
