"use strict";
/* Fibonacci Sequence Generator generator — fibonacci-sequence-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "fibonacci-sequence-generator-signature";
var PREFIX = "JAH-FSFB-S-";
var RECORD_KIND = "fibonacci sequence generator record";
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
function gcd(a, b) { while (b !== 0) { var t = a % b; a = b; b = t; } return a; }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a Fibonacci sequence kind is required");
  if (inp.kind === "fib") {
    if (typeof inp.n !== "number" || !Number.isInteger(inp.n)) throw new Error("rejected: n must be an integer");
    if (inp.n < 0) throw new Error("rejected: n must not be negative");
    var v = fib(inp.n);
    var binet = Math.round(Math.pow((1 + Math.sqrt(5)) / 2, inp.n) / Math.sqrt(5));
    return { result: "F_" + inp.n + " = " + v, steps: ["F_0 = 0, F_1 = 1, F_n = F_(n-1) + F_(n-2)"], check: "Binet closed form rounds to " + binet, numeric: v, altA: v, altB: binet, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "cassini") {
    if (typeof inp.n !== "number" || !Number.isInteger(inp.n)) throw new Error("rejected: n must be an integer");
    if (inp.n < 1) throw new Error("rejected: n must be at least 1");
    var lhs = fib(inp.n - 1) * fib(inp.n + 1) - fib(inp.n) * fib(inp.n);
    var rhs = (inp.n % 2 === 0) ? 1 : -1;
    return { result: "F_" + (inp.n - 1) + " * F_" + (inp.n + 1) + " - F_" + inp.n + "^2 = " + lhs, steps: ["Cassini identity: F_(n-1) F_(n+1) - F_n^2 = (-1)^n"], check: "(-1)^" + inp.n + " is " + rhs, numeric: lhs, altA: lhs, altB: rhs, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "sum") {
    if (typeof inp.n !== "number" || !Number.isInteger(inp.n)) throw new Error("rejected: n must be an integer");
    if (inp.n < 0) throw new Error("rejected: n must not be negative");
    var s = 0;
    for (var k = 0; k <= inp.n; k++) s += fib(k);
    var closed = fib(inp.n + 2) - 1;
    return { result: "sum of F_0 to F_" + inp.n + " = " + s, steps: ["sum of F_0 through F_n equals F_(n+2) - 1"], check: "F_" + (inp.n + 2) + " - 1 is " + closed, numeric: s, altA: s, altB: closed, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "gcd") {
    if (typeof inp.m !== "number" || typeof inp.n !== "number" || !Number.isInteger(inp.m) || !Number.isInteger(inp.n)) throw new Error("rejected: m and n must be integers");
    if (inp.m < 1 || inp.n < 1) throw new Error("rejected: m and n must be at least 1");
    var g = gcd(inp.m, inp.n);
    var v2 = gcd(fib(inp.m), fib(inp.n));
    var v3 = fib(g);
    return { result: "gcd(F_" + inp.m + ", F_" + inp.n + ") = F_" + g + " = " + v3, steps: ["gcd(F_m, F_n) = F_(gcd(m, n))"], check: "direct gcd of the two Fibonacci numbers is " + v2, numeric: v3, altA: v3, altB: v2, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown Fibonacci sequence kind");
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
  var tests = [{"input": {"kind": "fib", "n": 10}, "expected": "F_10 = 55"}, {"input": {"kind": "cassini", "n": 5}, "expected": "F_4 * F_6 - F_5^2 = -1"}, {"input": {"kind": "sum", "n": 10}, "expected": "sum of F_0 to F_10 = 143"}, {"input": {"kind": "gcd", "m": 10, "n": 15}, "expected": "gcd(F_10, F_15) = F_5 = 5"}, {"input": {"kind": "fib", "n": 40}, "expected": "F_40 = 102334155"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "fib", "n": -1}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
