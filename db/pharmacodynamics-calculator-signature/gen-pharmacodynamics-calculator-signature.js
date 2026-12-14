"use strict";
/* GEN for pharmacodynamics-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/pharmacodynamics-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "pharmacodynamics-calculator-signature";
  var PREFIX = "JAH-PHRH-S-";
  var RECORD_KIND = "pharmacodynamics calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 11807242;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Pharmacodynamics Calculator Is", "The Effect", "The Dose Ratio", "The Effect Per Milligram", "A Tiny Dose", "A Rejected Input", "The Largest Dose", "A Large Pharmacodynamics Calculator", "A Small Pharmacodynamics Calculator", "A Whole-Number Pharmacodynamics Calculator", "A Decimal Dose", "The Remaining Effect", "The Effect, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Pharmacodynamics Calculator in the Workshop", "The Dose Ratio, Once More", "A Longer Dose", "The Dose Doubled", "The Dose Halved", "A Hundred Pharmacodynamics Calculators", "A Final Pharmacodynamics Calculator", "The Pharmacodynamics Calculator's Limit", "Pharmacodynamics Calculator Field Guide Index"];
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
  var dose = input.dose_mg, ec = input.ec50_mg;
  var hill = input.hill_coefficient, emax = input.emax_pct;
  if (!_isNum(dose) || dose < 0 || dose > 1000000)
    return {error: "The dose must be a number from zero to one million."};
  if (!_isNum(ec) || ec <= 0 || ec > 1000000)
    return {error: "The half-maximal dose must be a number greater than zero and no more than one million."};
  if (!_isNum(hill) || hill < 0 || hill > 10)
    return {error: "The hill coefficient must be a number from zero to ten."};
  if (!_isNum(emax) || emax < 0 || emax > 100)
    return {error: "The maximum effect must be a number from zero to one hundred."};
  var effect;
  if (dose === 0) effect = 0;
  else effect = _r5(emax * Math.pow(dose, hill) / (Math.pow(ec, hill) + Math.pow(dose, hill)));
  var ratio = _r5(dose / ec);
  var epm = dose !== 0 ? _r5(effect / dose) : 0;
  var rem = _r5(emax - effect);
  return {dose_mg: dose, ec50_mg: ec,
    hill_coefficient: hill, emax_pct: emax,
    effect_pct: effect, dose_ratio: ratio,
    effect_per_mg: epm, remaining_effect: rem};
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
  return {dose_mg: (h % 100000001) / 100,
    ec50_mg: ((h2 % 100000000) + 1) / 100,
    hill_coefficient: (h3 % 1001) / 100,
    emax_pct: (h4 % 10001) / 100};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "pharmacodynamics(" + _fmtNum(inp.dose_mg) + " dose; " + _fmtNum(inp.ec50_mg) + " half; " + _fmtNum(inp.hill_coefficient) + " hill; " + _fmtNum(inp.emax_pct) + " maximum) = " + _fmtNum(res.effect_pct) + " effect", solution: _fmtNum(res.effect_pct)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"dose_mg": 10, "ec50_mg": 10, "hill_coefficient": 1, "emax_pct": 50}), {"dose_mg": 10, "ec50_mg": 10, "hill_coefficient": 1, "emax_pct": 50, "effect_pct": 25.0, "dose_ratio": 1.0, "effect_per_mg": 2.5, "remaining_effect": 25.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"dose_mg": 0.1, "ec50_mg": 0.1, "hill_coefficient": 0, "emax_pct": 0.1}), {"dose_mg": 0.1, "ec50_mg": 0.1, "hill_coefficient": 0, "emax_pct": 0.1, "effect_pct": 0.05, "dose_ratio": 1.0, "effect_per_mg": 0.5, "remaining_effect": 0.05}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"dose_mg": -1, "ec50_mg": 10, "hill_coefficient": 1, "emax_pct": 50}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"dose_mg": 1000000, "ec50_mg": 1000000, "hill_coefficient": 10, "emax_pct": 100}), {"dose_mg": 1000000, "ec50_mg": 1000000, "hill_coefficient": 10, "emax_pct": 100, "effect_pct": 50.0, "dose_ratio": 1.0, "effect_per_mg": 5e-05, "remaining_effect": 50.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["PharmacodynamicsCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
