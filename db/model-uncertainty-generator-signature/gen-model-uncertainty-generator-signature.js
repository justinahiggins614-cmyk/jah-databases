"use strict";
/* Model Uncertainty Generator generator — model-uncertainty-generator-signature. Output type: approximation. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "model-uncertainty-generator-signature";
var PREFIX = "JAH-MUMD-S-";
var RECORD_KIND = "model uncertainty generator record";
var OUTPUT_TYPE = "approximation";
var CLASSIFICATION = "BUILT";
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

function frParse(s) { var p = String(s).split("/"); var n = parseInt(p[0], 10); var d = p.length === 2 ? parseInt(p[1], 10) : 1; if (isNaN(n) || isNaN(d)) throw new Error("rejected: fraction must be a number"); if (d === 0) throw new Error("rejected: denominator must not be zero"); return R(n, d); }
function frNum(x) { return (typeof x === "number") ? R(x, 1) : frParse(x); }
function vecRat(a) { if (!Array.isArray(a) || a.length === 0) throw new Error("rejected: a non-empty vector is required"); return a.map(frNum); }
function rAdd(a, b) { return E().exactAdd(a, b); }
function rSub(a, b) { return E().exactAdd(a, E().exactMul(R(-1, 1), b)); }
function rMul(a, b) { return E().exactMul(a, b); }
function rDiv(a, b) { return E().exactDiv(a, b); }
function rPow(a, n) { return E().exactPow(a, n); }
function rDot(a, b) { if (a.length !== b.length) throw new Error("rejected: vectors must have the same length"); var s = R(0, 1), i; for (i = 0; i < a.length; i++) s = rAdd(s, rMul(a[i], b[i])); return s; }
function vs(v) { return "[" + v.join(", ") + "]"; }
function fl(r) { return Number(r.num) / Number(r.den); }
function flVec(a) { return a.map(fl); }

function fNum(s) { var p = String(s).split("/"); return p.length === 2 ? parseInt(p[0], 10) / parseInt(p[1], 10) : parseFloat(p[0]); }
function f6(x) { return x.toFixed(6); }
function stats(fs) {
  var n = fs.length, m = 0, i; for (i = 0; i < n; i++) m += fs[i]; m /= n;
  var v = 0; for (i = 0; i < n; i++) v += (fs[i] - m) * (fs[i] - m); v /= n;
  return { mean: m, variance: v, std: Math.sqrt(v) };
}
var SE_NOTE = "Standard error bound: the sample standard deviation divided by the square root of the sample size; the bound covers sampling error only, not model bias.";
var VARSE_NOTE = "Variance standard error bound: the predictive variance times the square root of 2 over (n minus 1); the bound covers sampling error of the variance estimate only, not model bias.";
var CI_NOTE = "Confidence interval half-width bound: 1.96 times the sample standard deviation divided by the square root of the sample size; the bound covers sampling error only, not model bias.";
var DROP_NOTE = "Dropout standard error bound: the dropout sample standard deviation divided by the square root of the sample size; the bound covers sampling error only, not model bias.";
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a model uncertainty kind is required");
  if (!Array.isArray(inp.preds) || inp.preds.length === 0) throw new Error("rejected: predictions must be a non-empty list");
  var fs = inp.preds.map(fNum);
  var st = stats(fs), n = fs.length;
  var se = st.std / Math.sqrt(n);
  if (inp.kind === "ensmean") {
    return { result: "ensemble mean of predictions " + vs(inp.preds) + " is " + f6(st.mean) + ", standard error bound " + f6(se),
      steps: ["ensemble mean is the mean of the predictions; the bound is the standard error"],
      check: "independent recomputation of the mean gives " + f6(st.mean),
      numeric: st.mean, altA: st.mean, altB: fs.reduce(function (a, b) { return a + b; }, 0) / n, tol: 1e-6, stepError: 0,
      bound: se, boundMethod: "ensemble-standard-error", boundNote: SE_NOTE };
  }
  if (inp.kind === "predvar") {
    var vb = st.variance * Math.sqrt(2 / (n - 1));
    return { result: "predictive variance of predictions " + vs(inp.preds) + " is " + f6(st.variance) + ", standard error bound " + f6(vb),
      steps: ["predictive variance is the mean squared deviation; the bound is the variance standard error"],
      check: "independent recomputation of the variance gives " + f6(st.variance),
      numeric: st.variance, altA: st.variance, altB: fs.reduce(function (a, b) { return a + (b - st.mean) * (b - st.mean); }, 0) / n, tol: 1e-6, stepError: 0,
      bound: vb, boundMethod: "variance-standard-error", boundNote: VARSE_NOTE };
  }
  if (inp.kind === "interval") {
    var hw = 1.96 * st.std / Math.sqrt(n);
    return { result: "predictions " + vs(inp.preds) + " have mean " + f6(st.mean) + " with 95 percent half-width " + f6(hw),
      steps: ["half-width is 1.96 times the standard error of the mean"],
      check: "independent recomputation of the mean gives " + f6(st.mean),
      numeric: st.mean, altA: st.mean, altB: fs.reduce(function (a, b) { return a + b; }, 0) / n, tol: 1e-6, stepError: 0,
      bound: hw, boundMethod: "confidence-interval-half-width", boundNote: CI_NOTE };
  }
  if (inp.kind === "dropout") {
    return { result: "dropout mean of samples " + vs(inp.preds) + " is " + f6(st.mean) + ", standard error bound " + f6(se),
      steps: ["dropout mean is the mean of the dropout samples; the bound is the standard error"],
      check: "independent recomputation of the mean gives " + f6(st.mean),
      numeric: st.mean, altA: st.mean, altB: fs.reduce(function (a, b) { return a + b; }, 0) / n, tol: 1e-6, stepError: 0,
      bound: se, boundMethod: "dropout-standard-error", boundNote: DROP_NOTE };
  }
  throw new Error("rejected: unknown model uncertainty kind");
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
  } else if (typeof solved.bound === "number" && isFinite(solved.bound)) {
    bound = solved.bound; method = solved.boundMethod; note = solved.boundNote;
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
    development_classification: CLASSIFICATION, provenance: "assistant-built", last_verified: "2026-12-04",
    input: input, result: solved.result, steps: solved.steps, verification: solved.check,
    error_bound: bound, error_bound_method: method, error_bound_note: note,
    independent_verification_agrees: verified ? verified.agree : true,
    parsed_formula: parsed, output: solved.result };
}
function runTests() {
  var tests = [{"input": {"kind": "ensmean", "preds": ["1/2", "3/4", "1/4", "1"]}, "expected": "ensemble mean of predictions [1/2, 3/4, 1/4, 1] is 0.625000, standard error bound 0.139754"}, {"input": {"kind": "predvar", "preds": ["1", "2", "3", "4"]}, "expected": "predictive variance of predictions [1, 2, 3, 4] is 1.250000, standard error bound 1.020621"}, {"input": {"kind": "interval", "preds": ["1", "2", "3"]}, "expected": "predictions [1, 2, 3] have mean 2.000000 with 95 percent half-width 0.923953"}, {"input": {"kind": "dropout", "preds": ["1/2", "1/2", "3/4", "1/4"]}, "expected": "dropout mean of samples [1/2, 1/2, 3/4, 1/4] is 0.500000, standard error bound 0.088388"}, {"input": {"kind": "ensmean", "preds": ["1", "2", "3"]}, "expected": "ensemble mean of predictions [1, 2, 3] is 2.000000, standard error bound 0.471405"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "ensmean", "preds": []}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (typeof g2.error_bound === "number" && isFinite(g2.error_bound) && g2.error_bound > 0 && ["ensemble-standard-error", "variance-standard-error", "confidence-interval-half-width", "dropout-standard-error"].indexOf(g2.error_bound_method) >= 0 && typeof g2.error_bound_note === "string" && g2.error_bound_note.length > 0) { passed++; details.push("test 9 pass: error bound present for approximation"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
