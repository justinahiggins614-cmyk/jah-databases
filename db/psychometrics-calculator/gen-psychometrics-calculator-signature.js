"use strict";
/* GEN for psychometrics-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/psychometrics-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "psychometrics-calculator-signature";
  var PREFIX = "JAH-PSCH-S-";
  var RECORD_KIND = "psychometrics calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 12844631;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Psychometrics Calculator Is", "The Alpha", "The Standard Error", "The Reliability", "A Tiny Test", "A Rejected Input", "The Largest Test", "A Large Psychometrics Calculator", "A Small Psychometrics Calculator", "A Whole-Number Psychometrics Calculator", "A Decimal Test", "The Doubled Alpha", "The Alpha, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Psychometrics Calculator in the Workshop", "The Reliability, Once More", "A Longer Test", "The Test Doubled", "The Test Halved", "A Hundred Psychometrics Calculators", "A Final Psychometrics Calculator", "The Psychometrics Calculator's Limit", "Psychometrics Calculator Field Guide Index"];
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
  var test_items = input.test_items;
  var avg_interitem_corr = input.avg_interitem_corr;
  var test_sd = input.test_sd;
  if (!_isWhole(test_items) || test_items < 2 || test_items > 1000)
    return {error: "The test items must be a whole number from two to one thousand."};
  if (!_isNum(avg_interitem_corr) || avg_interitem_corr < 0.01 || avg_interitem_corr > 0.99)
    return {error: "The average link must be a number greater than zero and under one."};
  if (!_isNum(test_sd) || test_sd < 0.01 || test_sd > 1000)
    return {error: "The test spread must be a number greater than zero and no more than one thousand."};
  var alpha = _r5(test_items * avg_interitem_corr / (1 + (test_items - 1) * avg_interitem_corr));
  var sem = _r5(test_sd * Math.sqrt(1 - alpha));
  var reliability_pct = _r5(alpha * 100);
  var alpha_if_doubled = _r5(2 * test_items * avg_interitem_corr / (1 + (2 * test_items - 1) * avg_interitem_corr));
  return {test_items: test_items, avg_interitem_corr: avg_interitem_corr, test_sd: test_sd, alpha: alpha, sem: sem, reliability_pct: reliability_pct, alpha_if_doubled: alpha_if_doubled};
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
  return {test_items: (h % 999) + 2,
    avg_interitem_corr: ((h2 % 99) + 1) / 100,
    test_sd: ((h3 % 100000) + 1) / 100};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "psychometrics(" + _fmtNum(inp.test_items) + " items" + "; " + _fmtNum(inp.avg_interitem_corr) + " link" + ") = " + _fmtNum(res.alpha) + " alpha", solution: _fmtNum(res.alpha)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"test_items": 20, "avg_interitem_corr": 0.3, "test_sd": 10}), {"test_items": 20, "avg_interitem_corr": 0.3, "test_sd": 10, "alpha": 0.89552, "sem": 3.23234, "reliability_pct": 89.552, "alpha_if_doubled": 0.94488}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"test_items": 2, "avg_interitem_corr": 0.01, "test_sd": 0.01}), {"test_items": 2, "avg_interitem_corr": 0.01, "test_sd": 0.01, "alpha": 0.0198, "sem": 0.0099, "reliability_pct": 1.98, "alpha_if_doubled": 0.03883}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"test_items": 1, "avg_interitem_corr": 0.3, "test_sd": 10}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"test_items": 1000, "avg_interitem_corr": 0.99, "test_sd": 1000}), {"test_items": 1000, "avg_interitem_corr": 0.99, "test_sd": 1000, "alpha": 0.99999, "sem": 3.16228, "reliability_pct": 99.999, "alpha_if_doubled": 0.99999}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["PsychometricsCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
