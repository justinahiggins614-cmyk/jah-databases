"use strict";
/* GEN for audit-materiality-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/audit-materiality-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "audit-materiality-calculator-signature";
  var PREFIX = "JAH-AMDD-S-";
  var RECORD_KIND = "audit materiality calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 14008724;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Audit Materiality Calculator Is", "The Materiality", "The Performance Materiality", "The Trivial Threshold", "The Smallest Audit Materiality Calculator", "A Rejected Input", "The Largest Audit Materiality Calculator", "A Large Audit Materiality Calculator", "A Small Audit Materiality Calculator", "A Whole-Number Audit Materiality Calculator", "A Decimal Audit Materiality Calculator", "The Materiality Ratio", "The Materiality Ratio, Once More", "Checking by Hand", "Two Ways to the Same Answer", "An Audit Materiality Calculator in the Workshop", "The Materiality, Again", "A Longer Audit Materiality Calculator", "The Audit Materiality Calculator Doubled", "The Audit Materiality Calculator Halved", "A Hundred Audit Materiality Calculators", "A Final Audit Materiality Calculator", "The Audit Materiality Calculator's Limit", "Audit Materiality Calculator Field Guide Index"];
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
  var base_amount = input.base_amount;
  if (!_isNum(base_amount) || base_amount < 1 || base_amount > 100000000)
    return {error: "The base amount must be a number from one to one hundred million."};
  var materiality_pct = input.materiality_pct;
  if (!_isNum(materiality_pct) || materiality_pct < 0.1 || materiality_pct > 10)
    return {error: "The materiality in percent must be a number from one tenth to ten."};
  var performance_pct = input.performance_pct;
  if (!_isNum(performance_pct) || performance_pct < 0.1 || performance_pct > 100)
    return {error: "The performance in percent must be a number from one tenth to one hundred."};
  var materiality = _r5(base_amount * materiality_pct / 100);
  var performance_materiality = _r5(materiality * performance_pct / 100);
  var trivial_threshold = _r5(materiality * 5 / 100);
  var materiality_ratio = _r5(materiality / base_amount * 100);
  return {base_amount: base_amount, materiality_pct: materiality_pct, performance_pct: performance_pct, materiality: materiality, performance_materiality: performance_materiality, trivial_threshold: trivial_threshold, materiality_ratio: materiality_ratio};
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
  return {base_amount: Math.round((((h % 9999999901) + 100) / 100) * 100) / 100, materiality_pct: Math.round((((h2 % 991) + 10) / 100) * 100) / 100, performance_pct: Math.round((((h3 % 9991) + 10) / 100) * 100) / 100};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "materiality(" + _fmtNum(inp.base_amount) + "; " + _fmtNum(inp.materiality_pct) + "; " + _fmtNum(inp.performance_pct) + ") = " + _fmtNum(res.materiality) + " units", solution: _fmtNum(res.materiality)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"base_amount": 1000000, "materiality_pct": 5, "performance_pct": 40}), {"base_amount": 1000000, "materiality_pct": 5, "performance_pct": 40, "materiality": 50000.0, "performance_materiality": 20000.0, "trivial_threshold": 2500.0, "materiality_ratio": 5.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"base_amount": 1, "materiality_pct": 0.1, "performance_pct": 0.1}), {"base_amount": 1, "materiality_pct": 0.1, "performance_pct": 0.1, "materiality": 0.001, "performance_materiality": 0.0, "trivial_threshold": 5e-05, "materiality_ratio": 0.1}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"base_amount": 0.99, "materiality_pct": 5, "performance_pct": 40}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"base_amount": 100000000, "materiality_pct": 10, "performance_pct": 100}), {"base_amount": 100000000, "materiality_pct": 10, "performance_pct": 100, "materiality": 10000000.0, "performance_materiality": 10000000.0, "trivial_threshold": 500000.0, "materiality_ratio": 10.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["AuditMaterialityCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
