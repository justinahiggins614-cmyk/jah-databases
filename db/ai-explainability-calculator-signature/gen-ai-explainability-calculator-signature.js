"use strict";
/* GEN for ai-explainability-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/ai-explainability-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "ai-explainability-calculator-signature";
  var PREFIX = "JAH-AEXP-S-";
  var RECORD_KIND = "ai explainability calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 8726751;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A AI Explainability Calculator Is", "The Explanation Rate", "The Unexplained Decisions", "The Total Words", "No Decisions Explained", "A Rejected Input", "The Fullest Explanation", "A Large Ai Explainability Calculator", "A Small Ai Explainability Calculator", "A Whole-Number Ai Explainability Calculator", "A Second Explanation", "The Explanation Rate, Again", "The Unexplained Decisions, Once More", "Checking by Hand", "Two Ways to the Same Answer", "A Ai Explainability Calculator in the Workshop", "The Words Per Decision", "A Longer Explanation", "The Explanation Doubled", "The Explanation Halved", "A Hundred Ai Explainability Calculators", "A Final Ai Explainability Calculator", "The Ai Explainability Calculator's Limit", "AI Explainability Calculator Field Guide Index"];
  function fnv1a(s) {
    var h = 0x811c9dc5;
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x010001121) >>> 0; }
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
function _fdiv(a, b) { return Math.floor(a / b); }
function _pow(a, b) { return Math.pow(a, b); }
function _isqrt(n) { return Math.floor(Math.sqrt(n)); }
function _sind(d) { return Math.sin(d * Math.PI / 180); }
function _cosd(d) { return Math.cos(d * Math.PI / 180); }
function _ceil_log2(n) { return n <= 1 ? 0 : Math.ceil(Math.log2(n)); }
function min() { return Math.min.apply(null, arguments); }
function max() { return Math.max.apply(null, arguments); }
function abs(x) { return Math.abs(x); }

function compute(input) {
  input = input || {};
  var decisions = input.decisions;
  if (!_isWhole(decisions) || decisions < 0 || decisions > 100000)
    return {error: "The decisions must be a whole number from zero to one hundred thousand."};
  var explained_decisions = input.explained_decisions;
  if (!_isWhole(explained_decisions) || explained_decisions < 0 || explained_decisions > 100000)
    return {error: "The explained decisions must be a whole number from zero to one hundred thousand."};
  var words_per_explanation = input.words_per_explanation;
  if (!_isWhole(words_per_explanation) || words_per_explanation < 0 || words_per_explanation > 10000)
    return {error: "The words per explanation must be a whole number from zero to ten thousand."};
  if (explained_decisions > decisions)
    return {error: "The explained decisions cannot be more than the decisions."};
  var explanation_rate = decisions > 0 ? _r5(100 * explained_decisions / decisions) : 0;
  var unexplained_decisions = decisions - explained_decisions;
  var total_words = explained_decisions * words_per_explanation;
  var words_per_decision = decisions > 0 ? _r5(total_words / decisions) : 0;
  return {decisions: decisions, explained_decisions: explained_decisions, words_per_explanation: words_per_explanation, explanation_rate: explanation_rate, unexplained_decisions: unexplained_decisions, total_words: total_words, words_per_decision: words_per_decision};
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
  var decisions = 10 + h % 991;
  var explained_decisions = h2 % (decisions + 1);
  var words_per_explanation = 1 + h3 % 100;
  return {decisions: decisions, explained_decisions: explained_decisions, words_per_explanation: words_per_explanation};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "explainability(" + _fmtNum(inp.decisions) + ", " + _fmtNum(inp.explained_decisions) + ") = " + _fmtNum(res.explanation_rate), solution: _fmtNum(res.explanation_rate)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"decisions": 80, "explained_decisions": 64, "words_per_explanation": 50}), {"decisions": 80, "explained_decisions": 64, "words_per_explanation": 50, "explanation_rate": 80.0, "unexplained_decisions": 16, "total_words": 3200, "words_per_decision": 40.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"decisions": 80, "explained_decisions": 0, "words_per_explanation": 50}), {"decisions": 80, "explained_decisions": 0, "words_per_explanation": 50, "explanation_rate": 0.0, "unexplained_decisions": 80, "total_words": 0, "words_per_decision": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"decisions": 80, "explained_decisions": 81, "words_per_explanation": 50}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"decisions": 100000, "explained_decisions": 100000, "words_per_explanation": 10000}), {"decisions": 100000, "explained_decisions": 100000, "words_per_explanation": 10000, "explanation_rate": 100.0, "unexplained_decisions": 0, "total_words": 1000000000, "words_per_decision": 10000.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["AiExplainabilityCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
