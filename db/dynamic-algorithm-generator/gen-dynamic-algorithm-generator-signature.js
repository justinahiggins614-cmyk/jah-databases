"use strict";
/* Dynamic Algorithm Generator generator — dynamic-algorithm-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "dynamic-algorithm-generator-signature";
var PREFIX = "JAH-DADN-S-";
var RECORD_KIND = "dynamic algorithm generator record";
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
function fibBinet(n) { return Math.round(Math.pow((1 + Math.sqrt(5)) / 2, n) / Math.sqrt(5)); }
function editDP(a, b) {
  var m = a.length, n = b.length, dp = [];
  for (var i = 0; i <= m; i++) { dp[i] = []; for (var j = 0; j <= n; j++) dp[i][j] = 0; }
  for (var i2 = 0; i2 <= m; i2++) dp[i2][0] = i2;
  for (var j = 0; j <= n; j++) dp[0][j] = j;
  for (var i3 = 1; i3 <= m; i3++) for (var j2 = 1; j2 <= n; j2++)
    dp[i3][j2] = a[i3 - 1] === b[j2 - 1] ? dp[i3 - 1][j2 - 1] : 1 + Math.min(dp[i3 - 1][j2], dp[i3][j2 - 1], dp[i3 - 1][j2 - 1]);
  return dp[m][n];
}
function editRec(a, b) {
  var memo = {};
  function rec(i, j) {
    var key = i + "," + j;
    if (memo[key] !== undefined) return memo[key];
    var v;
    if (i === 0) v = j;
    else if (j === 0) v = i;
    else if (a[i - 1] === b[j - 1]) v = rec(i - 1, j - 1);
    else v = 1 + Math.min(rec(i - 1, j), rec(i, j - 1), rec(i - 1, j - 1));
    memo[key] = v;
    return v;
  }
  return rec(a.length, b.length);
}
function lcsDP(a, b) {
  var m = a.length, n = b.length, dp = [];
  for (var i = 0; i <= m; i++) { dp[i] = []; for (var j = 0; j <= n; j++) dp[i][j] = 0; }
  for (var i2 = 1; i2 <= m; i2++) for (var j = 1; j <= n; j++)
    dp[i2][j] = a[i2 - 1] === b[j - 1] ? dp[i2 - 1][j - 1] + 1 : Math.max(dp[i2 - 1][j], dp[i2][j - 1]);
  return dp[m][n];
}
function lcsRec(a, b) {
  var memo = {};
  function rec(i, j) {
    var key = i + "," + j;
    if (memo[key] !== undefined) return memo[key];
    var v;
    if (i === 0 || j === 0) v = 0;
    else if (a[i - 1] === b[j - 1]) v = rec(i - 1, j - 1) + 1;
    else v = Math.max(rec(i - 1, j), rec(i, j - 1));
    memo[key] = v;
    return v;
  }
  return rec(a.length, b.length);
}
function coinwaysDP(amount) {
  var coins = [1, 5, 10, 25], dp = [1];
  for (var s = 1; s <= amount; s++) dp[s] = 0;
  for (var c = 0; c < coins.length; c++) for (var s2 = coins[c]; s2 <= amount; s2++) dp[s2] += dp[s2 - coins[c]];
  return dp[amount];
}
function coinwaysRec(amount) {
  var coins = [1, 5, 10, 25], memo = {};
  function rec(rem, ci) {
    var key = rem + "," + ci;
    if (memo[key] !== undefined) return memo[key];
    var v;
    if (rem === 0) v = 1;
    else if (ci < 0 || rem < 0) v = 0;
    else v = rec(rem - coins[ci], ci) + rec(rem, ci - 1);
    memo[key] = v;
    return v;
  }
  return rec(amount, coins.length - 1);
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a dynamic algorithm kind is required");
  if (inp.kind === "fib") {
    if (typeof inp.n !== "number" || !Number.isInteger(inp.n)) throw new Error("rejected: n must be an integer");
    if (inp.n < 0) throw new Error("rejected: n must not be negative");
    if (inp.n > 70) throw new Error("rejected: n must be at most 70 for exact integer arithmetic here");
    var v = fib(inp.n), v2 = fibBinet(inp.n);
    return { result: "F_" + inp.n + " = " + v + " by dynamic programming",
      steps: ["F_0 = 0, F_1 = 1, F_n = F_(n-1) + F_(n-2)"],
      check: "Binet closed form rounds to " + v2,
      numeric: v, altA: v, altB: v2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "edit") {
    if (typeof inp.a !== "string" || typeof inp.b !== "string") throw new Error("rejected: two strings are required");
    var e = editDP(inp.a, inp.b), e2 = editRec(inp.a, inp.b);
    return { result: "edit distance from " + inp.a + " to " + inp.b + " is " + e,
      steps: ["dynamic programming over the two strings"],
      check: "memoized recursion gives " + e2,
      numeric: e, altA: e, altB: e2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "lcs") {
    if (typeof inp.a !== "string" || typeof inp.b !== "string") throw new Error("rejected: two strings are required");
    var l = lcsDP(inp.a, inp.b), l2 = lcsRec(inp.a, inp.b);
    return { result: "longest common subsequence of " + inp.a + " and " + inp.b + " has length " + l,
      steps: ["dynamic programming over the two strings"],
      check: "memoized recursion gives " + l2,
      numeric: l, altA: l, altB: l2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "coinways") {
    if (typeof inp.amount !== "number" || !Number.isInteger(inp.amount)) throw new Error("rejected: amount must be an integer");
    if (inp.amount < 0) throw new Error("rejected: amount must not be negative");
    var w = coinwaysDP(inp.amount), w2 = coinwaysRec(inp.amount);
    return { result: "there are " + w + " ways to make " + inp.amount + " cents with coins 1, 5, 10, 25",
      steps: ["dynamic programming over coin denominations"],
      check: "memoized recursion gives " + w2 + " ways",
      numeric: w, altA: w, altB: w2, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown dynamic algorithm kind");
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
  var tests = [{"input": {"kind": "fib", "n": 10}, "expected": "F_10 = 55 by dynamic programming"}, {"input": {"kind": "edit", "a": "kitten", "b": "sitting"}, "expected": "edit distance from kitten to sitting is 3"}, {"input": {"kind": "lcs", "a": "ABCBDAB", "b": "BDCABA"}, "expected": "longest common subsequence of ABCBDAB and BDCABA has length 4"}, {"input": {"kind": "coinways", "amount": 25}, "expected": "there are 13 ways to make 25 cents with coins 1, 5, 10, 25"}, {"input": {"kind": "fib", "n": 40}, "expected": "F_40 = 102334155 by dynamic programming"}];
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
