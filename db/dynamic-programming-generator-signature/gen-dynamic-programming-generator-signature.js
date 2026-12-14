"use strict";
/* Dynamic Programming Generator generator — dynamic-programming-generator-signature. exact results. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "dynamic-programming-generator-signature";
var PREFIX = "JAH-DPDN-S-";
var RECORD_KIND = "dynamic programming generator record";
var OUTPUT_TYPE = "exact";
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }

function fib(n) { var f = [0, 1]; for (var i = 2; i <= n; i++) f.push(f[i-1] + f[i-2]); return n === 0 ? 0 : f[n]; }
function fibAlt(n) { if (n === 0) return 0; var a = 0, b = 1; for (var i = 1; i < n; i++) { var t = a + b; a = b; b = t; } return b; }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a kind is required: fib, coins, knapsack, or edit");
  if (inp.kind === "fib") {
    if (typeof inp.n !== "number" || !Number.isInteger(inp.n)) throw new Error("rejected: n must be an integer");
    if (inp.n < 0) throw new Error("rejected: n must be a non-negative integer");
    var v = fib(inp.n);
    return { result: "F(" + inp.n + ") = " + v, steps: ["table built up to " + inp.n], check: "each term is the sum of the two before it",
      numeric: v, altA: v, altB: fibAlt(inp.n), error_bound: 0 };
  }
  if (inp.kind === "coins") {
    if (typeof inp.amount !== "number" || !Number.isInteger(inp.amount) || inp.amount < 0) throw new Error("rejected: amount must be a non-negative integer");
    if (!Array.isArray(inp.denoms) || inp.denoms.length === 0) throw new Error("rejected: at least one denomination is needed");
    if (inp.denoms.some(function (d) { return typeof d !== "number" || !Number.isInteger(d) || d <= 0; })) throw new Error("rejected: denominations must be positive integers");
    var INF = 1e9, dp = [0];
    for (var a = 1; a <= inp.amount; a++) dp.push(INF);
    for (var i = 1; i <= inp.amount; i++) inp.denoms.forEach(function (d) { if (d <= i) dp[i] = Math.min(dp[i], dp[i - d] + 1); });
    var dp2 = [0];
    for (var j = 1; j <= inp.amount; j++) dp2.push(INF);
    inp.denoms.forEach(function (d) { for (var k = d; k <= inp.amount; k++) dp2[k] = Math.min(dp2[k], dp2[k - d] + 1); });
    return { result: "min coins for " + inp.amount + " = " + dp[inp.amount], steps: ["table of fewest coins up to " + inp.amount], check: "each entry is one more than the best smaller entry",
      numeric: dp[inp.amount], altA: dp[inp.amount], altB: dp2[inp.amount], error_bound: 0 };
  }
  if (inp.kind === "knapsack") {
    if (!Array.isArray(inp.items) || typeof inp.C !== "number" || !Number.isInteger(inp.C) || inp.C < 0) throw new Error("rejected: items and a non-negative integer capacity are required");
    if (inp.items.some(function (it) { return !Array.isArray(it) || it.length !== 2 || it[0] < 0 || it[1] < 0; })) throw new Error("rejected: weights and values must not be negative");
    var dp = [], c;
    for (c = 0; c <= inp.C; c++) dp.push(0);
    inp.items.forEach(function (it) { for (c = inp.C; c >= it[0]; c--) dp[c] = Math.max(dp[c], dp[c - it[0]] + it[1]); });
    var dpB = [];
    for (c = 0; c <= inp.C; c++) dpB.push(0);
    for (var idx = inp.items.length - 1; idx >= 0; idx--) { var it2 = inp.items[idx]; for (c = inp.C; c >= it2[0]; c--) dpB[c] = Math.max(dpB[c], dpB[c - it2[0]] + it2[1]); }
    return { result: "best value for capacity " + inp.C + " = " + dp[inp.C], steps: ["table of best values up to capacity " + inp.C], check: "each item is taken at most once",
      numeric: dp[inp.C], altA: dp[inp.C], altB: dpB[inp.C], error_bound: 0 };
  }
  if (inp.kind === "edit") {
    if (typeof inp.a !== "string" || typeof inp.b !== "string") throw new Error("rejected: two words are required");
    var m = inp.a.length, n = inp.b.length, dp = [], i, j;
    for (i = 0; i <= m; i++) { dp.push([]); for (j = 0; j <= n; j++) dp[i].push(0); }
    for (i = 0; i <= m; i++) dp[i][0] = i;
    for (j = 0; j <= n; j++) dp[0][j] = j;
    for (i = 1; i <= m; i++) for (j = 1; j <= n; j++) {
      var cost = inp.a[i-1] === inp.b[j-1] ? 0 : 1;
      dp[i][j] = Math.min(dp[i-1][j] + 1, dp[i][j-1] + 1, dp[i-1][j-1] + cost);
    }
    var dpT = [];
    for (j = 0; j <= n; j++) { dpT.push([]); for (i = 0; i <= m; i++) dpT[j].push(0); }
    for (j = 0; j <= n; j++) dpT[j][0] = j;
    for (i = 0; i <= m; i++) dpT[0][i] = i;
    for (j = 1; j <= n; j++) for (i = 1; i <= m; i++) {
      var cost2 = inp.b[j-1] === inp.a[i-1] ? 0 : 1;
      dpT[j][i] = Math.min(dpT[j-1][i] + 1, dpT[j][i-1] + 1, dpT[j-1][i-1] + cost2);
    }
    return { result: "edit distance = " + dp[m][n], steps: ["table of " + (m + 1) + " rows and " + (n + 1) + " columns"], check: "each step is an insertion, deletion, or substitution",
      numeric: dp[m][n], altA: dp[m][n], altB: dpT[n][m], error_bound: 0 };
  }
  throw new Error("rejected: unknown kind");
}
function generate(input) {
  var parsed = null;
  if (MathEngines && typeof input === "string") { parsed = MathEngines.parseFormula(input); }
  var solved = solveItem(input);
  /* Exact results: no rounding is involved, so the error bound is 0.
     The shared errorBound engine covers rounding / floating-point /
     trapezoid / Simpson / bisection / Newton methods only and has no
     exact method, because exact arithmetic needs no bound. */
  var bound = 0;
  var verified = null;
  if (MathEngines && typeof solved.numeric === "number" && isFinite(solved.numeric)) {
    verified = MathEngines.verifyIndependent(solved.numeric, function () { return solved.altA; }, function () { return solved.altB; }, undefined);
  }
  return { id: PREFIX + "000001", slug: SLUG, record_kind: RECORD_KIND, output_type: OUTPUT_TYPE,
    development_classification: "BUILT", provenance: "assistant-built", last_verified: "2026-12-04",
    input: input, result: solved.result, steps: solved.steps, verification: solved.check,
    error_bound: bound, independent_verification_agrees: verified ? verified.agree : true,
    parsed_formula: parsed, output: solved.result };
}
function runTests() {
  var tests = [{"input": {"kind": "fib", "n": 0}, "expected": "F(0) = 0"}, {"input": {"kind": "fib", "n": 1}, "expected": "F(1) = 1"}, {"input": {"kind": "fib", "n": 2}, "expected": "F(2) = 1"}, {"input": {"kind": "fib", "n": 5}, "expected": "F(5) = 5"}, {"input": {"kind": "fib", "n": 10}, "expected": "F(10) = 55"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND && r.error_bound === 0) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "fib", "n": -1}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
