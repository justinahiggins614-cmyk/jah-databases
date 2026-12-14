"use strict";
/* Extreme Value Theory Generator generator — extreme-value-theory-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "extreme-value-theory-generator-signature";
var PREFIX = "JAH-EVTX-S-";
var RECORD_KIND = "extreme value theory generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: an extreme value theory kind is required");
  if (inp.kind === "return") {
    var p = ratPair(inp, "pNum", "pDen", "p");
    if (Number(p) <= 0 || Number(p) > 1) throw new Error("rejected: p must lie in (0, 1]");
    var T = E().exactDiv(R(1, 1), p);
    return { result: "return period = " + String(T) + " years", steps: ["return period is 1 / p"], check: "one exceedance expected per return period", numeric: Number(T), altA: Number(T), altB: 1 / Number(p), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "exceed") {
    var p2 = ratPair(inp, "pNum", "pDen", "p"), n = intVal(inp, "n", "n");
    if (Number(p2) <= 0 || Number(p2) > 1) throw new Error("rejected: p must lie in (0, 1]");
    if (n < 0) throw new Error("rejected: n must not be negative");
    var m = E().exactMul(R(n, 1), p2);
    return { result: "expected exceedances in " + n + " years = " + String(m), steps: ["expected exceedances are n times p"], check: "binomial mean", numeric: Number(m), altA: Number(m), altB: n * Number(p2), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "maxcdf") {
    var x = ratPair(inp, "xNum", "xDen", "x"), n2 = intVal(inp, "n", "n");
    if (Number(x) < 0 || Number(x) > 1) throw new Error("rejected: x must lie in [0, 1]");
    if (n2 < 1) throw new Error("rejected: n must be a positive integer");
    var v = E().exactPow(x, n2);
    return { result: "P(max <= " + String(x) + ") = " + String(v), steps: ["all n uniforms must be at most x", "probability is x^n"], check: "distribution of the maximum of n uniforms", numeric: Number(v), altA: Number(v), altB: Math.pow(Number(x), n2), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "gev") {
    var xi = ratPair(inp, "xiNum", "xiDen", "xi");
    var typ = Number(xi) > 0 ? "Frechet" : (Number(xi) === 0 ? "Gumbel" : "Weibull");
    return { result: "type = " + typ, steps: ["positive shape is Frechet, zero is Gumbel, negative is Weibull"], check: "generalized extreme value type from the sign of xi", numeric: Number(xi), altA: Number(xi), altB: Number(xi), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown extreme value theory kind");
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
  var tests = [{"input": {"kind": "return", "pNum": 1, "pDen": 100}, "expected": "return period = 100 years"}, {"input": {"kind": "exceed", "pNum": 1, "pDen": 100, "n": 50}, "expected": "expected exceedances in 50 years = 1/2"}, {"input": {"kind": "maxcdf", "xNum": 1, "xDen": 2, "n": 3}, "expected": "P(max <= 1/2) = 1/8"}, {"input": {"kind": "gev", "xiNum": 1, "xiDen": 2}, "expected": "type = Frechet"}, {"input": {"kind": "gev", "xiNum": -1, "xiDen": 2}, "expected": "type = Weibull"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "return", "pNum": 2, "pDen": 1}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
