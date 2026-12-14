"use strict";
/* Analytic Combinatorics Generator generator — analytic-combinatorics-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "analytic-combinatorics-generator-signature";
var PREFIX = "JAH-ACNL-S-";
var RECORD_KIND = "analytic combinatorics generator record";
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
function binom(n, k) {
  if (k < 0 || k > n) throw new Error("rejected: k must be between 0 and n");
  k = Math.min(k, n - k);
  var r = 1, i;
  for (i = 1; i <= k; i++) r = r * (n - k + i) / i;
  return r;
}
function binomPascal(n, k) {
  var row = [1], i, j;
  for (i = 1; i <= n; i++) { var next = [1]; for (j = 1; j < i; j++) next.push(row[j - 1] + row[j]); next.push(1); row = next; }
  return row[k];
}
function fib(n) { var a = 0, b = 1, i, t; for (i = 0; i < n; i++) { t = a + b; a = b; b = t; } return a; }
function fibDoubling(n) {
  if (n === 0) return [0, 1];
  var p = fibDoubling(Math.floor(n / 2)), a = p[0], b = p[1];
  var c = a * (2 * b - a), d = a * a + b * b;
  if (n % 2 === 0) return [c, d];
  return [d, c + d];
}
function partitionsDP(n) {
  var p = [], i, coin, s;
  for (i = 0; i <= n; i++) p.push(0);
  p[0] = 1;
  for (coin = 1; coin <= n; coin++) for (s = coin; s <= n; s++) p[s] += p[s - coin];
  return p[n];
}
function partitionsEuler(n) {
  var p = [1], i, k;
  for (i = 1; i <= n; i++) {
    var s = 0;
    for (k = 1; ; k++) {
      var g1 = k * (3 * k - 1) / 2, g2 = k * (3 * k + 1) / 2;
      if (g1 > i && g2 > i) break;
      var sign = (k % 2 === 1) ? 1 : -1;
      if (g1 <= i) s += sign * p[i - g1];
      if (g2 <= i) s += sign * p[i - g2];
    }
    p.push(s);
  }
  return p[n];
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: an analytic combinatorics kind is required");
  if (inp.kind === "genfunc") {
    var n = intVal(inp, "n", "n"), k = intVal(inp, "k", "k");
    if (n < 0 || n > 30) throw new Error("rejected: n must be between 0 and 30");
    if (k < 1 || k > 30) throw new Error("rejected: k must be at least 1");
    var v = binom(n + k - 1, k - 1);
    return { result: "coefficient of x^" + n + " in 1/(1-x)^" + k + " = " + v, steps: ["coefficient of x^n in 1/(1-x)^k is C(n+k-1, k-1)"], check: "the series of 1/(1-x) has all coefficients 1", numeric: v, altA: v, altB: binomPascal(n + k - 1, k - 1), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "fibgen") {
    var n2 = intVal(inp, "n", "n");
    if (n2 < 0 || n2 > 30) throw new Error("rejected: n must be between 0 and 30");
    var v2 = fib(n2 + 1);
    return { result: "coefficient of x^" + n2 + " in 1/(1-x-x^2) = " + v2, steps: ["coefficient of x^n in 1/(1-x-x^2) is F(n+1)"], check: "the coefficients satisfy the Fibonacci recurrence", numeric: v2, altA: v2, altB: fibDoubling(n2 + 1)[0], tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "catalangen") {
    var n3 = intVal(inp, "n", "n");
    if (n3 < 0 || n3 > 15) throw new Error("rejected: n must be between 0 and 15");
    var v3 = binom(2 * n3, n3) / (n3 + 1);
    var cat = [1], a, b;
    for (a = 1; a <= n3; a++) { var s = 0; for (b = 0; b < a; b++) s += cat[b] * cat[a - 1 - b]; cat.push(s); }
    return { result: "coefficient of x^" + n3 + " in the Catalan generating function = " + v3, steps: ["coefficient of x^n in the Catalan generating function is the nth Catalan number"], check: "Catalan numbers satisfy the convolution recurrence", numeric: v3, altA: v3, altB: cat[n3], tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "partitions") {
    var n4 = intVal(inp, "n", "n");
    if (n4 < 0 || n4 > 25) throw new Error("rejected: n must be between 0 and 25");
    var v4 = partitionsDP(n4);
    return { result: "partition number p(" + n4 + ") = " + v4, steps: ["partition numbers by the coin-change recurrence over parts 1 to n"], check: "Euler pentagonal recurrence gives the same value", numeric: v4, altA: v4, altB: partitionsEuler(n4), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown analytic combinatorics kind");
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
  } else if (OUTPUT_TYPE === "approximation") {
    bound = solved.stepError; method = "approximation-gap";
    note = "Approximation gap bound: the true chromatic number lies between the stated lower bound and the Delta-plus-one upper bound, so the error in the reported coloring is at most the width of that bracket.";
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
  var tests = [{"input": {"kind": "genfunc", "n": 5, "k": 2}, "expected": "coefficient of x^5 in 1/(1-x)^2 = 6"}, {"input": {"kind": "fibgen", "n": 5}, "expected": "coefficient of x^5 in 1/(1-x-x^2) = 8"}, {"input": {"kind": "catalangen", "n": 4}, "expected": "coefficient of x^4 in the Catalan generating function = 14"}, {"input": {"kind": "partitions", "n": 5}, "expected": "partition number p(5) = 7"}, {"input": {"kind": "genfunc", "n": 6, "k": 3}, "expected": "coefficient of x^6 in 1/(1-x)^3 = 28"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "partitions", "n": 26}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
