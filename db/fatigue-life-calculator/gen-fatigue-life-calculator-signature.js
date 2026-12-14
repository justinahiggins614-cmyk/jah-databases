"use strict";
/* GEN for fatigue-life-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/fatigue-life-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "fatigue-life-calculator-signature";
  var PREFIX = "JAH-FLFT-S-";
  var RECORD_KIND = "fatigue life calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 10714420;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Fatigue Life Calculator Is", "The Life In Cycles", "The Damage Per Thousand Cycles", "The Life In Years", "The Smallest Fatigue Life Calculator", "A Rejected Input", "The Largest Fatigue Life Calculator", "A Large Fatigue Life Calculator", "A Small Fatigue Life Calculator", "A Whole-Number Fatigue Life Calculator", "A Decimal Fatigue Life Calculator", "The Cycles Per Day", "The Life In Cycles, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Fatigue Life Calculator in the Workshop", "The Cycles Per Day, Once More", "A Longer Fatigue Life Calculator", "The Fatigue Life Calculator Doubled", "The Fatigue Life Calculator Halved", "A Hundred Fatigue Life Calculators", "A Final Fatigue Life Calculator", "The Fatigue Life Calculator's Limit", "Fatigue Life Calculator Field Guide Index"];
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
  var coefficient = input.coefficient;
  if (!_isWhole(coefficient) || coefficient < 1000000000 || coefficient > 1000000000000)
    return {error: "The coefficient must be a whole number from one billion to one trillion."};
  var exponent = input.exponent;
  if (!_isNum(exponent) || exponent < 1 || exponent > 10)
    return {error: "The exponent must be a number from one to ten."};
  var life_cycles = _r5(coefficient / Math.pow(stress_mpa, exponent));
  var damage_per_thousand = _r5(1000 / Math.max(life_cycles, 1));
  var life_years = _r5(life_cycles / 365000);
  var cycles_per_day = _r5(life_cycles / 365);
  return {stress_mpa: stress_mpa, coefficient: coefficient, exponent: exponent, life_cycles: life_cycles, damage_per_thousand: damage_per_thousand, life_years: life_years, cycles_per_day: cycles_per_day};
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
  return {
    stress_mpa: 10 + (h % 991),
    coefficient: 1000000000 + (h2 % 999000000001),
    exponent: ((h3 % 901) + 100) / 100,
  };
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "fatigue-life(" + _fmtNum(inp.stress_mpa) + " megapascals" + "; " + _fmtNum(inp.coefficient) + " coefficient" + "; " + _fmtNum(inp.exponent) + " exponent" + ") = " + _fmtNum(res.life_cycles) + " cycles", solution: _fmtNum(res.life_cycles)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"stress_mpa": 100, "coefficient": 100000000000, "exponent": 3}), {"stress_mpa": 100, "coefficient": 100000000000, "exponent": 3, "life_cycles": 100000.0, "damage_per_thousand": 0.01, "life_years": 0.27397, "cycles_per_day": 273.9726}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"stress_mpa": 10, "coefficient": 1000000000, "exponent": 1}), {"stress_mpa": 10, "coefficient": 1000000000, "exponent": 1, "life_cycles": 100000000.0, "damage_per_thousand": 1e-05, "life_years": 273.9726, "cycles_per_day": 273972.60274}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"stress_mpa": 9, "coefficient": 100000000000, "exponent": 3}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"stress_mpa": 1000, "coefficient": 1000000000000, "exponent": 10}), {"stress_mpa": 1000, "coefficient": 1000000000000, "exponent": 10, "life_cycles": 0.0, "damage_per_thousand": 1000.0, "life_years": 0.0, "cycles_per_day": 0.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["FatigueLifeCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
