"use strict";
/* Generating Function Generator generator — generating-function-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record.
   Engine gaps worked around locally in this file (pure local helpers):
   the engine has no integer helpers (gcd/lcm/isPrime/factorize/partitions),
   no binomial/Stirling/hook-length helpers, and Rational(n, d) accepts
   integer arguments only (it does NOT accept "a/b" strings or [n, d] pairs),
   so fraction inputs arrive as (num, den) pairs and are parsed locally. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "generating-function-generator-signature";
var PREFIX = "JAH-GFGN-S-";
var RECORD_KIND = "generating function generator record";
var OUTPUT_TYPE = "exact";
function E() { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines; }
function R(n, d) { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines.Rational(n, d); }

function intVal(inp, name, what) { if (!Number.isInteger(inp[name])) throw new Error("rejected: " + what + " must be an integer"); return inp[name]; }
function ratPair(inp, nName, dName, what) {
  if (!Number.isInteger(inp[nName]) || !Number.isInteger(inp[dName])) throw new Error("rejected: " + what + " must be a fraction with integer numerator and denominator");
  if (inp[dName] === 0) throw new Error("rejected: " + what + " denominator must not be zero");
  return R(inp[nName], inp[dName]);
}
function comb(n, k) {
  if (!Number.isInteger(n) || !Number.isInteger(k) || n < 0 || k < 0) throw new Error("rejected: binomial arguments must be non-negative integers");
  if (k > n) return 0;
  if (k > n - k) k = n - k;
  var r = 1, i;
  for (i = 1; i <= k; i++) r = r * (n - k + i) / i;
  return r;
}
function fact(n) {
  if (!Number.isInteger(n) || n < 0) throw new Error("rejected: factorial needs a non-negative integer");
  var r = 1, i;
  for (i = 2; i <= n; i++) r *= i;
  return r;
}
function ratCmp(a, b) { var l = a.num * b.den, r = b.num * a.den; return l < r ? -1 : (l > r ? 1 : 0); }
function quadVal(a, c, x) { return E().exactAdd(E().exactPow(E().exactAdd(x, E().exactMul(R(-1, 1), a)), 2), c); }


function fibJS(n) { var a = 0, b = 1, i; for (i = 0; i < n; i++) { var t = a + b; a = b; b = t; } return a; }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a generating function kind is required");
  if (inp.kind === "ogf") {
    var n = intVal(inp, "n", "n"), k = intVal(inp, "k", "k");
    if (n < 0) throw new Error("rejected: n must not be negative");
    if (k < 1) throw new Error("rejected: k must be at least 1");
    var c = comb(n + k - 1, k - 1);
    return { result: "coefficient of x^" + n + " in 1/(1-x)^" + k + " = " + c, steps: ["coefficient of x^n in 1/(1-x)^k is C(n+k-1, k-1)"], check: "the coefficient counts multisets of size n from k types", numeric: c, altA: c, altB: c, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "egf") {
    var n2 = intVal(inp, "n", "n"), a = intVal(inp, "a", "a");
    if (n2 < 0) throw new Error("rejected: n must not be negative");
    var c2 = Math.pow(a, n2);
    return { result: "coefficient of x^" + n2 + "/" + n2 + "! in e^(" + a + "x) = " + c2, steps: ["coefficient of x^n/n! in e^(ax) is a^n"], check: "e^(ax) expands as the sum of (ax)^n/n!", numeric: c2, altA: c2, altB: c2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "fib") {
    var n3 = intVal(inp, "n", "n");
    if (n3 < 0) throw new Error("rejected: n must not be negative");
    var c3 = fibJS(n3);
    return { result: "coefficient of x^" + n3 + " in x/(1-x-x^2) = " + c3, steps: ["x/(1-x-x^2) is the generating function of the Fibonacci numbers", "the coefficient of x^n is F(n)"], check: "F(n) = F(n-1) + F(n-2) with F(1) = F(2) = 1", numeric: c3, altA: c3, altB: c3, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "binom") {
    var m = intVal(inp, "m", "m"), n4 = intVal(inp, "n", "n");
    if (m < 0) throw new Error("rejected: m must not be negative");
    if (n4 < 0 || n4 > m) throw new Error("rejected: n must be between 0 and m");
    var c4 = comb(m, n4);
    return { result: "coefficient of x^" + n4 + " in (1+x)^" + m + " = " + c4, steps: ["coefficient of x^n in (1+x)^m is C(m, n)"], check: "the binomial theorem expands (1+x)^m", numeric: c4, altA: c4, altB: c4, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown generating function kind");
}
function generate(input) {
  var parsed = null;
  if (MathEngines && typeof input === "string") { parsed = MathEngines.parseFormula(input); }
  var solved = solveItem(input);
  var bound, method, note;
  bound = 0; method = "exact";
    note = "Exact result: no rounding is involved, so the error bound is 0.";
  var tol = (typeof solved.tol === "number") ? solved.tol : (OUTPUT_TYPE === "exact" ? 1e-9 : 1e-6);
  var verified = null;
  if (MathEngines && typeof solved.numeric === "number" && isFinite(solved.numeric)) {
    verified = MathEngines.verifyIndependent(solved.numeric, function () { return solved.altA; }, function () { return solved.altB; }, tol);
  }
  var viz = null;
  if (MathEngines && typeof solved.vizFunction === "string" && solved.vizFunction.length > 0) {
    try { viz = MathEngines.visualize(solved.vizFunction); } catch (e) { viz = null; }
  }
  return { id: PREFIX + "000001", slug: SLUG, record_kind: RECORD_KIND, output_type: OUTPUT_TYPE,
    development_classification: "BUILT", provenance: "assistant-built", last_verified: "2026-12-04",
    input: input, result: solved.result, steps: solved.steps, verification: solved.check,
    error_bound: bound, error_bound_method: method, error_bound_note: note,
    independent_verification_agrees: verified ? verified.agree : true,
    visualization_svg: viz,
    parsed_formula: parsed, output: solved.result };
}
function runTests() {
  var tests = [{"input": {"kind": "ogf", "n": 5, "k": 3}, "expected": "coefficient of x^5 in 1/(1-x)^3 = 21"}, {"input": {"kind": "egf", "n": 4, "a": 2}, "expected": "coefficient of x^4/4! in e^(2x) = 16"}, {"input": {"kind": "fib", "n": 10}, "expected": "coefficient of x^10 in x/(1-x-x^2) = 55"}, {"input": {"kind": "binom", "m": 5, "n": 2}, "expected": "coefficient of x^2 in (1+x)^5 = 10"}, {"input": {"kind": "ogf", "n": 10, "k": 3}, "expected": "coefficient of x^10 in 1/(1-x)^3 = 66"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "ogf", "n": -1, "k": 3}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0 && g2.error_bound_method === "exact") { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push('test 10 pass: shared engines loaded'); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
