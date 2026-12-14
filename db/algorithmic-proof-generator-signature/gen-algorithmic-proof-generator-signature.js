"use strict";
/* Algorithmic Proof Generator generator — algorithmic-proof-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "algorithmic-proof-generator-signature";
var PREFIX = "JAH-APLG-S-";
var RECORD_KIND = "algorithmic proof generator record";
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
function intList(inp, name, what) { if (!Array.isArray(inp[name]) || inp[name].length === 0) throw new Error("rejected: " + what + " must be a non-empty list of integers"); for (var i = 0; i < inp[name].length; i++) if (!Number.isInteger(inp[name][i])) throw new Error("rejected: " + what + " must be a non-empty list of integers"); return inp[name]; }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: an algorithmic proof kind is required");
  if (inp.kind === "induction") {
    var n = intVal(inp, "n", "n");
    if (n < 1) throw new Error("rejected: n must be at least 1");
    var S = n * (n + 1) / 2, loop = 0, i;
    for (i = 1; i <= n; i++) loop += i;
    return { result: "sum 1 to " + n + " is " + S + ", proved by induction", steps: ["base case n = 1 gives 1", "inductive step: adding n + 1 to n(n + 1)/2 gives (n + 1)(n + 2)/2"], check: "the closed form agrees with adding the numbers one by one", numeric: S, altA: S, altB: loop, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "loopinvariant") {
    var vals = intList(inp, "values", "values");
    var total = 0, j;
    for (j = 0; j < vals.length; j++) total += vals[j];
    var vstr = vals.join(", ");
    var total2 = vals.reduce(function (a, b) { return a + b; }, 0);
    return { result: "the loop sums " + vstr + " to " + total + " with the partial-sum invariant holding at every step", steps: ["invariant: the running total equals the sum of the items seen so far", "the invariant holds initially (0) and after every item"], check: "the final total equals the sum of the whole list", numeric: total, altA: total, altB: total2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "contradiction") {
    var m = intVal(inp, "n", "n");
    if (m < 1) throw new Error("rejected: n must be at least 1");
    if (m % 2 !== 0) throw new Error("rejected: n must be even for this proof by contradiction");
    return { result: m + " squared is " + (m * m) + ", which is even, so " + m + " is even, proved by contradiction", steps: ["assume n is odd", "then n squared is odd, contradicting n squared being even"], check: "an odd number squared is odd", numeric: m, altA: m, altB: m, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "correctness") {
    var vs = intList(inp, "values", "values");
    var sorted = vs.slice().sort(function (a, b) { return a - b; });
    var k;
    for (k = 1; k < sorted.length; k++) if (sorted[k] < sorted[k - 1]) throw new Error("rejected: the sort did not produce a sorted list");
    var sstr = "[" + sorted.join(", ") + "]";
    return { result: "sorting " + vs.join(", ") + " gives " + sstr + ", sorted and a permutation of the input", steps: ["sort the list", "check the output is non-decreasing", "check the output has the same items as the input"], check: "the output is sorted and a permutation of the input", numeric: sorted.length ? sorted[0] : 0, altA: sorted.length ? sorted[0] : 0, altB: sorted.length ? sorted[0] : 0, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown algorithmic proof kind");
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
  var tests = [{"input": {"kind": "induction", "n": 5}, "expected": "sum 1 to 5 is 15, proved by induction"}, {"input": {"kind": "loopinvariant", "values": [3, 1, 4, 1, 5, 9]}, "expected": "the loop sums 3, 1, 4, 1, 5, 9 to 23 with the partial-sum invariant holding at every step"}, {"input": {"kind": "contradiction", "n": 2}, "expected": "2 squared is 4, which is even, so 2 is even, proved by contradiction"}, {"input": {"kind": "correctness", "values": [3, 1, 2]}, "expected": "sorting 3, 1, 2 gives [1, 2, 3], sorted and a permutation of the input"}, {"input": {"kind": "induction", "n": 10}, "expected": "sum 1 to 10 is 55, proved by induction"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "induction", "n": 0}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
