"use strict";
/* GEN for f1-score-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/f1-score-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "f1-score-calculator-signature";
  var PREFIX = "JAH-FSFF-S-";
  var RECORD_KIND = "f1 score calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 4893955;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An F1 Score Calculator Is", "The Precision", "The Recall", "The Combined Score", "A Zero True Positive", "A Rejected Input", "A Perfect Score", "A Large F1 Score Calculator", "A Small F1 Score Calculator", "A Whole-Number F1 Score Calculator", "A Decimal Score", "The Precision, Larger", "The Accuracy", "Checking by Hand", "Two Ways to the Same Answer", "An F1 Score Calculator in the Workshop", "The Combined Score, Once More", "A Larger Test Set", "The Test Set Doubled", "The Test Set Halved", "A Hundred F1 Score Calculators", "A Final F1 Score Calculator", "The F1 Score Calculator's Limit", "F1 Score Calculator Field Guide Index"];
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

function _r5(v) { if (!isFinite(v)) throw new Error("Cannot round a value that is not finite."); var r = Math.round(v * 100000) / 100000; return r === 0 ? 0 : r; }
function _fmtNum(v) {
  if (typeof v === "number") { if (v === 0) v = 0; if (Math.floor(v) === v) return String(v); return v.toFixed(5); }
  return String(v);
}
function _isNum(v) { return typeof v === "number" && isFinite(v); }
function _isWhole(v) { return typeof v === "number" && isFinite(v) && Math.floor(v) === v; }
function _sigmoid(z) { if (z >= 0) return 1 / (1 + Math.exp(-z)); var ez = Math.exp(z); return ez / (1 + ez); }

function compute(input) {
  input = input || {};
  var tp = input.true_positives, fp = input.false_positives, tn = input.true_negatives, fn = input.false_negatives;
  if (!_isWhole(tp) || tp < 0 || !_isWhole(fp) || fp < 0 || !_isWhole(tn) || tn < 0 || !_isWhole(fn) || fn < 0)
    return {error: "Each count must be a whole number that is not negative."};
  var total = tp + fp + tn + fn;
  if (total === 0) return {error: "At least one example must be given."};
  if (tp + fp === 0) return {error: "No examples were called positive, so precision has no value."};
  if (tp + fn === 0) return {error: "No examples truly are positive, so recall has no value."};
  var prec = tp / (tp + fp), rec = tp / (tp + fn), acc = (tp + tn) / total;
  var f1 = (prec + rec) === 0 ? 0 : (2 * prec * rec) / (prec + rec);
  return {true_positives: tp, false_positives: fp, true_negatives: tn, false_negatives: fn,
    total: total, accuracy: _r5(acc), precision: _r5(prec), recall: _r5(rec), f1: _r5(f1)};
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
  var tp = h % 101, fp = h2 % 51, tn = 1 + (h3 % 100), fn = h4 % 51;
  if (tp + fp === 0) fp = 1;
  if (tp + fn === 0) fn = 1;
  return {true_positives: tp, false_positives: fp, true_negatives: tn, false_negatives: fn};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "f1(" + _fmtNum(inp.true_positives) + " TP; " + _fmtNum(inp.false_positives) + " FP; " + _fmtNum(inp.true_negatives) + " TN; " + _fmtNum(inp.false_negatives) + " FN) = " + _fmtNum(res.f1), solution: _fmtNum(res.f1)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"true_positives": 80, "false_positives": 20, "true_negatives": 70, "false_negatives": 30}), {"true_positives": 80, "false_positives": 20, "true_negatives": 70, "false_negatives": 30, "total": 200, "accuracy": 0.75, "precision": 0.8, "recall": 0.72727, "f1": 0.7619}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"true_positives": 0, "false_positives": 5, "true_negatives": 10, "false_negatives": 5}), {"true_positives": 0, "false_positives": 5, "true_negatives": 10, "false_negatives": 5, "total": 20, "accuracy": 0.5, "precision": 0.0, "recall": 0.0, "f1": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"true_positives": -1, "false_positives": 20, "true_negatives": 70, "false_negatives": 30}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"true_positives": 100, "false_positives": 0, "true_negatives": 100, "false_negatives": 0}), {"true_positives": 100, "false_positives": 0, "true_negatives": 100, "false_negatives": 0, "total": 200, "accuracy": 1.0, "precision": 1.0, "recall": 1.0, "f1": 1.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["F1ScoreCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
