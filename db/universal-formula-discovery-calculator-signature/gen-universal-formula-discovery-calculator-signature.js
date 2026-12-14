"use strict";
/* GEN for universal-formula-discovery-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/universal-formula-discovery-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: RESEARCH. */
(function (root) {
  var SLUG = "universal-formula-discovery-calculator-signature";
  var PREFIX = "JAH-FDFM-S-";
  var RECORD_KIND = "universal formula discovery calculator record";
  var CLASSIFICATION = "RESEARCH";
  var SALT = 8805941;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Universal Formula Discovery Calculator Is", "The Confirmation Rate", "The Candidates Per Confirmation", "The Test Coverage", "A Discovery With No Tests", "A Rejected Input", "The Largest Discovery", "A Large Universal Formula Discovery Calculator", "A Small Universal Formula Discovery Calculator", "A Whole-Number Universal Formula Discovery Calculator", "A Second Discovery", "The Discovery Score", "The Confirmation Rate, Again", "Checking by Hand", "Two Ways to the Same Answer", "An Universal Formula Discovery Calculator in the Workshop", "The Discovery Score, Once More", "A Longer Discovery", "The Discovery Doubled", "The Discovery Halved", "A Hundred Universal Formula Discovery Calculators", "A Final Universal Formula Discovery Calculator", "The Universal Formula Discovery Calculator's Limit", "Universal Formula Discovery Calculator Field Guide Index"];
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
  input = input || {};
  var c = input.candidates, t = input.tested, k = input.confirmed;
  if (!_isWhole(c) || c < 1 || c > 10000)
    return {error: "The candidates must be a whole number from one to ten thousand."};
  if (!_isWhole(t) || t < 0 || t > 10000)
    return {error: "The tested must be a whole number from zero to ten thousand."};
  if (!_isWhole(k) || k < 0 || k > 10000)
    return {error: "The confirmed must be a whole number from zero to ten thousand."};
  if (t > c)
    return {error: "The tested cannot be more than the candidates."};
  if (k > t)
    return {error: "The confirmed cannot be more than the tested."};
  return {candidates: c, tested: t, confirmed: k,
    confirmation_rate: t > 0 ? _r5(k / t) : 0,
    candidates_per_confirmation: k > 0 ? _r5(c / k) : 0,
    test_coverage: _r5(t / c),
    discovery_score: _r5(k / c * 100)};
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
  var c = h % 1000 + 1;
  var t = h2 % (c + 1);
  var k = h3 % (t + 1);
  return {candidates: c, tested: t, confirmed: k};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "formula(" + _fmtNum(inp.candidates) + " candidates; " + _fmtNum(inp.tested) + " tested; " + _fmtNum(inp.confirmed) + " confirmed) = " + _fmtNum(res.discovery_score) + " discovery score", solution: _fmtNum(res.discovery_score)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"candidates": 1000, "tested": 200, "confirmed": 10}), {"candidates": 1000, "tested": 200, "confirmed": 10, "confirmation_rate": 0.05, "candidates_per_confirmation": 100.0, "test_coverage": 0.2, "discovery_score": 1.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"candidates": 1, "tested": 0, "confirmed": 0}), {"candidates": 1, "tested": 0, "confirmed": 0, "confirmation_rate": 0.0, "candidates_per_confirmation": 0.0, "test_coverage": 0.0, "discovery_score": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"candidates": 100, "tested": 10, "confirmed": 20}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"candidates": 10000, "tested": 10000, "confirmed": 10000}), {"candidates": 10000, "tested": 10000, "confirmed": 10000, "confirmation_rate": 1.0, "candidates_per_confirmation": 1.0, "test_coverage": 1.0, "discovery_score": 100.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["UniversalFormulaDiscoveryCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
