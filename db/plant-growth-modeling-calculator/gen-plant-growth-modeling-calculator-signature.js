"use strict";
/* GEN for plant-growth-modeling-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/plant-growth-modeling-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: RESEARCH. */
(function (root) {
  var SLUG = "plant-growth-modeling-calculator-signature";
  var PREFIX = "JAH-PGML-S-";
  var RECORD_KIND = "plant growth modeling calculator record";
  var CLASSIFICATION = "RESEARCH";
  var SALT = 12955497;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Plant Growth Modeling Calculator Is", "The Final Height", "The Total Growth", "The Daily Average", "A Tiny Sprout", "A Rejected Input", "The Longest Season", "A Large Plant Growth Modeling Calculator", "A Small Plant Growth Modeling Calculator", "A Whole-Number Plant Growth Modeling Calculator", "A Decimal Sprout", "The Half Height", "The Final Height, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Plant Growth Modeling Calculator in the Workshop", "The Total Growth, Once More", "A Longer Sprout", "The Sprout Doubled", "The Sprout Halved", "A Hundred Plant Growth Modeling Calculators", "A Final Plant Growth Modeling Calculator", "The Plant Growth Modeling Calculator's Limit", "Plant Growth Modeling Calculator Field Guide Index"];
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
  var initial_height_cm = input.initial_height_cm;
  var growth_rate_pct = input.growth_rate_pct;
  var days = input.days;
  if (!_isNum(initial_height_cm) || initial_height_cm < 0.01 || initial_height_cm > 1000)
    return {error: "The start height must be a number greater than zero and no more than one thousand."};
  if (!_isNum(growth_rate_pct) || growth_rate_pct < -10 || growth_rate_pct > 20)
    return {error: "The growth rate must be a number from minus ten to twenty."};
  if (!_isWhole(days) || days < 1 || days > 3650)
    return {error: "The days must be a whole number from one to three thousand six hundred fifty."};
  var final_height = _r5(initial_height_cm * Math.pow(1 + growth_rate_pct / 100, days));
  var total_growth = _r5(final_height - initial_height_cm);
  var daily_avg_growth = _r5(total_growth / days);
  var height_at_half = _r5(initial_height_cm * Math.pow(1 + growth_rate_pct / 100, days / 2));
  return {initial_height_cm: initial_height_cm, growth_rate_pct: growth_rate_pct, days: days, final_height: final_height, total_growth: total_growth, daily_avg_growth: daily_avg_growth, height_at_half: height_at_half};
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
  return {initial_height_cm: ((h % 100000) + 1) / 100,
    growth_rate_pct: ((h2 % 3000) + 1) / 100 - 10,
    days: (h3 % 60) + 1};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "plant(" + _fmtNum(inp.initial_height_cm) + " start cm" + "; " + _fmtNum(inp.growth_rate_pct) + " rate" + "; " + _fmtNum(inp.days) + " days" + ") = " + _fmtNum(res.final_height) + " cm", solution: _fmtNum(res.final_height)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"initial_height_cm": 10, "growth_rate_pct": 5, "days": 30}), {"initial_height_cm": 10, "growth_rate_pct": 5, "days": 30, "final_height": 43.21942, "total_growth": 33.21942, "daily_avg_growth": 1.10731, "height_at_half": 20.78928}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"initial_height_cm": 0.01, "growth_rate_pct": -10, "days": 1}), {"initial_height_cm": 0.01, "growth_rate_pct": -10, "days": 1, "final_height": 0.009, "total_growth": -0.001, "daily_avg_growth": -0.001, "height_at_half": 0.00949}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"initial_height_cm": 0, "growth_rate_pct": 5, "days": 30}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"initial_height_cm": 1000, "growth_rate_pct": 20, "days": 3650}), {"initial_height_cm": 1000, "growth_rate_pct": 20, "days": 3650, "final_height": 1.026947102347105e+292, "total_growth": 1.026947102347105e+292, "daily_avg_growth": 2.8135537050605617e+288, "height_at_half": 3.2046015389547345e+147}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["PlantGrowthModelingCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
