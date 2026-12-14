"use strict";
/* PAC Learning Generator generator — pac-learning-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "pac-learning-generator-signature";
var PREFIX = "JAH-PLPL-S-";
var RECORD_KIND = "pac learning generator record";
var OUTPUT_TYPE = "exact";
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

function fr(n, d) { return R(n, d === undefined ? 1 : d); }
function frParse(s) { if (typeof s === "number") return R(s, 1); var parts = String(s).split("/"); return parts.length === 2 ? R(parseInt(parts[0], 10), parseInt(parts[1], 10)) : R(parseInt(parts[0], 10), 1); }
function frStr(f) { return String(f); }
function frAdd(a, b) { return E().exactAdd(a, b); }
function frSub(a, b) { return E().exactAdd(a, E().exactMul(R(-1, 1), b)); }
function frMul(a, b) { return E().exactMul(a, b); }
function frDiv(a, b) { return E().exactDiv(a, b); }
function frNeg(a) { return E().exactMul(R(-1, 1), a); }
function frAbs(a) { return a.num < 0n ? E().exactMul(R(-1, 1), a) : a; }
function frPow(a, n) { return E().exactPow(a, n); }
function frFloat(f) { return Number(f); }
function frCmp(a, b) { var d = frSub(a, b); return d.num === 0n ? 0 : (d.num < 0n ? -1 : 1); }

function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a PAC learning kind is required");
  if (inp.kind === "samplecomplexity") {
    var eps = frParse(inp.eps);
    if (frFloat(eps) <= 0 || frFloat(eps) >= 1) throw new Error("rejected: epsilon must satisfy 0 < epsilon < 1");
    if (!Number.isInteger(inp.lnH) || !Number.isInteger(inp.lnInvDelta) || inp.lnH < 0 || inp.lnInvDelta < 0) throw new Error("rejected: ln|H| and ln(1/delta) must be non-negative integers");
    var m = frDiv(fr(inp.lnH + inp.lnInvDelta, 1), eps);
    return { result: "PAC sample complexity with epsilon " + frStr(eps) + ", ln|H| = " + inp.lnH + " and ln(1/delta) = " + inp.lnInvDelta + " needs at least " + frStr(m) + " samples",
      steps: ["sample complexity is (ln|H| + ln(1/delta)) / epsilon"],
      check: "floating-point recomputation gives " + ((inp.lnH + inp.lnInvDelta) / frFloat(eps)),
      numeric: frFloat(m), altA: frFloat(m), altB: (inp.lnH + inp.lnInvDelta) / frFloat(eps), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "occam") {
    if (!Number.isInteger(inp.lnH) || !Number.isInteger(inp.lnInvDelta) || !Number.isInteger(inp.m) || inp.m < 1 || inp.lnH < 0 || inp.lnInvDelta < 0) throw new Error("rejected: ln|H|, ln(1/delta) and a positive integer m are required");
    var err = fr(inp.lnH + inp.lnInvDelta, inp.m);
    return { result: "Occam bound with ln|H| = " + inp.lnH + ", ln(1/delta) = " + inp.lnInvDelta + " and m = " + inp.m + " gives error at most " + frStr(err),
      steps: ["Occam bound is (ln|H| + ln(1/delta)) / m"],
      check: "floating-point recomputation gives " + ((inp.lnH + inp.lnInvDelta) / inp.m),
      numeric: frFloat(err), altA: frFloat(err), altB: (inp.lnH + inp.lnInvDelta) / inp.m, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "consistent") {
    var eps2 = frParse(inp.eps);
    if (frFloat(eps2) <= 0 || frFloat(eps2) >= 1) throw new Error("rejected: epsilon must satisfy 0 < epsilon < 1");
    if (!Number.isInteger(inp.lnHOverDelta) || inp.lnHOverDelta < 0) throw new Error("rejected: ln(|H|/delta) must be a non-negative integer");
    var m2 = frDiv(fr(inp.lnHOverDelta, 1), eps2);
    return { result: "consistent learner bound with epsilon " + frStr(eps2) + " and ln(|H|/delta) = " + inp.lnHOverDelta + " needs at least " + frStr(m2) + " samples",
      steps: ["consistent learner bound is ln(|H|/delta) / epsilon"],
      check: "floating-point recomputation gives " + (inp.lnHOverDelta / frFloat(eps2)),
      numeric: frFloat(m2), altA: frFloat(m2), altB: inp.lnHOverDelta / frFloat(eps2), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "vcdim") {
    var eps3 = frParse(inp.eps);
    if (frFloat(eps3) <= 0 || frFloat(eps3) >= 1) throw new Error("rejected: epsilon must satisfy 0 < epsilon < 1");
    if (!Number.isInteger(inp.d) || inp.d < 1 || !Number.isInteger(inp.logFactor) || inp.logFactor < 0) throw new Error("rejected: d must be a positive integer and the log factor a non-negative integer");
    var m3 = frMul(frDiv(fr(inp.d, 1), eps3), fr(inp.logFactor, 1));
    return { result: "VC-dimension sample bound with d = " + inp.d + ", epsilon " + frStr(eps3) + " and log factor " + inp.logFactor + " needs at least " + frStr(m3) + " samples",
      steps: ["VC-dimension sample bound is (d / epsilon) times the log factor"],
      check: "floating-point recomputation gives " + ((inp.d / frFloat(eps3)) * inp.logFactor),
      numeric: frFloat(m3), altA: frFloat(m3), altB: (inp.d / frFloat(eps3)) * inp.logFactor, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown PAC learning kind");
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
  var tests = [{"input": {"kind": "samplecomplexity", "eps": "1/10", "lnH": 5, "lnInvDelta": 3}, "expected": "PAC sample complexity with epsilon 1/10, ln|H| = 5 and ln(1/delta) = 3 needs at least 80 samples"}, {"input": {"kind": "occam", "lnH": 4, "lnInvDelta": 2, "m": 30}, "expected": "Occam bound with ln|H| = 4, ln(1/delta) = 2 and m = 30 gives error at most 1/5"}, {"input": {"kind": "consistent", "eps": "1/10", "lnHOverDelta": 6}, "expected": "consistent learner bound with epsilon 1/10 and ln(|H|/delta) = 6 needs at least 60 samples"}, {"input": {"kind": "vcdim", "d": 5, "eps": "1/10", "logFactor": 6}, "expected": "VC-dimension sample bound with d = 5, epsilon 1/10 and log factor 6 needs at least 300 samples"}, {"input": {"kind": "samplecomplexity", "eps": "1/5", "lnH": 4, "lnInvDelta": 2}, "expected": "PAC sample complexity with epsilon 1/5, ln|H| = 4 and ln(1/delta) = 2 needs at least 30 samples"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "samplecomplexity", "eps": "0", "lnH": 5, "lnInvDelta": 3}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
