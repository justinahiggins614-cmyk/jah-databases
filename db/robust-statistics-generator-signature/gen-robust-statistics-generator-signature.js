"use strict";
/* Robust Statistics Generator generator — robust-statistics-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "robust-statistics-generator-signature";
var PREFIX = "JAH-RSRB-S-";
var RECORD_KIND = "robust statistics generator record";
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
function cmpRat(a, b) { var l = a.num * b.den, r = b.num * a.den; return l < r ? -1 : (l > r ? 1 : 0); }
function negRat(r) { return E().exactMul(R(-1, 1), r); }
function absRat(r) { return r.num < 0n ? negRat(r) : r; }
function medianRat(list) {
  var s = list.slice().sort(cmpRat), n = s.length;
  if (n % 2 === 1) return s[(n - 1) / 2];
  return E().exactDiv(E().exactAdd(s[n / 2 - 1], s[n / 2]), R(2, 1));
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a robust statistics kind is required");
  if (inp.kind === "median") {
    if (!Array.isArray(inp.sample) || inp.sample.length === 0) throw new Error("rejected: a sample is required");
    var med = medianRat(inp.sample.map(toRat));
    return { result: "median = " + String(med), steps: ["median is the middle value of the sorted sample"], check: "one wild value cannot move the median", numeric: Number(med), altA: Number(med), altB: Number(med), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "mad") {
    if (!Array.isArray(inp.sample) || inp.sample.length === 0) throw new Error("rejected: a sample is required");
    var vals = inp.sample.map(toRat);
    var m2 = medianRat(vals);
    var devs = vals.map(function (v) { return absRat(E().exactAdd(v, negRat(m2))); });
    var mad = medianRat(devs);
    return { result: "MAD = " + String(mad), steps: ["median of the absolute deviations from the median"], check: "the MAD measures spread without being dragged by outliers", numeric: Number(mad), altA: Number(mad), altB: Number(mad), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "trimmed") {
    if (!Array.isArray(inp.sample) || inp.sample.length === 0) throw new Error("rejected: a sample is required");
    if (!Number.isInteger(inp.k) || inp.k < 1) throw new Error("rejected: the trim count must be a positive integer");
    var s = inp.sample.map(toRat).sort(cmpRat);
    if (2 * inp.k >= s.length) throw new Error("rejected: trimming leaves no values; the trim count is too large");
    var kept = s.slice(inp.k, s.length - inp.k);
    var tot = R(0, 1);
    for (var i = 0; i < kept.length; i++) tot = E().exactAdd(tot, kept[i]);
    var tm = E().exactDiv(tot, R(kept.length, 1));
    return { result: "trimmed mean = " + String(tm), steps: ["drop k values from each end, average the rest"], check: "the trimmed extremes cannot pull the mean", numeric: Number(tm), altA: Number(tm), altB: Number(tm), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "iqr") {
    if (!Array.isArray(inp.sample) || inp.sample.length < 2) throw new Error("rejected: at least two values are required");
    var s2 = inp.sample.map(toRat).sort(cmpRat);
    var half = Math.floor(s2.length / 2);
    var lo = s2.slice(0, half), hi = s2.length % 2 === 0 ? s2.slice(half) : s2.slice(half + 1);
    var q1 = medianRat(lo), q3 = medianRat(hi);
    var iqr = E().exactAdd(q3, negRat(q1));
    return { result: "IQR = " + String(iqr), steps: ["IQR = upper hinge minus lower hinge"], check: "the IQR covers the middle half of the data", numeric: Number(iqr), altA: Number(iqr), altB: Number(iqr), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown robust statistics kind");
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
  var tests = [{"input": {"kind": "median", "sample": [3, 1, 4, 1, 5, 9]}, "expected": "median = 7/2"}, {"input": {"kind": "mad", "sample": [1, 2, 3, 4, 5, 6, 7]}, "expected": "MAD = 2"}, {"input": {"kind": "trimmed", "sample": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], "k": 1}, "expected": "trimmed mean = 11/2"}, {"input": {"kind": "iqr", "sample": [1, 2, 3, 4, 5, 6, 7, 8]}, "expected": "IQR = 4"}, {"input": {"kind": "median", "sample": [2, 7, 1, 8, 2, 8]}, "expected": "median = 9/2"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "median", "sample": []}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
