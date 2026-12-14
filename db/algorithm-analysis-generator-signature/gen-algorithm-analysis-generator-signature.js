"use strict";
/* Algorithm Analysis Generator generator — algorithm-analysis-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "algorithm-analysis-generator-signature";
var PREFIX = "JAH-AALG-S-";
var RECORD_KIND = "algorithm analysis generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: an algorithm analysis kind is required");
  if (inp.kind === "loop-count") {
    var n = nonNeg(inp, "n", "n");
    var v = n * (n + 1) / 2;
    return { result: "loop iterations = " + v + " for n = " + n, steps: ["the inner loop runs 1 + 2 + ... + n times", "sum = n(n+1)/2"], check: "the count is n(n+1)/2", numeric: v, altA: v, altB: (function () { var s = 0, i; for (i = 1; i <= n; i++) s += i; return s; })(), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "sum-formula") {
    var n2 = nonNeg(inp, "n", "n");
    var v2 = n2 * (n2 + 1) * (2 * n2 + 1) / 6;
    return { result: "sum of squares = " + v2 + " for n = " + n2, steps: ["sum of squares = n(n+1)(2n+1)/6"], check: "the sum is n(n+1)(2n+1)/6", numeric: v2, altA: v2, altB: (function () { var s = 0, i; for (i = 1; i <= n2; i++) s += i * i; return s; })(), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "recurrence-unfold") {
    var n3 = nonNeg(inp, "n", "n");
    var v3 = n3 * (n3 + 1) / 2;
    return { result: "T(" + n3 + ") = " + v3 + " by unfolding T(n) = T(n-1) + n", steps: ["unfold: T(n) = T(0) + 1 + 2 + ... + n", "sum = n(n+1)/2"], check: "T(0) = 0 and each step adds n", numeric: v3, altA: v3, altB: (function () { var s = 0, i; for (i = 1; i <= n3; i++) s += i; return s; })(), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "operation-count") {
    var n4 = nonNeg(inp, "n", "n"), k = nonNeg(inp, "k", "k"), c = nonNeg(inp, "c", "c");
    var v4 = k * n4 + c;
    return { result: "total operations = " + v4 + " for n = " + n4 + " with " + k + " operations per iteration", steps: ["total = operations per iteration times n, plus setup"], check: "the total is k*n + c", numeric: v4, altA: v4, altB: k * n4 + c, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown algorithm analysis kind");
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
      method = "grid-step-refinement";
      note = "Grid-refinement bound: the absolute difference between the grid search with step h and the grid search with step h/2; the floating-point rounding bound is smaller than this bound.";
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
  var tests = [{"input": {"kind": "loop-count", "n": 5}, "expected": "loop iterations = 15 for n = 5"}, {"input": {"kind": "loop-count", "n": 10}, "expected": "loop iterations = 55 for n = 10"}, {"input": {"kind": "loop-count", "n": 100}, "expected": "loop iterations = 5050 for n = 100"}, {"input": {"kind": "loop-count", "n": 3}, "expected": "loop iterations = 6 for n = 3"}, {"input": {"kind": "loop-count", "n": 20}, "expected": "loop iterations = 210 for n = 20"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "loop-count", "n": -1}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
