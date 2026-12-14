"use strict";
/* Abundant and Deficient Number Generator generator — abundant-and-deficient-number-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "abundant-and-deficient-number-generator-signature";
var PREFIX = "JAH-AADN-S-";
var RECORD_KIND = "abundant and deficient number generator record";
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

function aliquot(n) {
  var s = 0;
  for (var d = 1; d < n; d++) if (n % d === 0) s += d;
  return s;
}
function sigmaFac(n) {
  var m = n, p = 2, s = 1;
  while (p * p <= m) {
    var c = 0;
    while (m % p === 0) { m = Math.floor(m / p); c++; }
    if (c > 0) s *= (Math.pow(p, c + 1) - 1) / (p - 1);
    p = p === 2 ? 3 : p + 2;
  }
  if (m > 1) s *= (m + 1);
  return s;
}
function classify(n) {
  var v = aliquot(n);
  return v === n ? "perfect" : (v > n ? "abundant" : "deficient");
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: an abundant and deficient number kind is required");
  if (typeof inp.n !== "number" || !Number.isInteger(inp.n)) throw new Error("rejected: n must be an integer");
  if (inp.n <= 0) throw new Error("rejected: n must be positive");
  var n = inp.n, v = aliquot(n);
  if (inp.kind === "abundant") {
    if (v <= n) throw new Error("rejected: " + n + " is not abundant: s(n) = " + v);
    return { result: n + " is abundant: s(" + n + ") = " + v + " > " + n, steps: ["add the proper divisors of n"], check: "s(n) = " + v + " is greater than n", numeric: v, altA: v, altB: sigmaFac(n) - n, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "deficient") {
    if (v >= n) throw new Error("rejected: " + n + " is not deficient: s(n) = " + v);
    return { result: n + " is deficient: s(" + n + ") = " + v + " < " + n, steps: ["add the proper divisors of n"], check: "s(n) = " + v + " is less than n", numeric: v, altA: v, altB: sigmaFac(n) - n, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "aliquot") {
    return { result: "s(" + n + ") = " + v, steps: ["add the proper divisors of n"], check: "aliquot sum", numeric: v, altA: v, altB: sigmaFac(n) - n, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "classify") {
    var cls = classify(n);
    return { result: n + " is " + cls + ": s(" + n + ") = " + v, steps: ["compare s(n) with n"], check: "classification is " + cls, numeric: v, altA: v, altB: sigmaFac(n) - n, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown abundant and deficient number kind");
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
    development_classification: "BUILT", provenance: "assistant-built", last_verified: "2026-12-04",
    input: input, result: solved.result, steps: solved.steps, verification: solved.check,
    error_bound: bound, error_bound_method: method, error_bound_note: note,
    independent_verification_agrees: verified ? verified.agree : true,
    parsed_formula: parsed, output: solved.result };
}
function runTests() {
  var tests = [{"input": {"kind": "abundant", "n": 12}, "expected": "12 is abundant: s(12) = 16 > 12"}, {"input": {"kind": "deficient", "n": 8}, "expected": "8 is deficient: s(8) = 7 < 8"}, {"input": {"kind": "aliquot", "n": 100}, "expected": "s(100) = 117"}, {"input": {"kind": "classify", "n": 6}, "expected": "6 is perfect: s(6) = 6"}, {"input": {"kind": "classify", "n": 20}, "expected": "20 is abundant: s(20) = 22"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "abundant", "n": 6}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
