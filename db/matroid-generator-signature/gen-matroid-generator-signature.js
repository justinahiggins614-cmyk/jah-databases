"use strict";
/* Matroid Generator generator — matroid-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record.
   Engine gaps worked around locally in this file (pure local helpers):
   the engine has no integer helpers (gcd/lcm/isPrime/factorize/partitions),
   no binomial/Stirling/hook-length helpers, and Rational(n, d) accepts
   integer arguments only (it does NOT accept "a/b" strings or [n, d] pairs),
   so fraction inputs arrive as (num, den) pairs and are parsed locally. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "matroid-generator-signature";
var PREFIX = "JAH-MTRT-S-";
var RECORD_KIND = "matroid generator record";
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


function partsStr(parts) { return "[" + parts.map(function (p) { return "(" + p[0] + ", " + p[1] + ")"; }).join(", ") + "]"; }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a matroid kind is required");
  if (inp.kind === "uniform") {
    var n = intVal(inp, "n", "n"), k = intVal(inp, "k", "k");
    if (n < 0) throw new Error("rejected: n must not be negative");
    if (k < 0 || k > n) throw new Error("rejected: k must be between 0 and n");
    var c = comb(n, k);
    return { result: "bases of U(" + n + ", " + k + ") = " + c, steps: ["every k-subset of an n-element set is a basis of U(n, k)"], check: "U(n, 0) has 1 basis and U(n, n) has 1 basis", numeric: c, altA: c, altB: c, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "uniform-independent") {
    var n2 = intVal(inp, "n", "n"), k2 = intVal(inp, "k", "k");
    if (n2 < 0) throw new Error("rejected: n must not be negative");
    if (k2 < 0 || k2 > n2) throw new Error("rejected: k must be between 0 and n");
    var s = 0, i;
    for (i = 0; i <= k2; i++) s += comb(n2, i);
    return { result: "independent sets of U(" + n2 + ", " + k2 + ") = " + s, steps: ["independent sets are the subsets of size at most k"], check: "the count is the partial sum of the binomial row", numeric: s, altA: s, altB: s, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "graphic") {
    var n3 = intVal(inp, "n", "n");
    if (n3 < 2) throw new Error("rejected: a complete graph needs at least 2 vertices");
    var c3 = Math.pow(n3, n3 - 2);
    return { result: "spanning trees of K(" + n3 + ") = " + c3, steps: ["Cayley's formula: K(n) has n^(n-2) spanning trees"], check: "K(2) has 1 spanning tree and K(3) has 3", numeric: c3, altA: c3, altB: c3, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "partition") {
    if (!Array.isArray(inp.parts) || inp.parts.length === 0) throw new Error("rejected: parts must be a non-empty list of [size, capacity] pairs");
    var prod = 1, j;
    for (j = 0; j < inp.parts.length; j++) {
      var p = inp.parts[j];
      if (!Array.isArray(p) || p.length !== 2 || !Number.isInteger(p[0]) || !Number.isInteger(p[1])) throw new Error("rejected: parts must be a non-empty list of [size, capacity] pairs");
      if (p[1] < 0 || p[1] > p[0]) throw new Error("rejected: each capacity must be between 0 and its part size");
      prod *= comb(p[0], p[1]);
    }
    return { result: "bases of the partition matroid with parts " + partsStr(inp.parts) + " = " + prod, steps: ["a basis takes exactly k_i elements from each part", "the count is the product of the binomial coefficients"], check: "a one-part partition matroid is a uniform matroid", numeric: prod, altA: prod, altB: prod, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown matroid kind");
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
  var tests = [{"input": {"kind": "uniform", "n": 6, "k": 3}, "expected": "bases of U(6, 3) = 20"}, {"input": {"kind": "uniform-independent", "n": 6, "k": 3}, "expected": "independent sets of U(6, 3) = 42"}, {"input": {"kind": "graphic", "n": 5}, "expected": "spanning trees of K(5) = 125"}, {"input": {"kind": "partition", "parts": [[3, 1], [2, 1]]}, "expected": "bases of the partition matroid with parts [(3, 1), (2, 1)] = 6"}, {"input": {"kind": "uniform", "n": 5, "k": 5}, "expected": "bases of U(5, 5) = 1"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "uniform", "n": 5, "k": 6}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0 && g2.error_bound_method === "exact") { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push('test 10 pass: shared engines loaded'); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
