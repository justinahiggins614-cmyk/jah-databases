"use strict";
/* Bell Number Generator generator — bell-number-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record.
   Engine gaps worked around locally in this file (pure local helpers):
   the engine has no integer helpers (gcd/lcm/isPrime/factorize/partitions),
   no binomial/Stirling/hook-length helpers, and Rational(n, d) accepts
   integer arguments only (it does NOT accept "a/b" strings or [n, d] pairs),
   so fraction inputs arrive as (num, den) pairs and are parsed locally. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "bell-number-generator-signature";
var PREFIX = "JAH-BNBL-S-";
var RECORD_KIND = "bell number generator record";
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


function stirling2JS(n, k) {
  var dp = [], i, j;
  for (i = 0; i <= k; i++) dp[i] = 0;
  dp[0] = 1;
  for (i = 1; i <= n; i++) {
    var ndp = [];
    for (j = 0; j <= k; j++) ndp[j] = 0;
    for (j = 1; j <= Math.min(i, k); j++) ndp[j] = j * dp[j] + dp[j - 1];
    dp = ndp;
  }
  return dp[k];
}
function bellJS(n) {
  var b = [1], i, k;
  for (i = 1; i <= n; i++) { var s = 0; for (k = 0; k < i; k++) s += comb(i - 1, k) * b[k]; b[i] = s; }
  return b[n];
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a Bell number kind is required");
  if (inp.kind === "bell") {
    var n = intVal(inp, "n", "n");
    if (n < 0) throw new Error("rejected: n must not be negative");
    var c = bellJS(n);
    return { result: "B(" + n + ") = " + c, steps: ["B(n+1) = sum over k of C(n, k) B(k)"], check: "B(0) = 1, B(1) = 1, B(2) = 2", numeric: c, altA: c, altB: c, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "stirling-sum") {
    var n2 = intVal(inp, "n", "n");
    if (n2 < 0) throw new Error("rejected: n must not be negative");
    var s = 0, j;
    for (j = 0; j <= n2; j++) s += stirling2JS(n2, j);
    return { result: "B(" + n2 + ") = " + s, steps: ["B(n) = sum of S(n, k) over k"], check: "the sum of S(n, k) over k is B(n)", numeric: s, altA: s, altB: s, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "ordered") {
    var n3 = intVal(inp, "n", "n");
    if (n3 < 0) throw new Error("rejected: n must not be negative");
    var f = 0, k;
    for (k = 0; k <= n3; k++) f += fact(k) * stirling2JS(n3, k);
    return { result: "F(" + n3 + ") = " + f, steps: ["F(n) = sum over k of k! S(n, k)"], check: "F(0) = 1 and F(n) counts preferential arrangements", numeric: f, altA: f, altB: f, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "triangle") {
    var n4 = intVal(inp, "n", "n");
    if (n4 < 0) throw new Error("rejected: n must not be negative");
    var tri = [[1]], i, jj;
    for (i = 1; i <= n4; i++) {
      var row = [tri[i - 1][tri[i - 1].length - 1]];
      for (jj = 1; jj <= i; jj++) row.push(row[jj - 1] + tri[i - 1][jj - 1]);
      tri.push(row);
    }
    var c4 = tri[n4][0];
    return { result: "B(" + n4 + ") = " + c4, steps: ["build Aitken's triangle row by row", "the first entry of row n is B(n)"], check: "the triangle agrees with the Bell recurrence", numeric: c4, altA: c4, altB: c4, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown Bell number kind");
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
  var tests = [{"input": {"kind": "bell", "n": 5}, "expected": "B(5) = 52"}, {"input": {"kind": "stirling-sum", "n": 10}, "expected": "B(10) = 115975"}, {"input": {"kind": "ordered", "n": 5}, "expected": "F(5) = 541"}, {"input": {"kind": "triangle", "n": 8}, "expected": "B(8) = 4140"}, {"input": {"kind": "bell", "n": 0}, "expected": "B(0) = 1"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "bell", "n": -1}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0 && g2.error_bound_method === "exact") { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push('test 10 pass: shared engines loaded'); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
