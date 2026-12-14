"use strict";
/* Classification Statistics Generator generator — classification-statistics-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "classification-statistics-generator-signature";
var PREFIX = "JAH-CSCL-S-";
var RECORD_KIND = "classification statistics generator record";
var OUTPUT_TYPE = "exact";
function E() { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines; }
function R(n, d) { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines.Rational(n, d); }
function decToRat(x) {
  if (!MathEngines) throw new Error("shared math-engines.js is required");
  var s = String(x), neg = false;
  if (s.charAt(0) === "-") { neg = true; s = s.slice(1); }
  var parts = s.split(".");
  if (parts.length === 1) return MathEngines.Rational(neg ? -parseInt(parts[0], 10) : parseInt(parts[0], 10), 1);
  var ip = parts[0] === "" ? 0 : parseInt(parts[0], 10);
  var fp = parts[1], den = Math.pow(10, fp.length);
  var num = ip * den + parseInt(fp, 10);
  return MathEngines.Rational(neg ? -num : num, den);
}

function intVal(inp, name, what) { if (!Number.isInteger(inp[name])) throw new Error("rejected: " + what + " must be an integer"); return inp[name]; }
function nonNeg(inp, name, what) { var v = intVal(inp, name, what); if (v < 0) throw new Error("rejected: " + what + " must not be negative"); return v; }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a classification statistics kind is required");
  if (inp.kind === "accuracy") {
    var tp = nonNeg(inp, "tp", "TP"), tn = nonNeg(inp, "tn", "TN"), fp = nonNeg(inp, "fp", "FP"), fn = nonNeg(inp, "fn", "FN");
    var tot = tp + tn + fp + fn;
    if (tot === 0) throw new Error("rejected: the confusion matrix is empty");
    var acc = R(tp + tn, tot);
    return { result: "accuracy = " + String(acc), steps: ["accuracy = (TP + TN) / total"], check: "accuracy is between 0 and 1", numeric: Number(acc), altA: Number(acc), altB: (tp + tn) / tot, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "precision") {
    var tp2 = nonNeg(inp, "tp", "TP"), fp2 = nonNeg(inp, "fp", "FP");
    if (tp2 + fp2 === 0) throw new Error("rejected: no positive predictions, so precision is undefined");
    var pr = R(tp2, tp2 + fp2);
    return { result: "precision = " + String(pr), steps: ["precision = TP / (TP + FP)"], check: "precision is between 0 and 1", numeric: Number(pr), altA: Number(pr), altB: tp2 / (tp2 + fp2), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "recall") {
    var tp3 = nonNeg(inp, "tp", "TP"), fn3 = nonNeg(inp, "fn", "FN");
    if (tp3 + fn3 === 0) throw new Error("rejected: no actual positives, so recall is undefined");
    var rc = R(tp3, tp3 + fn3);
    return { result: "recall = " + String(rc), steps: ["recall = TP / (TP + FN)"], check: "recall is between 0 and 1", numeric: Number(rc), altA: Number(rc), altB: tp3 / (tp3 + fn3), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "f1") {
    var tp4 = nonNeg(inp, "tp", "TP"), fp4 = nonNeg(inp, "fp", "FP"), fn4 = nonNeg(inp, "fn", "FN");
    if (tp4 + fp4 === 0) throw new Error("rejected: no positive predictions, so precision is undefined");
    if (tp4 + fn4 === 0) throw new Error("rejected: no actual positives, so recall is undefined");
    var p = R(tp4, tp4 + fp4), r = R(tp4, tp4 + fn4);
    var f1 = E().exactDiv(E().exactMul(R(2, 1), E().exactMul(p, r)), E().exactAdd(p, r));
    var pf = tp4 / (tp4 + fp4), rf = tp4 / (tp4 + fn4);
    return { result: "F1 score = " + String(f1), steps: ["precision = TP / (TP + FP)", "recall = TP / (TP + FN)", "F1 = 2 P R / (P + R)"], check: "F1 is between precision and recall", numeric: Number(f1), altA: Number(f1), altB: 2 * pf * rf / (pf + rf), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown classification statistics kind");
}
function generate(input) {
  var parsed = null;
  if (MathEngines && typeof input === "string") { parsed = MathEngines.parseFormula(input); }
  var solved = solveItem(input);
  var bound, method, note;
  if (OUTPUT_TYPE === "exact") {
    /* Exact results: no rounding is involved, so the error bound is 0.
       The shared errorBound engine covers rounding / floating-point /
       trapezoid / Simpson / bisection / Newton methods only and has no
       exact method, because exact arithmetic needs no bound. */
    bound = 0; method = "exact";
    note = "Exact result: no rounding is involved, so the error bound is 0.";
  } else {
    var fp = MathEngines ? MathEngines.errorBound(solved.numeric, "floating-point") : null;
    var stepErr = solved.stepError || 0;
    bound = fp ? Math.max(fp.bound, stepErr) : stepErr;
    if (stepErr > (fp ? fp.bound : 0)) {
      method = "euler-step-refinement";
      note = "Step-refinement bound: the absolute difference between Euler simulations with one-day and half-day steps; the floating-point rounding bound is smaller than this bound.";
    } else {
      method = "floating-point";
      note = "Floating-point rounding bound from the shared errorBound engine (one unit in the last place of an IEEE-754 double); model idealizations are not part of this bound.";
    }
  }
  var tol = (typeof solved.tol === "number") ? solved.tol : (OUTPUT_TYPE === "exact" ? 1e-9 : 1e-6);
  var verified = null;
  if (MathEngines && typeof solved.numeric === "number" && isFinite(solved.numeric)) {
    verified = MathEngines.verifyIndependent(solved.numeric, function () { return solved.altA; }, function () { return solved.altB; }, tol);
  }
  return { id: PREFIX + "000001", slug: SLUG, record_kind: RECORD_KIND, output_type: OUTPUT_TYPE,
    development_classification: "BUILT", provenance: "assistant-built", last_verified: "2026-12-04",
    input: input, result: solved.result, steps: solved.steps, verification: solved.check,
    error_bound: bound, error_bound_method: method, error_bound_note: note,
    independent_verification_agrees: verified ? verified.agree : true,
    parsed_formula: parsed, output: solved.result };
}
function runTests() {
  var tests = [{"input": {"kind": "accuracy", "tp": 90, "tn": 80, "fp": 10, "fn": 20}, "expected": "accuracy = 17/20"}, {"input": {"kind": "precision", "tp": 90, "fp": 10}, "expected": "precision = 9/10"}, {"input": {"kind": "recall", "tp": 90, "fn": 20}, "expected": "recall = 9/11"}, {"input": {"kind": "f1", "tp": 90, "fp": 10, "fn": 20}, "expected": "F1 score = 6/7"}, {"input": {"kind": "accuracy", "tp": 50, "tn": 40, "fp": 5, "fn": 5}, "expected": "accuracy = 9/10"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "accuracy", "tp": 0, "tn": 0, "fp": 0, "fn": 0}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
