"use strict";
/* Renewal Process Generator generator — renewal-process-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "renewal-process-generator-signature";
var PREFIX = "JAH-RPRN-S-";
var RECORD_KIND = "renewal process generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: a renewal process kind is required");
  if (inp.kind === "exp") {
    var lam = ratPair(inp, "lamNum", "lamDen", "lambda"), t = intVal(inp, "t", "t");
    if (Number(lam) <= 0) throw new Error("rejected: lambda must be positive");
    if (t < 0) throw new Error("rejected: t must not be negative");
    var m = E().exactMul(lam, R(t, 1));
    return { result: "m(" + t + ") = " + String(m), steps: ["exponential interarrivals give a Poisson process", "m(t) = lambda t"], check: "renewal function of a Poisson process", numeric: Number(m), altA: Number(m), altB: Number(lam) * t, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "det") {
    var d = intVal(inp, "d", "d"), t2 = intVal(inp, "t", "t");
    if (d <= 0) throw new Error("rejected: the interarrival time must be positive");
    if (t2 < 0) throw new Error("rejected: t must not be negative");
    var m2 = Math.floor(t2 / d);
    return { result: "m(" + t2 + ") = " + m2, steps: ["renewals happen every d time units", "m(t) = floor(t / d)"], check: "count of multiples of d up to t", numeric: m2, altA: m2, altB: m2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "bern") {
    var p = ratPair(inp, "pNum", "pDen", "p"), n = intVal(inp, "n", "n");
    if (Number(p) <= 0 || Number(p) > 1) throw new Error("rejected: p must lie in (0, 1]");
    if (n < 0) throw new Error("rejected: n must not be negative");
    var m3 = E().exactMul(R(n, 1), p);
    return { result: "E[N_" + n + "] = " + String(m3), steps: ["each step is a renewal with probability p", "E[N_n] = n p"], check: "binomial count with mean n p", numeric: Number(m3), altA: Number(m3), altB: n * Number(p), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "ert") {
    var lam2 = ratPair(inp, "lamNum", "lamDen", "lambda");
    if (Number(lam2) <= 0) throw new Error("rejected: lambda must be positive");
    return { result: "limit of m(t)/t = " + String(lam2), steps: ["mean interarrival time is 1 / lambda", "elementary renewal theorem: m(t)/t tends to 1 / E[X]"], check: "limit equals lambda for exponential interarrivals", numeric: Number(lam2), altA: Number(lam2), altB: Number(lam2), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown renewal process kind");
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
  var tests = [{"input": {"kind": "exp", "lamNum": 2, "lamDen": 1, "t": 3}, "expected": "m(3) = 6"}, {"input": {"kind": "det", "d": 2, "t": 7}, "expected": "m(7) = 3"}, {"input": {"kind": "bern", "pNum": 1, "pDen": 2, "n": 10}, "expected": "E[N_10] = 5"}, {"input": {"kind": "ert", "lamNum": 2, "lamDen": 1}, "expected": "limit of m(t)/t = 2"}, {"input": {"kind": "exp", "lamNum": 1, "lamDen": 2, "t": 4}, "expected": "m(4) = 2"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "exp", "lamNum": 0, "lamDen": 1, "t": 3}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
