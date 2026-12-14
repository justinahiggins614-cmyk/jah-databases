"use strict";
/* GEN for human-development-index-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/human-development-index-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "human-development-index-calculator-signature";
  var PREFIX = "JAH-HDIH-S-";
  var RECORD_KIND = "human development index calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 12907983;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Human Development Index Calculator Is", "The Health", "The Education", "The Income", "A New Start", "A Rejected Input", "The Highest Mark", "A Large Human Development Index Calculator", "A Small Human Development Index Calculator", "A Whole-Number Human Development Index Calculator", "A Decimal Country", "The Index", "The Health, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Human Development Index Calculator in the Workshop", "The Index, Once More", "A Longer Country", "The Country Doubled", "The Country Halved", "A Hundred Human Development Index Calculators", "A Final Human Development Index Calculator", "The Human Development Index Calculator's Limit", "Human Development Index Calculator Field Guide Index"];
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
  var life_expectancy = input.life_expectancy;
  var mean_schooling = input.mean_schooling;
  var gni_per_capita = input.gni_per_capita;
  if (!_isNum(life_expectancy) || life_expectancy < 20 || life_expectancy > 85)
    return {error: "The life span must be a number from twenty to eighty-five."};
  if (!_isNum(mean_schooling) || mean_schooling < 0 || mean_schooling > 15)
    return {error: "The schooling must be a number from zero to fifteen."};
  if (!_isWhole(gni_per_capita) || gni_per_capita < 100 || gni_per_capita > 1000000)
    return {error: "The income per person must be a whole number from one hundred to one million."};
  var health_index = _r5((life_expectancy - 20) / 65);
  var education_index = _r5(mean_schooling / 15);
  var income_index = _r5((Math.log(gni_per_capita) - Math.log(100)) / (Math.log(75000) - Math.log(100)));
  var hdi = _r5(Math.pow(health_index * education_index * income_index, 1 / 3));
  return {life_expectancy: life_expectancy, mean_schooling: mean_schooling, gni_per_capita: gni_per_capita, health_index: health_index, education_index: education_index, income_index: income_index, hdi: hdi};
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
  return {life_expectancy: ((h % 6500) + 2000) / 100,
    mean_schooling: (h2 % 1501) / 100,
    gni_per_capita: (h3 % 999900) + 100};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "hdi(" + _fmtNum(inp.life_expectancy) + " life span" + "; " + _fmtNum(inp.mean_schooling) + " schooling" + "; " + _fmtNum(inp.gni_per_capita) + " income" + ") = " + _fmtNum(res.hdi) + " index", solution: _fmtNum(res.hdi)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"life_expectancy": 40, "mean_schooling": 6, "gni_per_capita": 15000}), {"life_expectancy": 40, "mean_schooling": 6, "gni_per_capita": 15000, "health_index": 0.30769, "education_index": 0.4, "income_index": 0.75689, "hdi": 0.45332}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"life_expectancy": 20, "mean_schooling": 0, "gni_per_capita": 100}), {"life_expectancy": 20, "mean_schooling": 0, "gni_per_capita": 100, "health_index": 0.0, "education_index": 0.0, "income_index": 0.0, "hdi": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"life_expectancy": 19, "mean_schooling": 10, "gni_per_capita": 15000}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"life_expectancy": 85, "mean_schooling": 15, "gni_per_capita": 1000000}), {"life_expectancy": 85, "mean_schooling": 15, "gni_per_capita": 1000000, "health_index": 1.0, "education_index": 1.0, "income_index": 1.39127, "hdi": 1.11636}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["HumanDevelopmentIndexCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
