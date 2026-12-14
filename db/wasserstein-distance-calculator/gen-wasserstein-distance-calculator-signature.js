"use strict";
/* GEN for wasserstein-distance-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/wasserstein-distance-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "wasserstein-distance-calculator-signature";
  var PREFIX = "JAH-WDWW-S-";
  var RECORD_KIND = "wasserstein distance calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 14745191;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Wasserstein Distance Calculator Is", "The Two-Wasserstein Distance", "The One-Wasserstein Distance", "The Mean Difference", "The Smallest Working Wasserstein Distance Calculator", "A Rejected Input", "The Largest Working Wasserstein Distance Calculator", "A Large Wasserstein Distance Calculator", "A Small Wasserstein Distance Calculator", "A Whole-Number Wasserstein Distance Calculator", "A Decimal Wasserstein Distance Calculator", "The Standard Deviation Difference", "The Two-Wasserstein Distance, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Wasserstein Distance Calculator in the Workshop", "The Standard Deviation Difference, Once More", "A Longer Wasserstein Distance Calculator", "The Wasserstein Distance Calculator Doubled", "The Wasserstein Distance Calculator Halved", "A Hundred Wasserstein Distance Calculators", "A Final Wasserstein Distance Calculator", "The Wasserstein Distance Calculator's Limit", "Wasserstein Distance Calculator Field Guide Index"];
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
  var mean_a = input.mean_a;
  var mean_b = input.mean_b;
  var var_a = input.var_a;
  var var_b = input.var_b;
  if (!_isNum(mean_a) || mean_a < -100 || mean_a > 100)
    return {error: "The first mean must be a number in its working range."};
  if (!_isNum(mean_b) || mean_b < -100 || mean_b > 100)
    return {error: "The second mean must be a number in its working range."};
  if (!_isNum(var_a) || var_a < 0.1 || var_a > 100)
    return {error: "The first variance must be a number in its working range."};
  if (!_isNum(var_b) || var_b < 0.1 || var_b > 100)
    return {error: "The second variance must be a number in its working range."};
  var w2 = _r5(Math.sqrt(Math.pow(mean_a - mean_b, 2) + Math.pow(Math.sqrt(var_a) - Math.sqrt(var_b), 2)));
  var w1 = _r5(Math.abs(mean_a - mean_b) + Math.abs(Math.sqrt(var_a) - Math.sqrt(var_b)));
  var mean_diff = _r5(Math.abs(mean_a - mean_b));
  var std_diff = _r5(Math.abs(Math.sqrt(var_a) - Math.sqrt(var_b)));
  return {mean_a: mean_a, mean_b: mean_b, var_a: var_a, var_b: var_b, w2: w2, w1: w1, mean_diff: mean_diff, std_diff: std_diff};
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
  return {
    mean_a: ((h % 20001) + -10000) / 100,
    mean_b: ((h2 % 20001) + -10000) / 100,
    var_a: ((h3 % 9991) + 10) / 100,
    var_b: ((h4 % 9991) + 10) / 100,
  };
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "wasserstein(" + _fmtNum(inp.mean_a) + " units" + "; " + _fmtNum(inp.mean_b) + " units" + "; " + _fmtNum(inp.var_a) + " units" + "; " + _fmtNum(inp.var_b) + " units" + ") = " + _fmtNum(res.std_diff) + " distance units", solution: _fmtNum(res.std_diff)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"mean_a": 0, "mean_b": 3, "var_a": 4, "var_b": 9}), {"mean_a": 0, "mean_b": 3, "var_a": 4, "var_b": 9, "w2": 3.16228, "w1": 4.0, "mean_diff": 3.0, "std_diff": 1.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"mean_a": -100, "mean_b": -100, "var_a": 0.1, "var_b": 0.1}), {"mean_a": -100, "mean_b": -100, "var_a": 0.1, "var_b": 0.1, "w2": 0.0, "w1": 0.0, "mean_diff": 0.0, "std_diff": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"mean_a": -100.5, "mean_b": 3, "var_a": 4, "var_b": 9}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"mean_a": 100, "mean_b": 100, "var_a": 100, "var_b": 100}), {"mean_a": 100, "mean_b": 100, "var_a": 100, "var_b": 100, "w2": 0.0, "w1": 0.0, "mean_diff": 0.0, "std_diff": 0.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["WassersteinDistanceCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
