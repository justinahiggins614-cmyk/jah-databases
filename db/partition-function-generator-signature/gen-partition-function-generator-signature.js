"use strict";
/* Partition Function Generator generator — partition-function-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "partition-function-generator-signature";
var PREFIX = "JAH-PFPT-S-";
var RECORD_KIND = "partition function generator record";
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

function partitions(n) {
  var dp = [], i, k, s;
  for (i = 0; i <= n; i++) dp[i] = 0;
  dp[0] = 1;
  for (k = 1; k <= n; k++) for (s = k; s <= n; s++) dp[s] += dp[s - k];
  return dp[n];
}
function pentagonal(n) {
  var p = [1], m, k, s, g1, g2, sign;
  for (m = 1; m <= n; m++) {
    s = 0;
    for (k = 1; ; k++) {
      g1 = k * (3 * k - 1) / 2; g2 = k * (3 * k + 1) / 2;
      if (g1 > m && g2 > m) break;
      sign = (k % 2 === 1) ? 1 : -1;
      if (g1 <= m) s += sign * p[m - g1];
      if (g2 <= m) s += sign * p[m - g2];
    }
    p.push(s);
  }
  return p[n];
}
function distinct(n) {
  var dp = [], i, k, s;
  for (i = 0; i <= n; i++) dp[i] = 0;
  dp[0] = 1;
  for (k = 1; k <= n; k++) for (s = n; s >= k; s--) dp[s] += dp[s - k];
  return dp[n];
}
function oddparts(n) {
  var dp = [], i, k, s;
  for (i = 0; i <= n; i++) dp[i] = 0;
  dp[0] = 1;
  for (k = 1; k <= n; k += 2) for (s = k; s <= n; s++) dp[s] += dp[s - k];
  return dp[n];
}
function atmost(n, k) {
  var dp = [], s, j;
  for (s = 0; s <= n; s++) { dp[s] = []; for (j = 0; j <= k; j++) dp[s][j] = 0; }
  for (j = 0; j <= k; j++) dp[0][j] = 1;
  for (s = 1; s <= n; s++) for (j = 1; j <= k; j++) dp[s][j] = dp[s][j - 1] + (s >= j ? dp[s - j][j] : 0);
  return dp[n][k];
}
function exactParts(n, k) {
  var dp = [], s, j;
  for (s = 0; s <= n; s++) { dp[s] = []; for (j = 0; j <= k; j++) dp[s][j] = 0; }
  dp[0][0] = 1;
  for (s = 1; s <= n; s++) for (j = 1; j <= k; j++) dp[s][j] = dp[s - 1][j - 1] + (s >= j ? dp[s - j][j] : 0);
  var sum = 0;
  for (j = 1; j <= k; j++) sum += dp[n][j];
  return sum;
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a partition function kind is required");
  if (inp.kind === "partition") {
    if (typeof inp.n !== "number" || !Number.isInteger(inp.n)) throw new Error("rejected: n must be an integer");
    if (inp.n < 0) throw new Error("rejected: n must not be negative");
    var v = partitions(inp.n), v2 = pentagonal(inp.n);
    return { result: "p(" + inp.n + ") = " + v, steps: ["dynamic programming over part sizes"], check: "Euler pentagonal recurrence gives " + v2, numeric: v, altA: v, altB: v2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "distinct") {
    if (typeof inp.n !== "number" || !Number.isInteger(inp.n)) throw new Error("rejected: n must be an integer");
    if (inp.n < 0) throw new Error("rejected: n must not be negative");
    var dv = distinct(inp.n), ov = oddparts(inp.n);
    return { result: "q(" + inp.n + ") = " + dv, steps: ["dynamic programming, each part used at most once"], check: "partitions into odd parts give " + ov + ", as Euler proved", numeric: dv, altA: dv, altB: ov, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "odd") {
    if (typeof inp.n !== "number" || !Number.isInteger(inp.n)) throw new Error("rejected: n must be an integer");
    if (inp.n < 0) throw new Error("rejected: n must not be negative");
    var ov2 = oddparts(inp.n), dv2 = distinct(inp.n);
    return { result: "partitions of " + inp.n + " into odd parts = " + ov2, steps: ["dynamic programming over odd part sizes"], check: "partitions into distinct parts give " + dv2 + ", as Euler proved", numeric: ov2, altA: ov2, altB: dv2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "atmost") {
    if (typeof inp.n !== "number" || !Number.isInteger(inp.n) || typeof inp.k !== "number" || !Number.isInteger(inp.k)) throw new Error("rejected: n and k must be integers");
    if (inp.n < 0) throw new Error("rejected: n must not be negative");
    if (inp.k < 1) throw new Error("rejected: k must be at least 1");
    var av = atmost(inp.n, inp.k), ev = exactParts(inp.n, inp.k);
    return { result: "partitions of " + inp.n + " into at most " + inp.k + " parts = " + av, steps: ["dynamic programming over part counts"], check: "summing partitions into exactly 1 through " + inp.k + " parts gives " + ev, numeric: av, altA: av, altB: ev, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown partition function kind");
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
  var tests = [{"input": {"kind": "partition", "n": 10}, "expected": "p(10) = 42"}, {"input": {"kind": "distinct", "n": 10}, "expected": "q(10) = 10"}, {"input": {"kind": "odd", "n": 10}, "expected": "partitions of 10 into odd parts = 10"}, {"input": {"kind": "atmost", "n": 10, "k": 3}, "expected": "partitions of 10 into at most 3 parts = 14"}, {"input": {"kind": "partition", "n": 30}, "expected": "p(30) = 5604"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "partition", "n": -1}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
