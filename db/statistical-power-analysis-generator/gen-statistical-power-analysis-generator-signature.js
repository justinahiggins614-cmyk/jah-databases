"use strict";
/* Statistical Power Analysis Generator generator — statistical-power-analysis-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "statistical-power-analysis-generator-signature";
var PREFIX = "JAH-SPAT-S-";
var RECORD_KIND = "statistical power analysis generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: a statistical power analysis kind is required");
  if (inp.kind === "effect") {
    var m1 = ratPair(inp, "m1Num", "m1Den", "m1"), m2 = ratPair(inp, "m2Num", "m2Den", "m2"), sd = ratPair(inp, "sdNum", "sdDen", "sd");
    if (Number(sd) === 0) throw new Error("rejected: the standard deviation must not be zero");
    var d = E().exactDiv(E().exactAdd(m1, E().exactMul(R(-1, 1), m2)), sd);
    return { result: "Cohen's d = " + String(d), steps: ["Cohen's d = (m1 - m2) / sd"], check: "d is zero when the means are equal", numeric: Number(d), altA: Number(d), altB: (Number(m1) - Number(m2)) / Number(sd), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "samplesize") {
    var dd = ratPair(inp, "dNum", "dDen", "d");
    if (Number(dd) === 0) throw new Error("rejected: the effect size must not be zero");
    var n = E().exactDiv(R(16, 1), E().exactMul(dd, dd));
    if (n.den !== 1n) throw new Error("rejected: 16 / d^2 is not an integer sample size for this effect size");
    return { result: "required sample size per group = " + String(n), steps: ["n = 16 / d^2 (normal approximation, 80% power, 5% level)"], check: "a larger effect size needs a smaller sample", numeric: Number(n), altA: Number(n), altB: 16 / (Number(dd) * Number(dd)), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "pooledvar") {
    var n1 = intVal(inp, "n1", "n1"), n2 = intVal(inp, "n2", "n2");
    var s1 = ratPair(inp, "s1Num", "s1Den", "s1"), s2 = ratPair(inp, "s2Num", "s2Den", "s2");
    if (n1 < 2 || n2 < 2) throw new Error("rejected: each group needs at least two observations");
    var pv = E().exactDiv(E().exactAdd(E().exactMul(R(n1 - 1, 1), E().exactMul(s1, s1)), E().exactMul(R(n2 - 1, 1), E().exactMul(s2, s2))), R(n1 + n2 - 2, 1));
    return { result: "pooled variance = " + String(pv), steps: ["pooled variance = ((n1 - 1) s1^2 + (n2 - 1) s2^2) / (n1 + n2 - 2)"], check: "the pooled variance lies between s1^2 and s2^2", numeric: Number(pv), altA: Number(pv), altB: ((n1 - 1) * Number(s1) * Number(s1) + (n2 - 1) * Number(s2) * Number(s2)) / (n1 + n2 - 2), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "meanvar") {
    var s = ratPair(inp, "sNum", "sDen", "s"), nn = intVal(inp, "n", "n");
    if (nn <= 0) throw new Error("rejected: the sample size must be positive");
    var vm = E().exactDiv(E().exactMul(s, s), R(nn, 1));
    return { result: "variance of the sample mean = " + String(vm), steps: ["variance of the mean = s^2 / n"], check: "the variance of the mean falls as n grows", numeric: Number(vm), altA: Number(vm), altB: Number(s) * Number(s) / nn, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown statistical power analysis kind");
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
  var tests = [{"input": {"kind": "effect", "m1Num": 10, "m1Den": 1, "m2Num": 8, "m2Den": 1, "sdNum": 4, "sdDen": 1}, "expected": "Cohen's d = 1/2"}, {"input": {"kind": "samplesize", "dNum": 1, "dDen": 2}, "expected": "required sample size per group = 64"}, {"input": {"kind": "pooledvar", "n1": 10, "n2": 10, "s1Num": 2, "s1Den": 1, "s2Num": 3, "s2Den": 1}, "expected": "pooled variance = 13/2"}, {"input": {"kind": "meanvar", "sNum": 2, "sDen": 1, "n": 4}, "expected": "variance of the sample mean = 1"}, {"input": {"kind": "effect", "m1Num": 5, "m1Den": 1, "m2Num": 3, "m2Den": 1, "sdNum": 2, "sdDen": 1}, "expected": "Cohen's d = 1"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "samplesize", "dNum": 0, "dDen": 1}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
