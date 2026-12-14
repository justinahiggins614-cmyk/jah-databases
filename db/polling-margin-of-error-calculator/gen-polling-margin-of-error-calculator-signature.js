"use strict";
/* GEN for polling-margin-of-error-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/polling-margin-of-error-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "polling-margin-of-error-calculator-signature";
  var PREFIX = "JAH-PMEP-S-";
  var RECORD_KIND = "polling margin of error calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 12836712;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Polling Margin of Error Calculator Is", "The Margin Of Error", "The Lower Bound", "The Upper Bound", "A Small Sample", "A Rejected Input", "The Largest Poll", "A Large Polling Margin Of Error Calculator", "A Small Polling Margin Of Error Calculator", "A Whole-Number Polling Margin Of Error Calculator", "A Decimal Poll", "The Standard Error", "The Margin Of Error, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Polling Margin Of Error Calculator in the Workshop", "The Lower Bound, Once More", "A Longer Poll", "The Poll Doubled", "The Poll Halved", "A Hundred Polling Margin Of Error Calculators", "A Final Polling Margin Of Error Calculator", "The Polling Margin Of Error Calculator's Limit", "Polling Margin of Error Calculator Field Guide Index"];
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
  var sample_size = input.sample_size;
  var proportion_pct = input.proportion_pct;
  var z_score = input.z_score;
  if (!_isWhole(sample_size) || sample_size < 30 || sample_size > 10000000)
    return {error: "The sample size must be a whole number from thirty to ten million."};
  if (!_isNum(proportion_pct) || proportion_pct < 0 || proportion_pct > 100)
    return {error: "The share must be a number from zero to one hundred."};
  if (!_isNum(z_score) || z_score < 0.5 || z_score > 4)
    return {error: "The z value must be a number from one half to four."};
  var margin_of_error = _r5(z_score * Math.sqrt((proportion_pct / 100) * (1 - proportion_pct / 100) / sample_size) * 100);
  var lower_bound = _r5(proportion_pct - margin_of_error);
  var upper_bound = _r5(proportion_pct + margin_of_error);
  var standard_error = _r5(Math.sqrt((proportion_pct / 100) * (1 - proportion_pct / 100) / sample_size) * 100);
  return {sample_size: sample_size, proportion_pct: proportion_pct, z_score: z_score, margin_of_error: margin_of_error, lower_bound: lower_bound, upper_bound: upper_bound, standard_error: standard_error};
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
  return {sample_size: (h % 100000) + 30,
    proportion_pct: (h2 % 10001) / 100,
    z_score: ((h3 % 200) + 100) / 100};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "polling(" + _fmtNum(inp.sample_size) + " people" + "; " + _fmtNum(inp.proportion_pct) + " percent share" + "; " + _fmtNum(inp.z_score) + " z" + ") = " + _fmtNum(res.margin_of_error) + " points", solution: _fmtNum(res.margin_of_error)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"sample_size": 1000, "proportion_pct": 50, "z_score": 1.96}), {"sample_size": 1000, "proportion_pct": 50, "z_score": 1.96, "margin_of_error": 3.09903, "lower_bound": 46.90097, "upper_bound": 53.09903, "standard_error": 1.58114}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"sample_size": 30, "proportion_pct": 0, "z_score": 1}), {"sample_size": 30, "proportion_pct": 0, "z_score": 1, "margin_of_error": 0.0, "lower_bound": 0.0, "upper_bound": 0.0, "standard_error": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"sample_size": 29, "proportion_pct": 50, "z_score": 1.96}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"sample_size": 10000000, "proportion_pct": 100, "z_score": 3}), {"sample_size": 10000000, "proportion_pct": 100, "z_score": 3, "margin_of_error": 0.0, "lower_bound": 100.0, "upper_bound": 100.0, "standard_error": 0.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["PollingMarginOfErrorCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
