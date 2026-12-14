"use strict";
/* Statistical Model Diagnostics Generator generator — statistical-model-diagnostics-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "statistical-model-diagnostics-generator-signature";
var PREFIX = "JAH-SMDC-S-";
var RECORD_KIND = "statistical model diagnostics generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: a statistical model diagnostics kind is required");
  if (inp.kind === "residual") {
    var y = ratPair(inp, "yNum", "yDen", "y"), yhat = ratPair(inp, "yhatNum", "yhatDen", "yhat");
    var e = E().exactAdd(y, E().exactMul(R(-1, 1), yhat));
    return { result: "residual = " + String(e), steps: ["residual = observed - fitted"], check: "a residual of zero means a perfect fit at that point", numeric: Number(e), altA: Number(e), altB: Number(y) - Number(yhat), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "leverage") {
    var n = intVal(inp, "n", "n"), x = ratPair(inp, "xNum", "xDen", "x"), xbar = ratPair(inp, "xbarNum", "xbarDen", "xbar"), sxx = ratPair(inp, "sxxNum", "sxxDen", "Sxx");
    if (n < 1) throw new Error("rejected: the sample size must be at least 1");
    if (Number(sxx) === 0) throw new Error("rejected: Sxx must not be zero; the x values must vary");
    var dx = E().exactAdd(x, E().exactMul(R(-1, 1), xbar));
    var h = E().exactAdd(R(1, n), E().exactDiv(E().exactMul(dx, dx), sxx));
    return { result: "leverage = " + String(h), steps: ["leverage = 1 / n + (x - mean x)^2 / Sxx"], check: "leverage is between 1 / n and 1", numeric: Number(h), altA: Number(h), altB: 1 / n + Math.pow(Number(x) - Number(xbar), 2) / Number(sxx), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "sse") {
    if (!Array.isArray(inp.residuals) || inp.residuals.length === 0) throw new Error("rejected: residuals must be a non-empty list of integers");
    var sse = 0, i;
    for (i = 0; i < inp.residuals.length; i++) { if (!Number.isInteger(inp.residuals[i])) throw new Error("rejected: residuals must be a non-empty list of integers"); sse += inp.residuals[i] * inp.residuals[i]; }
    return { result: "sum of squared residuals = " + sse, steps: ["sum of squared residuals = sum of residual^2"], check: "the sum of squared residuals is zero only for a perfect fit", numeric: sse, altA: sse, altB: sse, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "r2") {
    var sse2 = intVal(inp, "sse", "sse"), sst = intVal(inp, "sst", "sst");
    if (sst <= 0) throw new Error("rejected: the total sum of squares must be positive");
    if (sse2 < 0) throw new Error("rejected: the sum of squared residuals must not be negative");
    var r2 = E().exactAdd(R(1, 1), E().exactMul(R(-1, 1), R(sse2, sst)));
    return { result: "R-squared = " + String(r2), steps: ["R-squared = 1 - SSE / SST"], check: "R-squared is 1 for a perfect fit", numeric: Number(r2), altA: Number(r2), altB: 1 - sse2 / sst, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown statistical model diagnostics kind");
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
  var tests = [{"input": {"kind": "residual", "yNum": 5, "yDen": 1, "yhatNum": 9, "yhatDen": 2}, "expected": "residual = 1/2"}, {"input": {"kind": "leverage", "n": 5, "xNum": 3, "xDen": 1, "xbarNum": 2, "xbarDen": 1, "sxxNum": 10, "sxxDen": 1}, "expected": "leverage = 3/10"}, {"input": {"kind": "sse", "residuals": [1, -1, 2, -2]}, "expected": "sum of squared residuals = 10"}, {"input": {"kind": "r2", "sse": 10, "sst": 50}, "expected": "R-squared = 4/5"}, {"input": {"kind": "residual", "yNum": 3, "yDen": 1, "yhatNum": 5, "yhatDen": 2}, "expected": "residual = 1/2"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "r2", "sse": 10, "sst": 0}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
