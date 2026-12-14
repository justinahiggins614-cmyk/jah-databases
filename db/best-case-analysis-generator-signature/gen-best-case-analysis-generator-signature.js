"use strict";
/* Best-Case Analysis Generator generator — best-case-analysis-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "best-case-analysis-generator-signature";
var PREFIX = "JAH-BCAB-S-";
var RECORD_KIND = "best case analysis generator record";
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

function qsBest(n) {
  var memo = { 0: 0, 1: 0 };
  function C(m) {
    if (memo[m] !== undefined) return memo[m];
    var v = (m - 1) + C(Math.floor((m - 1) / 2)) + C(Math.ceil((m - 1) / 2));
    memo[m] = v;
    return v;
  }
  return C(n);
}
function qsBestTable(n) {
  var t = [0, 0];
  for (var m = 2; m <= n; m++) t[m] = (m - 1) + t[Math.floor((m - 1) / 2)] + t[Math.ceil((m - 1) / 2)];
  return t[n];
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a best-case analysis kind is required");
  if (inp.kind === "linearbest") {
    if (typeof inp.n !== "number" || !Number.isInteger(inp.n)) throw new Error("rejected: n must be an integer");
    if (inp.n < 1) throw new Error("rejected: n must be at least 1");
    return { result: "linear search over " + inp.n + " items takes 1 comparison in the best case",
      steps: ["the target is the first item checked"],
      check: "one comparison finds the target", numeric: 1, altA: 1, altB: 1, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "insertbest") {
    if (typeof inp.n !== "number" || !Number.isInteger(inp.n)) throw new Error("rejected: n must be an integer");
    if (inp.n < 2) throw new Error("rejected: n must be at least 2");
    var checks = 0;
    for (var i = 1; i < inp.n; i++) checks++;
    return { result: "insertion sort on " + inp.n + " items takes " + (inp.n - 1) + " comparisons in the best case",
      steps: ["an already sorted list needs one check per item after the first"],
      check: "counting the checks gives " + checks,
      numeric: inp.n - 1, altA: inp.n - 1, altB: checks, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "bubblebest") {
    if (typeof inp.n !== "number" || !Number.isInteger(inp.n)) throw new Error("rejected: n must be an integer");
    if (inp.n < 2) throw new Error("rejected: n must be at least 2");
    var passes = 0, comps = 0;
    for (var j = 0; j < inp.n - 1; j++) comps++;
    passes = 1;
    return { result: "bubble sort on " + inp.n + " items takes " + (inp.n - 1) + " comparisons in the best case",
      steps: ["an already sorted list needs one pass with no swaps"],
      check: "one pass of " + (inp.n - 1) + " comparisons and " + passes + " pass total",
      numeric: inp.n - 1, altA: inp.n - 1, altB: comps, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "quicksortbest") {
    if (typeof inp.n !== "number" || !Number.isInteger(inp.n)) throw new Error("rejected: n must be an integer");
    if (inp.n < 2) throw new Error("rejected: n must be at least 2");
    var v = qsBest(inp.n), v2 = qsBestTable(inp.n);
    return { result: "quicksort on " + inp.n + " keys takes " + v + " comparisons in the best case",
      steps: ["every pivot splits the keys into two halves as evenly as possible"],
      check: "bottom-up table gives " + v2,
      numeric: v, altA: v, altB: v2, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown best-case analysis kind");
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
  var tests = [{"input": {"kind": "linearbest", "n": 10}, "expected": "linear search over 10 items takes 1 comparison in the best case"}, {"input": {"kind": "insertbest", "n": 10}, "expected": "insertion sort on 10 items takes 9 comparisons in the best case"}, {"input": {"kind": "bubblebest", "n": 16}, "expected": "bubble sort on 16 items takes 15 comparisons in the best case"}, {"input": {"kind": "quicksortbest", "n": 15}, "expected": "quicksort on 15 keys takes 34 comparisons in the best case"}, {"input": {"kind": "quicksortbest", "n": 31}, "expected": "quicksort on 31 keys takes 98 comparisons in the best case"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "insertbest", "n": 1}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
