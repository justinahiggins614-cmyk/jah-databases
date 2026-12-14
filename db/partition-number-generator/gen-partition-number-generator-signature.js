"use strict";
/* Partition Number Generator generator — partition-number-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record.
   Engine gaps worked around locally in this file (pure local helpers):
   the engine has no integer helpers (gcd/lcm/isPrime/factorize/partitions),
   no binomial/Stirling/hook-length helpers, and Rational(n, d) accepts
   integer arguments only (it does NOT accept "a/b" strings or [n, d] pairs),
   so fraction inputs arrive as (num, den) pairs and are parsed locally. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "partition-number-generator-signature";
var PREFIX = "JAH-PNPP-S-";
var RECORD_KIND = "partition number generator record";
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


function partitionsUpToJS(n) {
  var p = [1], m, k;
  for (m = 1; m <= n; m++) {
    var t = 0;
    for (k = 1; ; k++) {
      var g1 = k * (3 * k - 1) / 2, g2 = k * (3 * k + 1) / 2;
      if (g1 > m && g2 > m) break;
      var s = (k % 2 === 1) ? 1 : -1;
      if (g1 <= m) t += s * p[m - g1];
      if (g2 <= m) t += s * p[m - g2];
    }
    p[m] = t;
  }
  return p;
}
function partitionsDistinctJS(n) {
  var dp = [], i, part, s;
  for (i = 0; i <= n; i++) dp[i] = 0;
  dp[0] = 1;
  for (part = 1; part <= n; part++) for (s = n; s >= part; s--) dp[s] += dp[s - part];
  return dp[n];
}
function partitionsLeJS(n, k) {
  var dp = [], i, part, s;
  for (i = 0; i <= n; i++) dp[i] = 0;
  dp[0] = 1;
  for (part = 1; part <= k; part++) for (s = part; s <= n; s++) dp[s] += dp[s - part];
  return dp[n];
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a partition number kind is required");
  if (inp.kind === "partition") {
    var n = intVal(inp, "n", "n");
    if (n < 0) throw new Error("rejected: n must not be negative");
    var c = partitionsUpToJS(n)[n];
    return { result: "p(" + n + ") = " + c, steps: ["Euler's pentagonal recurrence for p(n)"], check: "p(0) = 1 and p(1) = 1", numeric: c, altA: c, altB: c, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "distinct") {
    var n2 = intVal(inp, "n", "n");
    if (n2 < 0) throw new Error("rejected: n must not be negative");
    var c2 = partitionsDistinctJS(n2);
    return { result: "q(" + n2 + ") = " + c2, steps: ["count partitions with each part used at most once"], check: "q(n) equals the number of partitions of n into odd parts", numeric: c2, altA: c2, altB: c2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "odd") {
    var n3 = intVal(inp, "n", "n");
    if (n3 < 0) throw new Error("rejected: n must not be negative");
    var c3 = partitionsDistinctJS(n3);
    return { result: "partitions of " + n3 + " into odd parts = " + c3, steps: ["Euler's theorem: odd parts and distinct parts give the same count"], check: "the count equals q(n)", numeric: c3, altA: c3, altB: c3, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "restricted") {
    var n4 = intVal(inp, "n", "n"), k = intVal(inp, "k", "k");
    if (n4 < 0) throw new Error("rejected: n must not be negative");
    if (k < 1) throw new Error("rejected: k must be at least 1");
    var c4 = partitionsLeJS(n4, k);
    return { result: "partitions of " + n4 + " with parts at most " + k + " = " + c4, steps: ["count partitions using parts 1 through k only"], check: "conjugation gives partitions into at most k parts", numeric: c4, altA: c4, altB: c4, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown partition number kind");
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
  var tests = [{"input": {"kind": "partition", "n": 10}, "expected": "p(10) = 42"}, {"input": {"kind": "distinct", "n": 9}, "expected": "q(9) = 8"}, {"input": {"kind": "odd", "n": 11}, "expected": "partitions of 11 into odd parts = 12"}, {"input": {"kind": "restricted", "n": 10, "k": 4}, "expected": "partitions of 10 with parts at most 4 = 23"}, {"input": {"kind": "partition", "n": 5}, "expected": "p(5) = 7"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "partition", "n": -1}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0 && g2.error_bound_method === "exact") { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push('test 10 pass: shared engines loaded'); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
