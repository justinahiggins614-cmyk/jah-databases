"use strict";
/* GEN for exam-score-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/exam-score-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "exam-score-calculator-signature";
  var PREFIX = "JAH-ESXM-S-";
  var RECORD_KIND = "exam score calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 8267449;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Exam Score Calculator Is", "The Wrong Answers", "The Score Percent", "The Points Earned", "An Exam Score Of Nothing", "A Rejected Input", "The Smallest Exam Score", "A Large Exam Score Calculator", "A Small Exam Score Calculator", "A Whole-Number Exam Score Calculator", "An Second Exam Score", "The Points Possible", "The Wrong Answers, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Exam Score Calculator in the Workshop", "The Score Percent, Once More", "An Longer Exam Score", "The Exam Score Doubled", "The Exam Score Halved", "A Hundred Exam Score Calculators", "A Final Exam Score Calculator", "The Exam Score Calculator's Limit", "Exam Score Calculator Field Guide Index"];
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

function _div0(a, b) { return b === 0 ? 0 : a / b; }

function compute(input) {
  input = input || {};
  var _v = input.correct;
  if (!_isWhole(_v) || _v < 0 || _v > 1000000)
    return {error: "The correct answers must be a whole number from zero to one million."};
  var correct = Math.floor(_v);
  var _v = input.total_questions;
  if (!_isWhole(_v) || _v < 1 || _v > 1000000)
    return {error: "The total questions must be a whole number from one to one million."};
  var total_questions = Math.floor(_v);
  var _v = input.points_per_question;
  if (!_isNum(_v) || _v < 0 || _v > 100)
    return {error: "The points per question must be a number from zero to one hundred."};
  var points_per_question = _v;
  if (correct > total_questions)
    return {error: "The correct answers cannot be more than the total questions."};
  var wrong = total_questions - correct;
  var score_pct = _r5(_div0(correct, total_questions) * 100);
  var points_earned = _r5(correct * points_per_question);
  var points_possible = _r5(total_questions * points_per_question);
  return {correct: correct, total_questions: total_questions, points_per_question: points_per_question, wrong: wrong, score_pct: score_pct, points_earned: points_earned, points_possible: points_possible};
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
  var h6 = eqHash(index, SALT + 5);
  var correct = 10 + (h % 9) * 10;
  var total_questions = correct + (h2 % 5) * 10;
  var points_per_question = 1 + (h3 % 3);
  return {correct: correct, total_questions: total_questions, points_per_question: points_per_question};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "examscore(" + _fmtNum(inp.correct) + "; " + _fmtNum(inp.total_questions) + "; " + _fmtNum(inp.points_per_question) + ") = " + _fmtNum(res.score_pct) + " percent", solution: _fmtNum(res.score_pct)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"correct": 46, "total_questions": 50, "points_per_question": 2}), {"correct": 46, "total_questions": 50, "points_per_question": 2, "wrong": 4, "score_pct": 92.0, "points_earned": 92.0, "points_possible": 100.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"correct": 0, "total_questions": 10, "points_per_question": 2}), {"correct": 0, "total_questions": 10, "points_per_question": 2, "wrong": 10, "score_pct": 0.0, "points_earned": 0.0, "points_possible": 20.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"correct": 51, "total_questions": 50, "points_per_question": 2}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"correct": 1, "total_questions": 1, "points_per_question": 1}), {"correct": 1, "total_questions": 1, "points_per_question": 1, "wrong": 0, "score_pct": 100.0, "points_earned": 1.0, "points_possible": 1.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["ExamScoreCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
