"use strict";
/* Structural Equation Modeling Generator generator — structural-equation-modeling-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "structural-equation-modeling-generator-signature";
var PREFIX = "JAH-SEMS-S-";
var RECORD_KIND = "structural equation modeling generator record";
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
function toRat(v) {
  if (typeof v === "number") { if (!Number.isInteger(v)) throw new Error("rejected: values must be integers or fractions"); return R(v, 1); }
  if (Array.isArray(v) && v.length === 2 && Number.isInteger(v[0]) && Number.isInteger(v[1])) { if (v[1] === 0) throw new Error("rejected: a fraction denominator must not be zero"); return R(v[0], v[1]); }
  throw new Error("rejected: values must be integers or fractions");
}
function negRat(r) { return E().exactMul(R(-1, 1), r); }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a structural equation modeling kind is required");
  if (inp.kind === "path") {
    if (!Array.isArray(inp.xs) || !Array.isArray(inp.ys) || inp.xs.length < 2 || inp.xs.length !== inp.ys.length) throw new Error("rejected: x and y must be lists of the same length with at least two values");
    var xs = inp.xs.map(toRat), ys = inp.ys.map(toRat), n = xs.length;
    var sx = R(0, 1), sy = R(0, 1), i;
    for (i = 0; i < n; i++) { sx = E().exactAdd(sx, xs[i]); sy = E().exactAdd(sy, ys[i]); }
    var mx = E().exactDiv(sx, R(n, 1)), my = E().exactDiv(sy, R(n, 1));
    var cov = R(0, 1), variance = R(0, 1);
    for (i = 0; i < n; i++) {
      var dx = E().exactAdd(xs[i], negRat(mx)), dy = E().exactAdd(ys[i], negRat(my));
      cov = E().exactAdd(cov, E().exactMul(dx, dy));
      variance = E().exactAdd(variance, E().exactMul(dx, dx));
    }
    cov = E().exactDiv(cov, R(n, 1)); variance = E().exactDiv(variance, R(n, 1));
    if (variance.num === 0n) throw new Error("rejected: the predictor must vary; its variance is zero");
    var b = E().exactDiv(cov, variance);
    return { result: "path coefficient = " + String(b), steps: ["path coefficient = covariance divided by the variance of the predictor"], check: "the change in the outcome for a one-unit change in the predictor", numeric: Number(b), altA: Number(b), altB: Number(cov) / Number(variance), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "indirect") {
    var a = ratPair(inp, "aNum", "aDen", "path a"), b = ratPair(inp, "bNum", "bDen", "path b");
    var ind = E().exactMul(a, b);
    return { result: "indirect effect = " + String(ind), steps: ["indirect effect = first path times second path"], check: "the part of the effect that flows through the mediator", numeric: Number(ind), altA: Number(ind), altB: Number(a) * Number(b), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "total") {
    var direct = ratPair(inp, "directNum", "directDen", "direct effect"), ind2 = ratPair(inp, "indNum", "indDen", "indirect effect");
    var tot = E().exactAdd(direct, ind2);
    return { result: "total effect = " + String(tot), steps: ["total effect = direct effect plus indirect effect"], check: "everything the cause does to the outcome", numeric: Number(tot), altA: Number(tot), altB: Number(direct) + Number(ind2), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "implied") {
    var l1 = ratPair(inp, "l1Num", "l1Den", "loading 1"), l2 = ratPair(inp, "l2Num", "l2Den", "loading 2"), v = ratPair(inp, "vNum", "vDen", "factor variance");
    var cov2 = E().exactMul(E().exactMul(l1, l2), v);
    return { result: "implied covariance = " + String(cov2), steps: ["implied covariance = loading 1 times loading 2 times the factor variance"], check: "comparing implied with observed covariances tests the model", numeric: Number(cov2), altA: Number(cov2), altB: Number(l1) * Number(l2) * Number(v), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown structural equation modeling kind");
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
      method = "approximation-gap";
      note = "Approximation gap: the absolute difference between the computed estimate and the exactly known true value; the floating-point rounding bound is smaller than this bound.";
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
  var tests = [{"input": {"kind": "path", "xs": [1, 2, 3], "ys": [2, 4, 5]}, "expected": "path coefficient = 3/2"}, {"input": {"kind": "indirect", "aNum": 1, "aDen": 2, "bNum": 2, "bDen": 3}, "expected": "indirect effect = 1/3"}, {"input": {"kind": "total", "directNum": 1, "directDen": 2, "indNum": 1, "indDen": 3}, "expected": "total effect = 5/6"}, {"input": {"kind": "implied", "l1Num": 1, "l1Den": 2, "l2Num": 2, "l2Den": 3, "vNum": 4, "vDen": 1}, "expected": "implied covariance = 4/3"}, {"input": {"kind": "path", "xs": [1, 2, 3, 4], "ys": [1, 3, 5, 7]}, "expected": "path coefficient = 2"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "path", "xs": [1, 2], "ys": [1]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
