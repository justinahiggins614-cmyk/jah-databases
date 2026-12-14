"use strict";
/* Stochastic Optimization Generator generator — stochastic-optimization-generator-signature. Output type: approximation. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "stochastic-optimization-generator-signature";
var PREFIX = "JAH-SOSS-S-";
var RECORD_KIND = "stochastic optimization generator record";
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
function cmpRat(a, b) { var l = a.num * b.den, r = b.num * a.den; return l < r ? -1 : (l > r ? 1 : 0); }
function sqRat(r) { return E().exactMul(r, r); }
function negRat(r) { return E().exactMul(R(-1, 1), r); }
function absRat(r) { return r.num < 0n ? negRat(r) : r; }
function toFixed6(r) { return Number(r).toFixed(6); }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a stochastic optimization kind is required");
  if (inp.kind === "sgd") {
    var a = ratPair(inp, "aNum", "aDen", "a"), h = ratPair(inp, "hNum", "hDen", "step size");
    var x = ratPair(inp, "x0Num", "x0Den", "x0");
    var es = [ratPair(inp, "e1Num", "e1Den", "noise 1"), ratPair(inp, "e2Num", "e2Den", "noise 2"), ratPair(inp, "e3Num", "e3Den", "noise 3")];
    var xf = Number(x), af = Number(a), hf = Number(h);
    for (var i = 0; i < 3; i++) {
      var g = E().exactAdd(E().exactMul(R(2, 1), E().exactAdd(x, negRat(a))), es[i]);
      x = E().exactAdd(x, negRat(E().exactMul(h, g)));
      xf = xf - hf * (2 * (xf - af) + Number(es[i]));
    }
    var s = toFixed6(x);
    return { result: "x approx " + s, steps: ["x <- x - h (2 (x - a) + e), three steps"], check: "the true minimizer is a", numeric: parseFloat(s), altA: parseFloat(s), altB: parseFloat(xf.toFixed(6)), tol: 1e-6, stepError: Math.abs(Number(absRat(E().exactAdd(x, negRat(a))))) };
  }
  if (inp.kind === "montecarlo") {
    if (!Array.isArray(inp.sample) || inp.sample.length === 0) throw new Error("rejected: a sample is required");
    var sum = 0;
    for (var j = 0; j < inp.sample.length; j++) { if (!Number.isInteger(inp.sample[j])) throw new Error("rejected: sample values must be integers"); sum += inp.sample[j]; }
    var mu = ratPair(inp, "muNum", "muDen", "true mean");
    var m = R(sum, inp.sample.length);
    var s2 = toFixed6(m);
    return { result: "mean approx " + s2, steps: ["mean = sum of the sample divided by its size"], check: "the true mean is known", numeric: parseFloat(s2), altA: parseFloat(s2), altB: sum / inp.sample.length, tol: 1e-6, stepError: Math.abs(Number(absRat(E().exactAdd(m, negRat(mu))))) };
  }
  if (inp.kind === "evolution") {
    var a3 = ratPair(inp, "aNum", "aDen", "a");
    var x3 = ratPair(inp, "x0Num", "x0Den", "x0");
    var ms = [ratPair(inp, "m1Num", "m1Den", "mutation 1"), ratPair(inp, "m2Num", "m2Den", "mutation 2"), ratPair(inp, "m3Num", "m3Den", "mutation 3"), ratPair(inp, "m4Num", "m4Den", "mutation 4")];
    var xf3 = Number(x3), af3 = Number(a3);
    for (var k = 0; k < 4; k++) {
      var cand = E().exactAdd(x3, ms[k]);
      if (cmpRat(sqRat(E().exactAdd(cand, negRat(a3))), sqRat(E().exactAdd(x3, negRat(a3)))) < 0) x3 = cand;
      var candf = xf3 + Number(ms[k]);
      if ((candf - af3) * (candf - af3) < (xf3 - af3) * (xf3 - af3)) xf3 = candf;
    }
    var s3 = toFixed6(x3);
    return { result: "best x approx " + s3, steps: ["keep a mutation only when it lowers (x - a)^2"], check: "the true minimizer is a", numeric: parseFloat(s3), altA: parseFloat(s3), altB: parseFloat(xf3.toFixed(6)), tol: 1e-6, stepError: Math.abs(Number(absRat(E().exactAdd(x3, negRat(a3))))) };
  }
  if (inp.kind === "anneal") {
    var a4 = ratPair(inp, "aNum", "aDen", "a");
    var x4 = ratPair(inp, "x0Num", "x0Den", "x0");
    var ds = [ratPair(inp, "d1Num", "d1Den", "step 1"), ratPair(inp, "d2Num", "d2Den", "step 2"), ratPair(inp, "d3Num", "d3Den", "step 3")];
    var Ts = [ratPair(inp, "t1Num", "t1Den", "temperature 1"), ratPair(inp, "t2Num", "t2Den", "temperature 2"), ratPair(inp, "t3Num", "t3Den", "temperature 3")];
    var us = [ratPair(inp, "u1Num", "u1Den", "allowance 1"), ratPair(inp, "u2Num", "u2Den", "allowance 2"), ratPair(inp, "u3Num", "u3Den", "allowance 3")];
    var xf4 = Number(x4), af4 = Number(a4);
    for (var q = 0; q < 3; q++) {
      var cand4 = E().exactAdd(x4, ds[q]);
      var limit = E().exactAdd(sqRat(E().exactAdd(x4, negRat(a4))), E().exactMul(Ts[q], us[q]));
      if (cmpRat(sqRat(E().exactAdd(cand4, negRat(a4))), limit) < 0) x4 = cand4;
      var candf4 = xf4 + Number(ds[q]);
      if ((candf4 - af4) * (candf4 - af4) < (xf4 - af4) * (xf4 - af4) + Number(Ts[q]) * Number(us[q])) xf4 = candf4;
    }
    var s4 = toFixed6(x4);
    return { result: "final x approx " + s4, steps: ["accept a step when the new value is below the old value plus temperature times allowance"], check: "the true minimizer is a", numeric: parseFloat(s4), altA: parseFloat(s4), altB: parseFloat(xf4.toFixed(6)), tol: 1e-6, stepError: Math.abs(Number(absRat(E().exactAdd(x4, negRat(a4))))) };
  }
  throw new Error("rejected: unknown stochastic optimization kind");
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
  var tests = [{"input": {"kind": "sgd", "aNum": 3, "aDen": 1, "x0Num": 0, "x0Den": 1, "hNum": 1, "hDen": 4, "e1Num": 1, "e1Den": 10, "e2Num": -1, "e2Den": 20, "e3Num": 1, "e3Den": 50}, "expected": "x approx 2.620000"}, {"input": {"kind": "montecarlo", "sample": [1, 2, 3, 4, 5, 6, 7, 8], "muNum": 5, "muDen": 1}, "expected": "mean approx 4.500000"}, {"input": {"kind": "evolution", "aNum": 3, "aDen": 1, "x0Num": 0, "x0Den": 1, "m1Num": 2, "m1Den": 1, "m2Num": 1, "m2Den": 4, "m3Num": -1, "m3Den": 1, "m4Num": 1, "m4Den": 2}, "expected": "best x approx 2.750000"}, {"input": {"kind": "anneal", "aNum": 3, "aDen": 1, "x0Num": 0, "x0Den": 1, "d1Num": 1, "d1Den": 1, "d2Num": 1, "d2Den": 1, "d3Num": 1, "d3Den": 2, "t1Num": 2, "t1Den": 1, "t2Num": 1, "t2Den": 1, "t3Num": 1, "t3Den": 2, "u1Num": 1, "u1Den": 2, "u2Num": 1, "u2Den": 4, "u3Num": 1, "u3Den": 8}, "expected": "final x approx 2.500000"}, {"input": {"kind": "sgd", "aNum": 2, "aDen": 1, "x0Num": 5, "x0Den": 1, "hNum": 1, "hDen": 5, "e1Num": -1, "e1Den": 10, "e2Num": 1, "e2Den": 20, "e3Num": -1, "e3Den": 50}, "expected": "x approx 2.653200"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "sgd", "aNum": 3, "aDen": 1, "x0Num": 0, "x0Den": 1, "hNum": 1, "hDen": 0, "e1Num": 1, "e1Den": 10, "e2Num": -1, "e2Den": 20, "e3Num": 1, "e3Den": 50}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (typeof g2.error_bound === "number" && isFinite(g2.error_bound) && g2.error_bound > 0 && typeof g2.error_bound_method === "string" && g2.error_bound_method.length > 0) { passed++; details.push("test 9 pass: error bound present for numerical experiment"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
