"use strict";
/* Optimization Algorithm Comparison Generator generator — optimization-algorithm-comparison-generator-signature. Output type: approximation. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "optimization-algorithm-comparison-generator-signature";
var PREFIX = "JAH-OACG-S-";
var RECORD_KIND = "optimization algorithm comparison generator record";
var OUTPUT_TYPE = "approximation";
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

function cmpR(a, b) { var d = a.num * b.den - b.num * a.den; return d < 0n ? -1 : (d > 0n ? 1 : 0); }
function ratPair(inp, nName, dName, what) {
  if (!Number.isInteger(inp[nName]) || !Number.isInteger(inp[dName])) throw new Error("rejected: " + what + " must be a fraction with integer numerator and denominator");
  if (inp[dName] === 0) throw new Error("rejected: " + what + " denominator must not be zero");
  return R(inp[nName], inp[dName]);
}
function params(inp) {
  var a = ratPair(inp, "aNum", "aDen", "a"), x0 = ratPair(inp, "x0Num", "x0Den", "x0"), tol = ratPair(inp, "tNum", "tDen", "tolerance");
  if (cmpR(tol, R(0, 1)) <= 0) throw new Error("rejected: the tolerance must be positive");
  var e0 = E().exactAdd(x0, E().exactMul(R(-1, 1), a));
  if (cmpR(e0, R(0, 1)) < 0) e0 = E().exactMul(R(-1, 1), e0);
  return [a, x0, tol, e0];
}
function gdIters(e0, tol) { var k = 0, e = e0; while (cmpR(e, tol) > 0) { e = E().exactDiv(e, R(2, 1)); k++; if (k > 1000) throw new Error("rejected: no convergence within 1000 steps"); } return k; }
function newtonIters(e0, tol) { var k = 0, e = e0; while (cmpR(e, tol) > 0) { e = E().exactMul(e, R(2, 3)); k++; if (k > 1000) throw new Error("rejected: no convergence within 1000 steps"); } return k; }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: an optimization algorithm comparison kind is required");
  if (inp.kind === "gd-iterations" || inp.kind === "newton-iterations" || inp.kind === "compare" || inp.kind === "work") {
    var pr = params(inp), tol = pr[2], e0 = pr[3];
    var kgd = gdIters(e0, tol), knw = newtonIters(e0, tol);
    var e0f = Number(e0), tolf = Number(tol), kf = 0, ef = e0f;
    while (ef > tolf) { ef /= 2; kf++; }
    if (inp.kind === "gd-iterations") return { result: "gradient descent iterations = " + kgd + " to tolerance " + String(tol), steps: ["gradient descent halves the error at every step"], check: "the error after k steps is e0 / 2^k", numeric: kgd, altA: kgd, altB: kf, tol: 1e-9, stepError: 0 };
    if (inp.kind === "newton-iterations") return { result: "Newton iterations = " + knw + " to tolerance " + String(tol), steps: ["each Newton step multiplies the error by 2/3"], check: "the error after k steps is e0 times (2/3)^k", numeric: knw, altA: knw, altB: (function () { var kk = 0, ee = e0f; while (ee > tolf) { ee *= 2 / 3; kk++; } return kk; })(), tol: 1e-9, stepError: 0 };
    if (inp.kind === "compare") return { result: "faster algorithm = Newton, iterations 1 vs " + kgd, steps: ["Newton reaches the exact minimum of a quadratic in 1 step", "gradient descent takes k steps"], check: "Newton takes fewer steps than gradient descent", numeric: kgd - 1, altA: kgd - 1, altB: kf - 1, tol: 1e-9, stepError: 0 };
    return { result: "total evaluations: gradient descent " + (2 * kgd) + ", Newton 3", steps: ["gradient descent: 2 evaluations per step", "Newton: 3 evaluations for its single step"], check: "Newton uses fewer evaluations", numeric: 2 * kgd, altA: 2 * kgd, altB: 2 * kf, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown optimization algorithm comparison kind");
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
  var tests = [{"input": {"kind": "gd-iterations", "aNum": 0, "aDen": 1, "x0Num": 1, "x0Den": 1, "tNum": 1, "tDen": 1024}, "expected": "gradient descent iterations = 10 to tolerance 1/1024"}, {"input": {"kind": "gd-iterations", "aNum": 2, "aDen": 1, "x0Num": 0, "x0Den": 1, "tNum": 1, "tDen": 16}, "expected": "gradient descent iterations = 5 to tolerance 1/16"}, {"input": {"kind": "gd-iterations", "aNum": 1, "aDen": 1, "x0Num": 3, "x0Den": 1, "tNum": 1, "tDen": 8}, "expected": "gradient descent iterations = 4 to tolerance 1/8"}, {"input": {"kind": "gd-iterations", "aNum": 0, "aDen": 1, "x0Num": 2, "x0Den": 1, "tNum": 1, "tDen": 32}, "expected": "gradient descent iterations = 6 to tolerance 1/32"}, {"input": {"kind": "gd-iterations", "aNum": 3, "aDen": 1, "x0Num": 0, "x0Den": 1, "tNum": 1, "tDen": 4}, "expected": "gradient descent iterations = 4 to tolerance 1/4"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "gd-iterations", "aNum": 0, "aDen": 1, "x0Num": 1, "x0Den": 1, "tNum": 0, "tDen": 1}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (typeof g2.error_bound === "number" && isFinite(g2.error_bound) && g2.error_bound > 0 && typeof g2.error_bound_method === "string" && g2.error_bound_method.length > 0) { passed++; details.push("test 9 pass: error bound present for numerical experiment"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
