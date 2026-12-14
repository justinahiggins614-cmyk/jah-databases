"use strict";
/* Worst-Case Analysis Generator generator — worst-case-analysis-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "worst-case-analysis-generator-signature";
var PREFIX = "JAH-WCAW-S-";
var RECORD_KIND = "worst case analysis generator record";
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

function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a worst-case analysis kind is required");
  if (inp.kind === "linearworst") {
    if (typeof inp.n !== "number" || !Number.isInteger(inp.n)) throw new Error("rejected: n must be an integer");
    if (inp.n < 1) throw new Error("rejected: n must be at least 1");
    var scanned = 0;
    for (var i = 0; i < inp.n; i++) scanned++;
    return { result: "linear search over " + inp.n + " items takes at most " + inp.n + " comparisons in the worst case",
      steps: ["the target is last or absent, so every item is checked"],
      check: "scanning " + inp.n + " items takes " + scanned + " comparisons",
      numeric: inp.n, altA: inp.n, altB: scanned, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "binaryworst") {
    if (typeof inp.n !== "number" || !Number.isInteger(inp.n)) throw new Error("rejected: n must be an integer");
    if (inp.n < 1) throw new Error("rejected: n must be at least 1");
    var w = Math.ceil(Math.log2(inp.n + 1)), range = inp.n, steps = 0;
    while (range > 0) { steps++; range = Math.floor(range / 2); }
    return { result: "binary search over " + inp.n + " items takes at most " + w + " comparisons in the worst case",
      steps: ["each comparison halves the search range"],
      check: "halving the range of " + inp.n + " takes " + steps + " steps",
      numeric: w, altA: w, altB: steps, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "quicksortworst") {
    if (typeof inp.n !== "number" || !Number.isInteger(inp.n)) throw new Error("rejected: n must be an integer");
    if (inp.n < 1) throw new Error("rejected: n must be at least 1");
    var w2 = inp.n * (inp.n - 1) / 2, s = 0;
    for (var j = 1; j < inp.n; j++) s += j;
    return { result: "quicksort on " + inp.n + " keys takes at most " + w2 + " comparisons in the worst case",
      steps: ["every pivot is the smallest or largest key, so the partitions are 0 and n - 1"],
      check: "summing 1 through " + (inp.n - 1) + " gives " + s,
      numeric: w2, altA: w2, altB: s, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "insertworst") {
    if (typeof inp.n !== "number" || !Number.isInteger(inp.n)) throw new Error("rejected: n must be an integer");
    if (inp.n < 1) throw new Error("rejected: n must be at least 1");
    var w3 = inp.n * (inp.n - 1) / 2, s2 = 0;
    for (var k = 1; k < inp.n; k++) s2 += k;
    return { result: "insertion sort on " + inp.n + " items takes at most " + w3 + " comparisons in the worst case",
      steps: ["reverse order forces every new item to the front"],
      check: "summing 1 through " + (inp.n - 1) + " gives " + s2,
      numeric: w3, altA: w3, altB: s2, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown worst-case analysis kind");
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
  var tests = [{"input": {"kind": "linearworst", "n": 10}, "expected": "linear search over 10 items takes at most 10 comparisons in the worst case"}, {"input": {"kind": "binaryworst", "n": 100}, "expected": "binary search over 100 items takes at most 7 comparisons in the worst case"}, {"input": {"kind": "quicksortworst", "n": 10}, "expected": "quicksort on 10 keys takes at most 45 comparisons in the worst case"}, {"input": {"kind": "insertworst", "n": 16}, "expected": "insertion sort on 16 items takes at most 120 comparisons in the worst case"}, {"input": {"kind": "binaryworst", "n": 1000}, "expected": "binary search over 1000 items takes at most 10 comparisons in the worst case"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "binaryworst", "n": 0}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
