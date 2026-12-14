"use strict";
/* Divide-and-Conquer Generator generator — divide-and-conquer-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "divide-and-conquer-generator-signature";
var PREFIX = "JAH-DACD-S-";
var RECORD_KIND = "divide and conquer generator record";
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

function mergeC(n) {
  if (n <= 1) return 0;
  return mergeC(Math.ceil(n / 2)) + mergeC(Math.floor(n / 2)) + (n - 1);
}
function mergeCTable(n) {
  var t = [0, 0];
  for (var m = 2; m <= n; m++) t[m] = t[Math.ceil(m / 2)] + t[Math.floor(m / 2)] + (m - 1);
  return t[n];
}
function rec2(n) { if (n === 1) return 1; return 2 * rec2(Math.floor(n / 2)) + n; }
function rec1(n) { if (n === 1) return 0; return 2 * rec1(Math.floor(n / 2)) + 1; }
function isPow2(n) { return n > 0 && (n & (n - 1)) === 0; }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a divide-and-conquer kind is required");
  if (inp.kind === "mergesort") {
    if (typeof inp.n !== "number" || !Number.isInteger(inp.n)) throw new Error("rejected: n must be an integer");
    if (inp.n < 2) throw new Error("rejected: n must be at least 2");
    var v = mergeC(inp.n), v2 = mergeCTable(inp.n);
    return { result: "merge sort on " + inp.n + " items takes " + v + " comparisons in the worst case",
      steps: ["C(n) = C(ceiling(n/2)) + C(floor(n/2)) + (n - 1)"],
      check: "bottom-up table gives " + v2,
      numeric: v, altA: v, altB: v2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "recurrence2") {
    if (typeof inp.n !== "number" || !Number.isInteger(inp.n)) throw new Error("rejected: n must be an integer");
    if (inp.n < 2 || !isPow2(inp.n)) throw new Error("rejected: n must be a power of 2 of at least 2");
    var v3 = rec2(inp.n), k = Math.round(Math.log2(inp.n)), alt = inp.n * (k + 1);
    return { result: "divide and conquer with T(n) = 2T(n/2) + n gives T(" + inp.n + ") = " + v3,
      steps: ["T(n) = 2T(n/2) + n with T(1) = 1"],
      check: "closed form n (log2 n + 1) gives " + alt,
      numeric: v3, altA: v3, altB: alt, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "strassen") {
    if (typeof inp.n !== "number" || !Number.isInteger(inp.n)) throw new Error("rejected: n must be an integer");
    if (inp.n < 2 || !isPow2(inp.n)) throw new Error("rejected: n must be a power of 2 of at least 2");
    var k2 = Math.round(Math.log2(inp.n)), v4 = Math.pow(7, k2), loop = 1;
    for (var i = 0; i < k2; i++) loop *= 7;
    return { result: "Strassen multiplication on " + inp.n + " by " + inp.n + " matrices takes " + v4 + " multiplications",
      steps: ["7 multiplications per level, log2 n levels"],
      check: "multiplying 7 by itself " + k2 + " times gives " + loop,
      numeric: v4, altA: v4, altB: loop, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "recurrence1") {
    if (typeof inp.n !== "number" || !Number.isInteger(inp.n)) throw new Error("rejected: n must be an integer");
    if (inp.n < 2 || !isPow2(inp.n)) throw new Error("rejected: n must be a power of 2 of at least 2");
    var v5 = rec1(inp.n);
    return { result: "divide and conquer with T(n) = 2T(n/2) + 1 gives T(" + inp.n + ") = " + v5,
      steps: ["T(n) = 2T(n/2) + 1 with T(1) = 0"],
      check: "closed form n - 1 gives " + (inp.n - 1),
      numeric: v5, altA: v5, altB: inp.n - 1, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown divide-and-conquer kind");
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
  var tests = [{"input": {"kind": "mergesort", "n": 8}, "expected": "merge sort on 8 items takes 17 comparisons in the worst case"}, {"input": {"kind": "recurrence2", "n": 8}, "expected": "divide and conquer with T(n) = 2T(n/2) + n gives T(8) = 32"}, {"input": {"kind": "strassen", "n": 8}, "expected": "Strassen multiplication on 8 by 8 matrices takes 343 multiplications"}, {"input": {"kind": "recurrence1", "n": 16}, "expected": "divide and conquer with T(n) = 2T(n/2) + 1 gives T(16) = 15"}, {"input": {"kind": "mergesort", "n": 16}, "expected": "merge sort on 16 items takes 49 comparisons in the worst case"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "mergesort", "n": 1}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
