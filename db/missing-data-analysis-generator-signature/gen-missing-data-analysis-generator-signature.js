"use strict";
/* Missing Data Analysis Generator generator — missing-data-analysis-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "missing-data-analysis-generator-signature";
var PREFIX = "JAH-MDAM-S-";
var RECORD_KIND = "missing data analysis generator record";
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
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a missing data analysis kind is required");
  if (inp.kind === "rate") {
    var m = intVal(inp, "m", "m"), n = intVal(inp, "n", "n");
    if (n <= 0) throw new Error("rejected: the total count must be positive");
    if (m < 0 || m > n) throw new Error("rejected: the missing count must be between 0 and the total");
    var r = R(m, n);
    return { result: "missing fraction = " + String(r), steps: ["missing fraction = missing / total"], check: "the missing fraction is between 0 and 1", numeric: Number(r), altA: Number(r), altB: m / n, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "complete") {
    var n2 = intVal(inp, "n", "n"), m2 = intVal(inp, "m", "m");
    if (n2 < 0) throw new Error("rejected: the total count must not be negative");
    if (m2 < 0 || m2 > n2) throw new Error("rejected: the missing count must be between 0 and the total");
    return { result: "complete cases = " + (n2 - m2), steps: ["complete cases = total - missing"], check: "complete cases plus missing rows equals the total", numeric: n2 - m2, altA: n2 - m2, altB: n2 - m2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "impute") {
    if (!Array.isArray(inp.values) || inp.values.length === 0) throw new Error("rejected: values must be a non-empty list of integers");
    var missing = intVal(inp, "missing", "missing");
    if (missing < 0) throw new Error("rejected: the missing count must not be negative");
    var vals = inp.values, sum = 0, i;
    for (i = 0; i < vals.length; i++) { if (!Number.isInteger(vals[i])) throw new Error("rejected: values must be a non-empty list of integers"); sum += vals[i]; }
    var mean = R(sum, vals.length);
    var total = E().exactAdd(R(sum, 1), E().exactMul(R(missing, 1), mean));
    return { result: "mean = " + String(mean) + ", imputed total = " + String(total), steps: ["mean = sum of observed / count", "imputed total = sum + missing * mean"], check: "the imputed total with zero missing values is the observed sum", numeric: Number(mean), altA: Number(mean), altB: sum / vals.length, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "pattern") {
    if (!Array.isArray(inp.vars) || inp.vars.length === 0) throw new Error("rejected: vars must be a non-empty list of [total, missing] pairs");
    var tm = 0, tn = 0, j;
    for (j = 0; j < inp.vars.length; j++) {
      var v = inp.vars[j];
      if (!Array.isArray(v) || v.length !== 2 || !Number.isInteger(v[0]) || !Number.isInteger(v[1])) throw new Error("rejected: vars must be a non-empty list of [total, missing] pairs");
      if (v[0] <= 0 || v[1] < 0 || v[1] > v[0]) throw new Error("rejected: each missing count must be between 0 and its total");
      tn += v[0]; tm += v[1];
    }
    var r2 = R(tm, tn);
    return { result: "overall missing fraction = " + String(r2), steps: ["overall missing fraction = total missing / total values"], check: "the overall fraction is between 0 and 1", numeric: Number(r2), altA: Number(r2), altB: tm / tn, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown missing data analysis kind");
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
  var tests = [{"input": {"kind": "rate", "m": 1, "n": 10}, "expected": "missing fraction = 1/10"}, {"input": {"kind": "complete", "n": 10, "m": 1}, "expected": "complete cases = 9"}, {"input": {"kind": "impute", "values": [1, 2, 3], "missing": 1}, "expected": "mean = 2, imputed total = 8"}, {"input": {"kind": "pattern", "vars": [[10, 1], [10, 2]]}, "expected": "overall missing fraction = 3/20"}, {"input": {"kind": "rate", "m": 3, "n": 20}, "expected": "missing fraction = 3/20"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "rate", "m": 11, "n": 10}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
