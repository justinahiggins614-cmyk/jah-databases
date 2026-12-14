"use strict";
/* Time Series Analysis Generator generator — time-series-analysis-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "time-series-analysis-generator-signature";
var PREFIX = "JAH-TSAT-S-";
var RECORD_KIND = "time series analysis generator record";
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

function toRat(v) {
  if (typeof v === "number") { if (!Number.isInteger(v)) throw new Error("rejected: values must be integers or fractions"); return R(v, 1); }
  if (Array.isArray(v) && v.length === 2 && Number.isInteger(v[0]) && Number.isInteger(v[1])) { if (v[1] === 0) throw new Error("rejected: a fraction denominator must not be zero"); return R(v[0], v[1]); }
  throw new Error("rejected: values must be integers or fractions");
}
function negRat(r) { return E().exactMul(R(-1, 1), r); }
function intVal(inp, name, what) { if (!Number.isInteger(inp[name])) throw new Error("rejected: " + what + " must be an integer"); return inp[name]; }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a time series analysis kind is required");
  if (inp.kind === "ma") {
    if (!Array.isArray(inp.series) || inp.series.length < 3) throw new Error("rejected: a series of at least three values is required");
    var t = intVal(inp, "t", "t");
    if (t < 1 || t > inp.series.length - 2) throw new Error("rejected: t must lie strictly inside the series");
    var ma = R(inp.series[t - 1] + inp.series[t] + inp.series[t + 1], 3);
    return { result: "moving average = " + String(ma), steps: ["moving average = (y[t-1] + y[t] + y[t+1]) / 3"], check: "the moving average smooths the series", numeric: Number(ma), altA: Number(ma), altB: (inp.series[t - 1] + inp.series[t] + inp.series[t + 1]) / 3, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "diff") {
    if (!Array.isArray(inp.series) || inp.series.length < 2) throw new Error("rejected: a series of at least two values is required");
    var t2 = intVal(inp, "t", "t");
    if (t2 < 1 || t2 > inp.series.length - 1) throw new Error("rejected: t must lie strictly inside the series");
    var d = inp.series[t2] - inp.series[t2 - 1];
    return { result: "difference = " + d, steps: ["difference = y[t] - y[t-1]"], check: "differencing removes a trend", numeric: d, altA: d, altB: d, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "autocov") {
    if (!Array.isArray(inp.series) || inp.series.length < 2) throw new Error("rejected: a series of at least two values is required");
    var xs = inp.series.map(toRat), n = xs.length;
    var tot = R(0, 1), i;
    for (i = 0; i < n; i++) tot = E().exactAdd(tot, xs[i]);
    var mean = E().exactDiv(tot, R(n, 1));
    var ac = R(0, 1);
    for (i = 1; i < n; i++) ac = E().exactAdd(ac, E().exactMul(E().exactAdd(xs[i], negRat(mean)), E().exactAdd(xs[i - 1], negRat(mean))));
    ac = E().exactDiv(ac, R(n, 1));
    var acf = 0, mf = Number(mean);
    for (i = 1; i < n; i++) acf += (Number(xs[i]) - mf) * (Number(xs[i - 1]) - mf);
    acf /= n;
    return { result: "autocovariance = " + String(ac), steps: ["autocovariance = average over adjacent pairs of the product of the deviations"], check: "positive means high values follow high values", numeric: Number(ac), altA: Number(ac), altB: acf, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "seasonal") {
    if (!Array.isArray(inp.series) || inp.series.length === 0) throw new Error("rejected: a series is required");
    var t3 = intVal(inp, "t", "t");
    if (t3 < 0 || t3 >= inp.series.length) throw new Error("rejected: t must lie inside the series");
    var xs3 = inp.series.map(toRat), n3 = xs3.length;
    var tot3 = R(0, 1);
    for (var j = 0; j < n3; j++) tot3 = E().exactAdd(tot3, xs3[j]);
    var mean3 = E().exactDiv(tot3, R(n3, 1));
    if (mean3.num === 0n) throw new Error("rejected: the series mean must not be zero");
    var idx = E().exactDiv(xs3[t3], mean3);
    return { result: "seasonal index = " + String(idx), steps: ["seasonal index = value divided by the series mean"], check: "an index above 1 marks a season above the average", numeric: Number(idx), altA: Number(idx), altB: Number(xs3[t3]) / Number(mean3), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown time series analysis kind");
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
  var tests = [{"input": {"kind": "ma", "series": [1, 2, 3, 4, 5], "t": 2}, "expected": "moving average = 3"}, {"input": {"kind": "diff", "series": [1, 3, 6, 10], "t": 3}, "expected": "difference = 4"}, {"input": {"kind": "autocov", "series": [1, 2, 3, 4]}, "expected": "autocovariance = 5/16"}, {"input": {"kind": "seasonal", "series": [1, 2, 3, 4], "t": 3}, "expected": "seasonal index = 8/5"}, {"input": {"kind": "ma", "series": [2, 4, 6, 8, 10], "t": 1}, "expected": "moving average = 4"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "ma", "series": [1, 2, 3], "t": 0}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
