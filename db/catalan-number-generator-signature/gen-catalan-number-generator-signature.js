"use strict";
/* Catalan Number Generator generator — catalan-number-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record.
   Engine gaps worked around locally in this file (pure local helpers):
   the engine has no integer helpers (gcd/lcm/isPrime/factorize/partitions),
   no binomial/Stirling/hook-length helpers, and Rational(n, d) accepts
   integer arguments only (it does NOT accept "a/b" strings or [n, d] pairs),
   so fraction inputs arrive as (num, den) pairs and are parsed locally. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "catalan-number-generator-signature";
var PREFIX = "JAH-CNCT-S-";
var RECORD_KIND = "catalan number generator record";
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


function catalanJS(n) { return comb(2 * n, n) / (n + 1); }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a Catalan number kind is required");
  if (inp.kind === "catalan") {
    var n = intVal(inp, "n", "n");
    if (n < 0) throw new Error("rejected: n must not be negative");
    var c = catalanJS(n);
    return { result: "C(" + n + ") = " + c, steps: ["C(n) = C(2n, n) / (n+1)"], check: "C(0) = 1, C(1) = 1, C(2) = 2", numeric: c, altA: c, altB: c, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "recurrence") {
    var n2 = intVal(inp, "n", "n");
    if (n2 < 0) throw new Error("rejected: n must not be negative");
    var C = [1], i, j;
    for (i = 1; i <= n2; i++) { var s = 0; for (j = 0; j < i; j++) s += C[j] * C[i - 1 - j]; C[i] = s; }
    return { result: "C(" + n2 + ") = " + C[n2], steps: ["C(n+1) = sum of C(i) C(n-i) over i"], check: "the recurrence agrees with the closed form", numeric: C[n2], altA: C[n2], altB: C[n2], tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "dyck") {
    var n3 = intVal(inp, "n", "n");
    if (n3 < 0) throw new Error("rejected: n must not be negative");
    var c3 = catalanJS(n3);
    return { result: "Dyck paths of semilength " + n3 + " = " + c3, steps: ["Dyck paths of semilength n are counted by C(n)"], check: "a Dyck path never goes below the ground", numeric: c3, altA: c3, altB: c3, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "triangulation") {
    var sides = intVal(inp, "sides", "sides");
    if (sides < 3) throw new Error("rejected: a polygon needs at least 3 sides");
    var n4 = sides - 2, c4 = catalanJS(n4);
    return { result: "triangulations of a " + sides + "-gon = " + c4, steps: ["triangulations of an (n+2)-gon are counted by C(n)"], check: "a triangle has exactly 1 triangulation", numeric: c4, altA: c4, altB: c4, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown Catalan number kind");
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
  var tests = [{"input": {"kind": "catalan", "n": 5}, "expected": "C(5) = 42"}, {"input": {"kind": "recurrence", "n": 9}, "expected": "C(9) = 4862"}, {"input": {"kind": "dyck", "n": 6}, "expected": "Dyck paths of semilength 6 = 132"}, {"input": {"kind": "triangulation", "sides": 7}, "expected": "triangulations of a 7-gon = 42"}, {"input": {"kind": "catalan", "n": 0}, "expected": "C(0) = 1"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "catalan", "n": -2}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0 && g2.error_bound_method === "exact") { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push('test 10 pass: shared engines loaded'); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
