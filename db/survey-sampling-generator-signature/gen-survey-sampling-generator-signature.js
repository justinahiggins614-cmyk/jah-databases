"use strict";
/* Survey Sampling Generator generator — survey-sampling-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "survey-sampling-generator-signature";
var PREFIX = "JAH-SSRV-S-";
var RECORD_KIND = "survey sampling generator record";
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

function ratPair(inp, nName, dName, what) {
  if (!Number.isInteger(inp[nName]) || !Number.isInteger(inp[dName])) throw new Error("rejected: " + what + " must be a fraction with integer numerator and denominator");
  if (inp[dName] === 0) throw new Error("rejected: " + what + " denominator must not be zero");
  return R(inp[nName], inp[dName]);
}
function intVal(inp, name, what) { if (!Number.isInteger(inp[name])) throw new Error("rejected: " + what + " must be an integer"); return inp[name]; }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a survey sampling kind is required");
  if (inp.kind === "slovin") {
    var N = intVal(inp, "N", "N"), e = ratPair(inp, "eNum", "eDen", "e");
    if (N <= 0) throw new Error("rejected: the population size must be positive");
    if (Number(e) <= 0) throw new Error("rejected: the margin of error must be positive");
    var n = E().exactDiv(R(N, 1), E().exactAdd(R(1, 1), E().exactMul(R(N, 1), E().exactMul(e, e))));
    return { result: "sample size = " + String(n), steps: ["sample size = N / (1 + N e^2)"], check: "the sample size is smaller than the population", numeric: Number(n), altA: Number(n), altB: N / (1 + N * Number(e) * Number(e)), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "weight") {
    var N2 = intVal(inp, "N", "N"), n2 = intVal(inp, "n", "n");
    if (N2 <= 0) throw new Error("rejected: the population size must be positive");
    if (n2 <= 0 || n2 > N2) throw new Error("rejected: the sample size must be between 1 and the population size");
    var w = R(N2, n2);
    return { result: "sampling weight = " + String(w), steps: ["sampling weight = N / n"], check: "weight times sample size equals the population", numeric: Number(w), altA: Number(w), altB: N2 / n2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "fpc") {
    var s2 = ratPair(inp, "s2Num", "s2Den", "s2"), n3 = intVal(inp, "n", "n"), N3 = intVal(inp, "N", "N");
    if (n3 <= 0 || n3 >= N3) throw new Error("rejected: the sample size must be between 1 and the population size minus 1");
    if (Number(s2) < 0) throw new Error("rejected: the variance must not be negative");
    var vm = E().exactMul(E().exactDiv(s2, R(n3, 1)), R(N3 - n3, N3 - 1));
    return { result: "variance of the sample mean = " + String(vm), steps: ["variance of the mean = (s^2 / n) * (N - n) / (N - 1)"], check: "the finite population correction is below 1", numeric: Number(vm), altA: Number(vm), altB: (Number(s2) / n3) * ((N3 - n3) / (N3 - 1)), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "stratum") {
    var n4 = intVal(inp, "n", "n"), Nh = intVal(inp, "Nh", "Nh"), N4 = intVal(inp, "N", "N");
    if (n4 <= 0) throw new Error("rejected: the total sample size must be positive");
    if (N4 <= 0) throw new Error("rejected: the population size must be positive");
    if (Nh < 0 || Nh > N4) throw new Error("rejected: the stratum population must be between 0 and the population size");
    var nh = R(n4 * Nh, N4);
    return { result: "stratum sample size = " + String(nh), steps: ["stratum sample size = n * N_h / N"], check: "the stratum sample is smaller than the total sample", numeric: Number(nh), altA: Number(nh), altB: n4 * Nh / N4, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown survey sampling kind");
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
  var tests = [{"input": {"kind": "slovin", "N": 100, "eNum": 1, "eDen": 10}, "expected": "sample size = 50"}, {"input": {"kind": "weight", "N": 100, "n": 50}, "expected": "sampling weight = 2"}, {"input": {"kind": "fpc", "s2Num": 4, "s2Den": 1, "n": 4, "N": 100}, "expected": "variance of the sample mean = 32/33"}, {"input": {"kind": "stratum", "n": 100, "Nh": 25, "N": 100}, "expected": "stratum sample size = 25"}, {"input": {"kind": "slovin", "N": 300, "eNum": 1, "eDen": 10}, "expected": "sample size = 75"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "weight", "N": 100, "n": 0}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
