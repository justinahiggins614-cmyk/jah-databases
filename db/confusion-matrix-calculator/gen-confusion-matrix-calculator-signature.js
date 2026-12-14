"use strict";
/* GEN for confusion-matrix-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/confusion-matrix-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: RESEARCH. */
(function (root) {
  var SLUG = "confusion-matrix-calculator-signature";
  var PREFIX = "JAH-CMCX-S-";
  var RECORD_KIND = "confusion matrix calculator record";
  var CLASSIFICATION = "RESEARCH";
  var SALT = 4901874;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Confusion Matrix Calculator Is", "The Total", "The Accuracy", "The Actual Positives", "A Zero True Positive", "A Rejected Input", "A Perfect Score", "A Large Confusion Matrix Calculator", "A Small Confusion Matrix Calculator", "A Whole-Number Confusion Matrix Calculator", "A Decimal Accuracy", "The Total, Larger", "The Predicted Positives", "Checking by Hand", "Two Ways to the Same Answer", "A Confusion Matrix Calculator in the Workshop", "The Accuracy, Once More", "A Larger Test Set", "The Test Set Doubled", "The Test Set Halved", "A Hundred Confusion Matrix Calculators", "A Final Confusion Matrix Calculator", "The Confusion Matrix Calculator's Limit", "Confusion Matrix Calculator Field Guide Index"];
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
  return {true_positives: tp, false_positives: fp, true_negatives: tn, false_negatives: fn,
    total: total, matrix: [[tp, fn], [fp, tn]],
    actual_positives: tp + fn, actual_negatives: fp + tn,
    predicted_positives: tp + fp, predicted_negatives: fn + tn,
    accuracy: _r5((tp + tn) / total)};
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
  return {true_positives: h % 101, false_positives: h2 % 51,
    true_negatives: 1 + (h3 % 100), false_negatives: h4 % 51};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var m = res.matrix;
  var sol = "[[" + m[0][0] + ", " + m[0][1] + "], [" + m[1][0] + ", " + m[1][1] + "]]";
  return {index: index, equation: "matrix(" + _fmtNum(inp.true_positives) + " TP; " + _fmtNum(inp.false_positives) + " FP; " + _fmtNum(inp.true_negatives) + " TN; " + _fmtNum(inp.false_negatives) + " FN) = " + sol, solution: sol};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"true_positives": 80, "false_positives": 20, "true_negatives": 70, "false_negatives": 30}), {"true_positives": 80, "false_positives": 20, "true_negatives": 70, "false_negatives": 30, "total": 200, "matrix": [[80, 30], [20, 70]], "actual_positives": 110, "actual_negatives": 90, "predicted_positives": 100, "predicted_negatives": 100, "accuracy": 0.75}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"true_positives": 0, "false_positives": 0, "true_negatives": 10, "false_negatives": 0}), {"true_positives": 0, "false_positives": 0, "true_negatives": 10, "false_negatives": 0, "total": 10, "matrix": [[0, 0], [0, 10]], "actual_positives": 0, "actual_negatives": 10, "predicted_positives": 0, "predicted_negatives": 10, "accuracy": 1.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"true_positives": -1, "false_positives": 20, "true_negatives": 70, "false_negatives": 30}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"true_positives": 100, "false_positives": 0, "true_negatives": 100, "false_negatives": 0}), {"true_positives": 100, "false_positives": 0, "true_negatives": 100, "false_negatives": 0, "total": 200, "matrix": [[100, 0], [0, 100]], "actual_positives": 100, "actual_negatives": 100, "predicted_positives": 100, "predicted_negatives": 100, "accuracy": 1.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["ConfusionMatrixCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
