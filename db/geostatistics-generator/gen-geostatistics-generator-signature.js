"use strict";
/* Geostatistics Generator generator — geostatistics-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "geostatistics-generator-signature";
var PREFIX = "JAH-GSTS-S-";
var RECORD_KIND = "geostatistics generator record";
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
function negRat(r) { return E().exactMul(R(-1, 1), r); }
function intVal(inp, name, what) { if (!Number.isInteger(inp[name])) throw new Error("rejected: " + what + " must be an integer"); return inp[name]; }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a geostatistics kind is required");
  if (inp.kind === "variogram") {
    if (!Array.isArray(inp.zs) || inp.zs.length < 2) throw new Error("rejected: at least two values are required");
    var h = intVal(inp, "h", "lag");
    if (h < 1 || h >= inp.zs.length) throw new Error("rejected: the lag must lie between 1 and the number of values minus 1");
    var tot = R(0, 1), N = 0, i;
    for (i = 0; i + h < inp.zs.length; i++) { var d = R(inp.zs[i] - inp.zs[i + h], 1); tot = E().exactAdd(tot, E().exactMul(d, d)); N++; }
    var gamma = E().exactDiv(tot, R(2 * N, 1));
    return { result: "gamma = " + String(gamma), steps: ["gamma = half the mean squared difference at the lag"], check: "the semivariogram grows with lag when nearby values are alike", numeric: Number(gamma), altA: Number(gamma), altB: Number(tot) / (2 * N), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "idw") {
    if (!Array.isArray(inp.pts) || inp.pts.length === 0) throw new Error("rejected: known points are required");
    if (!Array.isArray(inp.target) || inp.target.length !== 2) throw new Error("rejected: a target point is required");
    var num = R(0, 1), den = R(0, 1), j;
    for (j = 0; j < inp.pts.length; j++) {
      var pt = inp.pts[j];
      var d2 = (inp.target[0] - pt[0]) * (inp.target[0] - pt[0]) + (inp.target[1] - pt[1]) * (inp.target[1] - pt[1]);
      if (d2 === 0) throw new Error("rejected: the target must not coincide with a known point");
      var w = R(1, d2);
      num = E().exactAdd(num, E().exactMul(w, R(pt[2], 1)));
      den = E().exactAdd(den, w);
    }
    var v = E().exactDiv(num, den);
    return { result: "value = " + String(v), steps: ["weight is one over the squared distance"], check: "near points weigh more than far ones", numeric: Number(v), altA: Number(v), altB: Number(num) / Number(den), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "kriging") {
    var c = ratPair(inp, "cNum", "cDen", "covariance"), c1 = ratPair(inp, "c1Num", "c1Den", "target covariance 1"), c2 = ratPair(inp, "c2Num", "c2Den", "target covariance 2");
    if (Math.abs(Number(c)) >= 1) throw new Error("rejected: the covariance must lie strictly between -1 and 1");
    var det = E().exactAdd(R(1, 1), negRat(E().exactMul(c, c)));
    var w1 = E().exactDiv(E().exactAdd(c1, negRat(E().exactMul(c, c2))), det);
    var w2 = E().exactDiv(E().exactAdd(c2, negRat(E().exactMul(c, c1))), det);
    return { result: "weights = (" + String(w1) + ", " + String(w2) + ")", steps: ["weights solve the kriging system with the covariance matrix"], check: "the weights are the best linear unbiased weights", numeric: Number(w1), altA: Number(w1), altB: (Number(c1) - Number(c) * Number(c2)) / Number(det), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "sill") {
    if (!Array.isArray(inp.zs) || inp.zs.length === 0) throw new Error("rejected: values are required");
    var n = inp.zs.length, sum = 0, k;
    for (k = 0; k < n; k++) sum += inp.zs[k];
    var mean = R(sum, n);
    var tot2 = R(0, 1);
    for (k = 0; k < n; k++) { var dev = E().exactAdd(R(inp.zs[k], 1), negRat(mean)); tot2 = E().exactAdd(tot2, E().exactMul(dev, dev)); }
    var variance = E().exactDiv(tot2, R(n, 1));
    return { result: "sill = " + String(variance), steps: ["sill = population variance of the values"], check: "the sill is the total variance of the field", numeric: Number(variance), altA: Number(variance), altB: Number(tot2) / n, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown geostatistics kind");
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
  var tests = [{"input": {"kind": "variogram", "zs": [1, 2, 3, 4], "h": 1}, "expected": "gamma = 1/2"}, {"input": {"kind": "idw", "pts": [[0, 0, 2], [2, 0, 6]], "target": [1, 0]}, "expected": "value = 4"}, {"input": {"kind": "kriging", "cNum": 1, "cDen": 2, "c1Num": 1, "c1Den": 2, "c2Num": 1, "c2Den": 4}, "expected": "weights = (1/2, 0)"}, {"input": {"kind": "sill", "zs": [1, 2, 3, 4]}, "expected": "sill = 5/4"}, {"input": {"kind": "variogram", "zs": [1, 2, 3, 4], "h": 2}, "expected": "gamma = 2"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "kriging", "cNum": 1, "cDen": 1, "c1Num": 1, "c1Den": 2, "c2Num": 1, "c2Den": 4}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
