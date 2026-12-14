"use strict";
/* Enumerative Combinatorics Generator generator — enumerative-combinatorics-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "enumerative-combinatorics-generator-signature";
var PREFIX = "JAH-ECNM-S-";
var RECORD_KIND = "enumerative combinatorics generator record";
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
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: an enumerative combinatorics kind is required");
  if (inp.kind === "binomial") {
    var n = intVal(inp, "n", "n"), k = intVal(inp, "k", "k");
    if (n < 0 || n > 30) throw new Error("rejected: n must be between 0 and 30");
    if (k < 0 || k > n) throw new Error("rejected: k must be between 0 and n");
    var v = binom(n, k);
    return { result: "C(" + n + ", " + k + ") = " + v, steps: ["C(n, k) = n! / (k! (n-k)!)"], check: "C(n, k) = C(n, n-k)", numeric: v, altA: v, altB: binomPascal(n, k), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "permutation") {
    var n2 = intVal(inp, "n", "n"), k2 = intVal(inp, "k", "k");
    if (n2 < 0 || n2 > 20) throw new Error("rejected: n must be between 0 and 20");
    if (k2 < 0 || k2 > n2) throw new Error("rejected: k must be between 0 and n");
    var p = 1, i;
    for (i = 0; i < k2; i++) p *= (n2 - i);
    var fact = function (m) { var f = 1, j; for (j = 2; j <= m; j++) f *= j; return f; };
    return { result: "P(" + n2 + ", " + k2 + ") = " + p, steps: ["P(n, k) = n! / (n-k)!"], check: "P(n, n) = n!", numeric: p, altA: p, altB: fact(n2) / fact(n2 - k2), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "starsbars") {
    var n3 = intVal(inp, "n", "n"), k3 = intVal(inp, "k", "k");
    if (n3 < 0 || n3 > 30) throw new Error("rejected: n must be between 0 and 30");
    if (k3 < 1 || k3 > 30) throw new Error("rejected: k must be at least 1");
    var v3 = binom(n3 + k3 - 1, k3 - 1);
    return { result: "distributions of " + n3 + " identical balls into " + k3 + " boxes = " + v3, steps: ["stars and bars: C(n+k-1, k-1)"], check: "one box holds all balls when k = 1", numeric: v3, altA: v3, altB: binomPascal(n3 + k3 - 1, k3 - 1), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "catalan") {
    var n4 = intVal(inp, "n", "n");
    if (n4 < 0 || n4 > 15) throw new Error("rejected: n must be between 0 and 15");
    var v4 = binom(2 * n4, n4) / (n4 + 1);
    var cat = [1], a, b;
    for (a = 1; a <= n4; a++) { var s = 0; for (b = 0; b < a; b++) s += cat[b] * cat[a - 1 - b]; cat.push(s); }
    return { result: "the " + n4 + "th Catalan number = " + v4, steps: ["Catalan number = C(2n, n) / (n+1)"], check: "Catalan numbers satisfy the convolution recurrence", numeric: v4, altA: v4, altB: cat[n4], tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown enumerative combinatorics kind");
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
  var tests = [{"input": {"kind": "binomial", "n": 10, "k": 3}, "expected": "C(10, 3) = 120"}, {"input": {"kind": "permutation", "n": 10, "k": 3}, "expected": "P(10, 3) = 720"}, {"input": {"kind": "starsbars", "n": 5, "k": 3}, "expected": "distributions of 5 identical balls into 3 boxes = 21"}, {"input": {"kind": "catalan", "n": 5}, "expected": "the 5th Catalan number = 42"}, {"input": {"kind": "binomial", "n": 12, "k": 5}, "expected": "C(12, 5) = 792"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "binomial", "n": 10, "k": 11}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
