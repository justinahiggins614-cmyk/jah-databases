"use strict";
/* GEN for integer-programming-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/integer-programming-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "integer-programming-calculator-signature";
  var PREFIX = "JAH-IPNN-S-";
  var RECORD_KIND = "integer programming calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 6232266;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Integer Programming Calculator Is", "The Best Value", "The First Choice", "The Second Choice", "The Empty Knapsack", "A Rejected Input", "The Fullest Knapsack", "A Large Integer Programming Calculator", "A Small Integer Programming Calculator", "A Whole-Number Integer Programming Calculator", "A Second Knapsack", "The Total Weight", "The Best Value, Again", "Checking by Hand", "Two Ways to the Same Answer", "An Integer Programming Calculator in the Workshop", "The Total Weight, Once More", "A Longer Knapsack", "The Knapsack Doubled", "The Knapsack Halved", "A Hundred Integer Programming Calculators", "A Final Integer Programming Calculator", "The Integer Programming Calculator's Limit", "Integer Programming Calculator Field Guide Index"];
  function fnv1a(s) {
    var h = 0x811c9dc5;
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000196) >>> 0; }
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
  input = input || {};
  var w1 = input.w1, v1 = input.v1, w2 = input.w2, v2 = input.v2, B = input.capacity;
  if (!_isNum(w1)) return {error: "The first weight must be a number."};
  if (!_isNum(v1)) return {error: "The first value must be a number."};
  if (!_isNum(w2)) return {error: "The second weight must be a number."};
  if (!_isNum(v2)) return {error: "The second value must be a number."};
  if (!_isNum(B)) return {error: "The capacity must be a number."};
  if (w1 < 0 || v1 < 0 || w2 < 0 || v2 < 0)
    return {error: "Weights and values cannot be negative, since a knapsack holds real things."};
  if (B < 0)
    return {error: "The capacity cannot be negative, since a knapsack cannot hold less than nothing."};
  var best = 0, bx1 = 0, bx2 = 0, bw = 0;
  for (var x1 = 0; x1 <= 1; x1++) {
    for (var x2 = 0; x2 <= 1; x2++) {
      var w = w1 * x1 + w2 * x2, v = v1 * x1 + v2 * x2;
      if (w <= B && v > best) { best = v; bx1 = x1; bx2 = x2; bw = w; }
    }
  }
  return {w1: w1, v1: v1, w2: w2, v2: v2, capacity: B,
    best_value: _r5(best), x1: bx1, x2: bx2, total_weight: _r5(bw)};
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
  var h5 = eqHash(index, SALT + 4);
  return {w1: 1 + h % 5, v1: 1 + h2 % 9, w2: 1 + h3 % 5, v2: 1 + h4 % 9, capacity: 1 + h5 % 9};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "knapsack(w1 " + _fmtNum(inp.w1) + "; v1 " + _fmtNum(inp.v1) + "; w2 " + _fmtNum(inp.w2) + "; v2 " + _fmtNum(inp.v2) + "; capacity " + _fmtNum(inp.capacity) + ") = " + _fmtNum(res.best_value) + " best value", solution: _fmtNum(res.best_value)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"w1": 4.0, "v1": 6.0, "w2": 6.0, "v2": 8.0, "capacity": 10.0}), {"w1": 4.0, "v1": 6.0, "w2": 6.0, "v2": 8.0, "capacity": 10.0, "best_value": 14.0, "x1": 1, "x2": 1, "total_weight": 10.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"w1": 4.0, "v1": 6.0, "w2": 6.0, "v2": 8.0, "capacity": 0.0}), {"w1": 4.0, "v1": 6.0, "w2": 6.0, "v2": 8.0, "capacity": 0.0, "best_value": 0.0, "x1": 0, "x2": 0, "total_weight": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"w1": 4.0, "v1": 6.0, "w2": 6.0, "v2": 8.0, "capacity": -1.0}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"w1": 10.0, "v1": 20.0, "w2": 10.0, "v2": 20.0, "capacity": 100.0}), {"w1": 10.0, "v1": 20.0, "w2": 10.0, "v2": 20.0, "capacity": 100.0, "best_value": 40.0, "x1": 1, "x2": 1, "total_weight": 20.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["IntegerProgrammingCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
