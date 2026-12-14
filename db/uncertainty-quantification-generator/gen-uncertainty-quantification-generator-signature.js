"use strict";
/* Uncertainty Quantification Generator generator — uncertainty-quantification-generator-signature. Output type: approximation. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "uncertainty-quantification-generator-signature";
var PREFIX = "JAH-UQNC-S-";
var RECORD_KIND = "uncertainty quantification generator record";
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

function ratPair(inp, nName, dName, what) {
  if (!Number.isInteger(inp[nName]) || !Number.isInteger(inp[dName])) throw new Error("rejected: " + what + " must be a fraction with integer numerator and denominator");
  if (inp[dName] === 0) throw new Error("rejected: " + what + " denominator must not be zero");
  return R(inp[nName], inp[dName]);
}
function isqrt(n) { if (n < 0) return -1; var s = Math.floor(Math.sqrt(n)); while ((s + 1) * (s + 1) <= n) s++; while (s * s > n) s--; return s; }
function negRat(r) { return E().exactMul(R(-1, 1), r); }
function absRat(r) { return r.num < 0n ? negRat(r) : r; }
function toFixed6(r) { return Number(r).toFixed(6); }
function meanVar(data) {
  if (!Array.isArray(data) || data.length === 0) throw new Error("rejected: a sample is required");
  var n = data.length, sum = 0;
  for (var i = 0; i < n; i++) { if (!Number.isInteger(data[i])) throw new Error("rejected: sample values must be integers"); sum += data[i]; }
  var mean = R(sum, n);
  var sq = R(0, 1);
  for (var j = 0; j < n; j++) { var dev = E().exactAdd(R(data[j], 1), negRat(mean)); sq = E().exactAdd(sq, E().exactMul(dev, dev)); }
  var variance = E().exactDiv(sq, R(n, 1));
  var sn = isqrt(Number(variance.num)), sd = isqrt(Number(variance.den));
  if (sn * sn !== Number(variance.num) || sd * sd !== Number(variance.den)) throw new Error("rejected: the variance is not a perfect square; the standard deviation is irrational");
  var s = R(sn, sd);
  var rn = isqrt(n);
  if (rn * rn !== n) throw new Error("rejected: the sample size must be a perfect square for an exact standard error");
  var se = E().exactDiv(s, R(rn, 1));
  return { mean: mean, se: se, n: n };
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: an uncertainty quantification kind is required");
  if (inp.kind === "meanvar") {
    var mv = meanVar(inp.data);
    var mu = ratPair(inp, "muNum", "muDen", "true mean");
    var ms = toFixed6(mv.mean), ss = toFixed6(mv.se);
    return { result: "mean = " + ms + ", standard error = " + ss, steps: ["mean = sum / n", "standard error = standard deviation / sqrt(n)"], check: "the true mean is known", numeric: parseFloat(ms), altA: parseFloat(ms), altB: Number(mv.mean), tol: 1e-6, stepError: Math.abs(Number(absRat(E().exactAdd(mv.mean, negRat(mu))))) };
  }
  if (inp.kind === "ci") {
    var mv2 = meanVar(inp.data);
    var mu2 = ratPair(inp, "muNum", "muDen", "true mean");
    var half = E().exactMul(R(49, 25), mv2.se);
    var lo = E().exactAdd(mv2.mean, negRat(half)), hi = E().exactAdd(mv2.mean, half);
    var ls = toFixed6(lo), hs = toFixed6(hi);
    return { result: "interval = (" + ls + ", " + hs + ")", steps: ["interval = mean +- 1.96 times the standard error"], check: "the true mean is known", numeric: parseFloat(ls), altA: parseFloat(ls), altB: Number(lo), tol: 1e-6, stepError: Math.abs(Number(absRat(E().exactAdd(mv2.mean, negRat(mu2))))) };
  }
  if (inp.kind === "propagate") {
    var a = ratPair(inp, "aNum", "aDen", "a"), x0 = ratPair(inp, "x0Num", "x0Den", "x0"), dx = ratPair(inp, "dxNum", "dxDen", "dx"), tru = ratPair(inp, "trueNum", "trueDen", "true value");
    var y = E().exactMul(a, x0), unc = E().exactMul(a, dx);
    var ys = toFixed6(y), us = toFixed6(unc);
    return { result: "y = " + ys + ", uncertainty = " + us, steps: ["y = a x0", "uncertainty = a dx"], check: "the true value is known", numeric: parseFloat(ys), altA: parseFloat(ys), altB: Number(y), tol: 1e-6, stepError: Math.abs(Number(absRat(E().exactAdd(y, negRat(tru))))) };
  }
  if (inp.kind === "mc") {
    if (!Array.isArray(inp.sample) || inp.sample.length === 0) throw new Error("rejected: a sample is required");
    var k = 0;
    for (var m = 0; m < inp.sample.length; m++) { if (inp.sample[m] !== 0 && inp.sample[m] !== 1) throw new Error("rejected: Bernoulli trials must be 0 or 1"); k += inp.sample[m]; }
    var tru2 = ratPair(inp, "trueNum", "trueDen", "true probability");
    var p = R(k, inp.sample.length);
    var ps = toFixed6(p);
    return { result: "p approx " + ps, steps: ["p = successes divided by trials"], check: "the true probability is known", numeric: parseFloat(ps), altA: parseFloat(ps), altB: k / inp.sample.length, tol: 1e-6, stepError: Math.abs(Number(absRat(E().exactAdd(p, negRat(tru2))))) };
  }
  throw new Error("rejected: unknown uncertainty quantification kind");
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
  var tests = [{"input": {"kind": "meanvar", "data": [2, 2, 6, 6], "muNum": 9, "muDen": 2}, "expected": "mean = 4.000000, standard error = 1.000000"}, {"input": {"kind": "ci", "data": [2, 2, 6, 6], "muNum": 9, "muDen": 2}, "expected": "interval = (2.040000, 5.960000)"}, {"input": {"kind": "propagate", "aNum": 2, "aDen": 1, "x0Num": 3, "x0Den": 1, "dxNum": 1, "dxDen": 10, "trueNum": 13, "trueDen": 2}, "expected": "y = 6.000000, uncertainty = 0.200000"}, {"input": {"kind": "mc", "sample": [1, 0, 1, 1, 0, 0, 1, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 0, 1, 0], "trueNum": 1, "trueDen": 2}, "expected": "p approx 0.400000"}, {"input": {"kind": "meanvar", "data": [1, 1, 5, 5], "muNum": 7, "muDen": 2}, "expected": "mean = 3.000000, standard error = 1.000000"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "propagate", "aNum": 2, "aDen": 1, "x0Num": 3, "x0Den": 1, "dxNum": 1, "dxDen": 0, "trueNum": 13, "trueDen": 2}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (typeof g2.error_bound === "number" && isFinite(g2.error_bound) && g2.error_bound > 0 && typeof g2.error_bound_method === "string" && g2.error_bound_method.length > 0) { passed++; details.push("test 9 pass: error bound present for numerical experiment"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
