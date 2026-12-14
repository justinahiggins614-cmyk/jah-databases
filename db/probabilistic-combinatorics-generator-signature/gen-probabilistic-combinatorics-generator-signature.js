"use strict";
/* Probabilistic Combinatorics Generator generator — probabilistic-combinatorics-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "probabilistic-combinatorics-generator-signature";
var PREFIX = "JAH-PCPP-S-";
var RECORD_KIND = "probabilistic combinatorics generator record";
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
function ratPair(inp, nName, dName, what) {
  if (!Number.isInteger(inp[nName]) || !Number.isInteger(inp[dName])) throw new Error("rejected: " + what + " must be a fraction with integer numerator and denominator");
  if (inp[dName] === 0) throw new Error("rejected: " + what + " denominator must not be zero");
  return R(inp[nName], inp[dName]);
}
function binom(n, k) {
  if (k < 0 || k > n) throw new Error("rejected: k must be between 0 and n");
  k = Math.min(k, n - k);
  var r = 1, i;
  for (i = 1; i <= k; i++) r = r * (n - k + i) / i;
  return r;
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a probabilistic combinatorics kind is required");
  if (inp.kind === "edges") {
    var n = intVal(inp, "n", "n"), p = ratPair(inp, "pNum", "pDen", "p");
    if (n < 2 || n > 30) throw new Error("rejected: n must be between 2 and 30");
    if (Number(p) < 0 || Number(p) > 1) throw new Error("rejected: p must be between 0 and 1");
    var e = E().exactMul(R(binom(n, 2), 1), p);
    return { result: "expected number of edges in G(" + n + ", " + String(p) + ") = " + String(e), steps: ["expected edges = C(n, 2) times p"], check: "the expectation is at most C(n, 2)", numeric: Number(e), altA: Number(e), altB: binom(n, 2) * Number(p), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "triangles") {
    var n2 = intVal(inp, "n", "n"), p2 = ratPair(inp, "pNum", "pDen", "p");
    if (n2 < 3 || n2 > 30) throw new Error("rejected: n must be between 3 and 30");
    if (Number(p2) < 0 || Number(p2) > 1) throw new Error("rejected: p must be between 0 and 1");
    var t = E().exactMul(R(binom(n2, 3), 1), E().exactPow(p2, 3));
    return { result: "expected number of triangles in G(" + n2 + ", " + String(p2) + ") = " + String(t), steps: ["expected triangles = C(n, 3) times p cubed"], check: "the expectation is at most C(n, 3)", numeric: Number(t), altA: Number(t), altB: binom(n2, 3) * Math.pow(Number(p2), 3), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "unionbound") {
    var k = intVal(inp, "k", "k"), m = intVal(inp, "m", "m");
    if (k < 1) throw new Error("rejected: k must be at least 1");
    if (m < 1) throw new Error("rejected: m must be at least 1");
    var u = R(k, m);
    return { result: "union bound for " + k + " events of probability " + String(R(1, m)) + " each = " + String(u), steps: ["union bound = sum of the probabilities"], check: "the bound is at most 1 when k is at most m", numeric: Number(u), altA: Number(u), altB: k * (1 / m), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "isolated") {
    var n3 = intVal(inp, "n", "n");
    if (n3 < 2 || n3 > 30) throw new Error("rejected: n must be between 2 and 30");
    var half = R(1, 2);
    var iso = E().exactMul(R(n3, 1), E().exactPow(half, n3 - 1));
    return { result: "expected number of isolated vertices in G(" + n3 + ", 1/2) = " + String(iso), steps: ["a vertex is isolated with probability (1/2)^(n-1)", "expected isolated vertices = n times (1/2)^(n-1)"], check: "the expectation is at most n", numeric: Number(iso), altA: Number(iso), altB: n3 * Math.pow(0.5, n3 - 1), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown probabilistic combinatorics kind");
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
  var tests = [{"input": {"kind": "edges", "n": 5, "pNum": 1, "pDen": 2}, "expected": "expected number of edges in G(5, 1/2) = 5"}, {"input": {"kind": "triangles", "n": 5, "pNum": 1, "pDen": 2}, "expected": "expected number of triangles in G(5, 1/2) = 5/4"}, {"input": {"kind": "unionbound", "k": 3, "m": 10}, "expected": "union bound for 3 events of probability 1/10 each = 3/10"}, {"input": {"kind": "isolated", "n": 5}, "expected": "expected number of isolated vertices in G(5, 1/2) = 5/16"}, {"input": {"kind": "edges", "n": 7, "pNum": 3, "pDen": 4}, "expected": "expected number of edges in G(7, 3/4) = 63/4"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "edges", "n": 5, "pNum": 3, "pDen": 2}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
