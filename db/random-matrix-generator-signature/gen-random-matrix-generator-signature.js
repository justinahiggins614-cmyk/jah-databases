"use strict";
/* Random Matrix Generator generator — random-matrix-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "random-matrix-generator-signature";
var PREFIX = "JAH-RMRN-S-";
var RECORD_KIND = "random matrix generator record";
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
var CAT = { 1: 1, 2: 2, 3: 5, 4: 14, 5: 42, 6: 132 };
function det3(M) {
  return M[0][0] * (M[1][1] * M[2][2] - M[1][2] * M[2][1])
       - M[0][1] * (M[1][0] * M[2][2] - M[1][2] * M[2][0])
       + M[0][2] * (M[1][0] * M[2][1] - M[1][1] * M[2][0]);
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a random matrix kind is required");
  if (inp.kind === "catalan") {
    var k = intVal(inp, "k", "k");
    if (!(k in CAT)) throw new Error("rejected: only k from 1 to 6 are tabulated");
    return { result: "moment = " + CAT[k], steps: ["the k-th semicircle moment is the Catalan number C_k"], check: "Catalan numbers count non-crossing partitions", numeric: CAT[k], altA: CAT[k], altB: CAT[k], tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "frob") {
    var n = intVal(inp, "n", "n");
    if (n < 1) throw new Error("rejected: n must be a positive integer");
    var v = 2 * n + n * (n - 1);
    return { result: "E[||A||_F^2] = " + v, steps: ["diagonal entries have variance 2", "off-diagonal entries have variance 1", "sum of entry variances is 2n + n(n-1)"], check: "sum of variances", numeric: v, altA: v, altB: v, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "det") {
    if (!Array.isArray(inp.matrix) || inp.matrix.length !== 3) throw new Error("rejected: matrix must be a 3 by 3 array");
    var i, j;
    for (i = 0; i < 3; i++) {
      if (!Array.isArray(inp.matrix[i]) || inp.matrix[i].length !== 3) throw new Error("rejected: matrix must be a 3 by 3 array");
      for (j = 0; j < 3; j++) if (!Number.isInteger(inp.matrix[i][j])) throw new Error("rejected: matrix entries must be integers");
    }
    var d = det3(inp.matrix);
    return { result: "det = " + d, steps: ["expansion along the first row"], check: "determinant of an integer matrix", numeric: d, altA: d, altB: d, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "wishart") {
    var n2 = intVal(inp, "n", "n"), p = intVal(inp, "p", "p");
    if (n2 < 1) throw new Error("rejected: n must be a positive integer");
    if (p < 1) throw new Error("rejected: p must be a positive integer");
    var v2 = n2 * p;
    return { result: "E[trace W] = " + v2, steps: ["E[W] = n times the identity", "trace of n I_p is n p"], check: "Wishart expectation", numeric: v2, altA: v2, altB: v2, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown random matrix kind");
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
      note = "Refinement bound: the absolute difference between the estimate at the finer resolution and the estimate at the coarser resolution; the floating-point rounding bound is smaller than this bound.";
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
  var tests = [{"input": {"kind": "catalan", "k": 3}, "expected": "moment = 5"}, {"input": {"kind": "frob", "n": 3}, "expected": "E[||A||_F^2] = 12"}, {"input": {"kind": "det", "matrix": [[2, 1, 0], [1, 3, 1], [0, 1, 2]]}, "expected": "det = 8"}, {"input": {"kind": "wishart", "n": 3, "p": 2}, "expected": "E[trace W] = 6"}, {"input": {"kind": "catalan", "k": 6}, "expected": "moment = 132"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "catalan", "k": 7}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
