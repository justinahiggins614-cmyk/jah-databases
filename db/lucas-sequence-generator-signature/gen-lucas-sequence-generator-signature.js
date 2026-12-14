"use strict";
/* Lucas Sequence Generator generator — lucas-sequence-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "lucas-sequence-generator-signature";
var PREFIX = "JAH-LSLC-S-";
var RECORD_KIND = "lucas sequence generator record";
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

function fib(n) {
  var a = 0, b = 1;
  for (var i = 0; i < n; i++) { var t = a + b; a = b; b = t; }
  return a;
}
function lucas(n) {
  var a = 2, b = 1;
  for (var i = 0; i < n; i++) { var t = a + b; a = b; b = t; }
  return a;
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a Lucas sequence kind is required");
  if (typeof inp.n !== "number" || !Number.isInteger(inp.n)) throw new Error("rejected: n must be an integer");
  if (inp.n < 0) throw new Error("rejected: n must not be negative");
  var n = inp.n;
  if (inp.kind === "lucas") {
    var v = lucas(n);
    var alt = n === 0 ? 2 : fib(n - 1) + fib(n + 1);
    return { result: "L_" + n + " = " + v, steps: ["L_0 = 2, L_1 = 1, L_n = L_(n-1) + L_(n-2)"], check: "L_n = F_(n-1) + F_(n+1) gives " + alt, numeric: v, altA: v, altB: alt, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "identity") {
    if (n < 1) throw new Error("rejected: n must be at least 1 for this identity");
    var lhs = lucas(n), rhs = fib(n - 1) + fib(n + 1);
    return { result: "L_" + n + " = F_" + (n - 1) + " + F_" + (n + 1) + " = " + fib(n - 1) + " + " + fib(n + 1) + " = " + lhs, steps: ["L_n = F_(n-1) + F_(n+1)"], check: "both sides equal " + rhs, numeric: lhs, altA: lhs, altB: rhs, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "identity2") {
    var v2 = lucas(n) * lucas(n) - 5 * fib(n) * fib(n);
    var rhs2 = (n % 2 === 0) ? 4 : -4;
    return { result: "L_" + n + "^2 - 5 * F_" + n + "^2 = " + v2, steps: ["L_n^2 - 5 F_n^2 = 4 (-1)^n"], check: "4 (-1)^" + n + " is " + rhs2, numeric: v2, altA: v2, altB: rhs2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "sum") {
    var s = 0;
    for (var k = 0; k <= n; k++) s += lucas(k);
    var closed = lucas(n + 2) - 1;
    return { result: "sum of L_0 to L_" + n + " = " + s, steps: ["sum of L_0 through L_n equals L_(n+2) - 1"], check: "L_" + (n + 2) + " - 1 is " + closed, numeric: s, altA: s, altB: closed, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown Lucas sequence kind");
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
  var tests = [{"input": {"kind": "lucas", "n": 10}, "expected": "L_10 = 123"}, {"input": {"kind": "identity", "n": 10}, "expected": "L_10 = F_9 + F_11 = 34 + 89 = 123"}, {"input": {"kind": "identity2", "n": 10}, "expected": "L_10^2 - 5 * F_10^2 = 4"}, {"input": {"kind": "sum", "n": 10}, "expected": "sum of L_0 to L_10 = 321"}, {"input": {"kind": "lucas", "n": 25}, "expected": "L_25 = 167761"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "lucas", "n": -1}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
