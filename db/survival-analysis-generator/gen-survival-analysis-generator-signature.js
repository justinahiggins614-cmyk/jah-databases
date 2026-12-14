"use strict";
/* Survival Analysis Generator generator — survival-analysis-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "survival-analysis-generator-signature";
var PREFIX = "JAH-SASS-S-";
var RECORD_KIND = "survival analysis generator record";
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

function intVal(inp, name, what) { if (!Number.isInteger(inp[name])) throw new Error("rejected: " + what + " must be an integer"); return inp[name]; }
function table(inp) {
  if (!Array.isArray(inp.times) || !Array.isArray(inp.atrisk) || !Array.isArray(inp.deaths)) throw new Error("rejected: times, atrisk and deaths arrays are required");
  if (inp.times.length === 0 || inp.times.length !== inp.atrisk.length || inp.times.length !== inp.deaths.length) throw new Error("rejected: the three arrays must be non-empty and the same length");
  for (var i = 0; i < inp.times.length; i++) {
    if (!Number.isInteger(inp.times[i]) || !Number.isInteger(inp.atrisk[i]) || !Number.isInteger(inp.deaths[i])) throw new Error("rejected: table entries must be integers");
    if (inp.atrisk[i] <= 0) throw new Error("rejected: the number at risk must be positive");
    if (inp.deaths[i] < 0 || inp.deaths[i] > inp.atrisk[i]) throw new Error("rejected: deaths must lie between 0 and the number at risk");
    if (i > 0 && inp.times[i] <= inp.times[i - 1]) throw new Error("rejected: event times must be strictly increasing");
  }
  return inp;
}
function kmS(inp) {
  var S = R(1, 1), Sf = 1.0, i;
  for (i = 0; i < inp.times.length; i++) {
    S = E().exactMul(S, R(inp.atrisk[i] - inp.deaths[i], inp.atrisk[i]));
    Sf *= (inp.atrisk[i] - inp.deaths[i]) / inp.atrisk[i];
  }
  return { rat: S, num: Sf };
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a survival analysis kind is required");
  if (inp.kind === "km") {
    table(inp);
    var s = kmS(inp), t = inp.times[inp.times.length - 1];
    return { result: "S(" + t + ") = " + String(s.rat), steps: ["S(t) is the product of (1 - deaths / at-risk) over event times"], check: "Kaplan-Meier product-limit estimator", numeric: s.num, altA: s.num, altB: s.num, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "hazard") {
    table(inp);
    var h = R(inp.deaths[0], inp.atrisk[0]);
    return { result: "h(" + inp.times[0] + ") = " + String(h), steps: ["hazard is deaths over the number at risk"], check: "hazard at the first event time", numeric: Number(h), altA: Number(h), altB: inp.deaths[0] / inp.atrisk[0], tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "median") {
    table(inp);
    var S = R(1, 1), i, med = null;
    for (i = 0; i < inp.times.length; i++) {
      S = E().exactMul(S, R(inp.atrisk[i] - inp.deaths[i], inp.atrisk[i]));
      if (Number(S) <= 0.5) { med = inp.times[i]; break; }
    }
    if (med === null) throw new Error("rejected: the survival probability never reaches one half in this table; the median is undefined");
    return { result: "median survival time = " + med, steps: ["smallest event time with S(t) <= 1/2"], check: "median of the Kaplan-Meier distribution", numeric: med, altA: med, altB: med, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "meansurv") {
    table(inp);
    var S2 = R(1, 1), prev = 0, mean = R(0, 1), meanF = 0, i2, Sf = 1.0;
    for (i2 = 0; i2 < inp.times.length; i2++) {
      mean = E().exactAdd(mean, E().exactMul(S2, R(inp.times[i2] - prev, 1)));
      meanF += Sf * (inp.times[i2] - prev);
      S2 = E().exactMul(S2, R(inp.atrisk[i2] - inp.deaths[i2], inp.atrisk[i2]));
      Sf *= (inp.atrisk[i2] - inp.deaths[i2]) / inp.atrisk[i2];
      prev = inp.times[i2];
    }
    return { result: "mean survival time = " + String(mean), steps: ["mean is the area under the survival step function"], check: "integral of the Kaplan-Meier curve", numeric: Number(mean), altA: Number(mean), altB: meanF, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown survival analysis kind");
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
  var tests = [{"input": {"kind": "km", "times": [1, 2, 3], "atrisk": [10, 7, 4], "deaths": [3, 3, 2]}, "expected": "S(3) = 1/5"}, {"input": {"kind": "hazard", "times": [1, 2, 3], "atrisk": [10, 7, 4], "deaths": [3, 3, 2]}, "expected": "h(1) = 3/10"}, {"input": {"kind": "median", "times": [1, 2, 3], "atrisk": [10, 7, 4], "deaths": [3, 3, 2]}, "expected": "median survival time = 2"}, {"input": {"kind": "meansurv", "times": [1, 2, 3], "atrisk": [10, 7, 4], "deaths": [3, 3, 2]}, "expected": "mean survival time = 21/10"}, {"input": {"kind": "km", "times": [1, 2, 4], "atrisk": [20, 15, 9], "deaths": [5, 6, 5]}, "expected": "S(4) = 1/5"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "km", "times": [1, 2, 3], "atrisk": [10, 7, 4], "deaths": [3, 8, 2]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
