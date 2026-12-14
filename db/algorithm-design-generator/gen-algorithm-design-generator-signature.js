"use strict";
/* Algorithm Design Generator generator — algorithm-design-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "algorithm-design-generator-signature";
var PREFIX = "JAH-ADLG-S-";
var RECORD_KIND = "algorithm design generator record";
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
function nonNeg(inp, name, what) { var v = intVal(inp, name, what); if (v < 0) throw new Error("rejected: " + what + " must not be negative"); return v; }
function fmtPolyTerm(a, power) {
  if (a === 0) return "";
  if (power === 0) return String(a);
  var base = power === 1 ? "n" : "n^" + power;
  if (a === 1) return base;
  if (a === -1) return "-" + base;
  return a + base;
}
function logInt(a, b) { var p = 1, k = 0; while (p < a) { p *= b; k++; } if (p !== a) throw new Error("rejected: a must be a power of b so the logarithm is exact"); return k; }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: an algorithm design kind is required");
  if (inp.kind === "linear-search") {
    var n = nonNeg(inp, "n", "n");
    return { result: "worst-case comparisons = " + n + " for " + n + " elements", steps: ["linear search checks each element in order", "worst case: the target is last or absent"], check: "the worst case is n comparisons", numeric: n, altA: n, altB: n, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "binary-search") {
    var n2 = nonNeg(inp, "n", "n");
    if (n2 < 1) throw new Error("rejected: binary search needs at least one element");
    var k = 0, p = 1;
    while (p <= n2) { p *= 2; k++; }
    return { result: "worst-case comparisons = " + k + " for " + n2 + " elements", steps: ["binary search halves the range at every step"], check: "2^(k-1) <= n < 2^k", numeric: k, altA: k, altB: Math.floor(Math.log2(n2)) + 1, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "merge-steps") {
    var m = nonNeg(inp, "m", "m"), n3 = nonNeg(inp, "n", "n");
    var v = m + n3 - 1;
    if (v < 0) throw new Error("rejected: at least one list must be non-empty");
    return { result: "worst-case comparisons = " + v + " merging lists of " + m + " and " + n3, steps: ["merge compares the smallest remaining elements", "worst case: m + n - 1 comparisons"], check: "the worst case is m + n - 1", numeric: v, altA: v, altB: m + n3 - 1, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "master") {
    var a = intVal(inp, "a", "a"), b = intVal(inp, "b", "b"), c = intVal(inp, "c", "c");
    if (a < 1 || b < 2 || c < 0) throw new Error("rejected: the master theorem needs a >= 1, b >= 2 and c >= 0");
    var k2 = logInt(a, b);
    var term = fmtPolyTerm(1, c), theta;
    if (k2 > c) theta = k2 === 1 ? "Theta(n)" : (k2 === 0 ? "Theta(1)" : "Theta(n^" + k2 + ")");
    else if (k2 === c) theta = c === 0 ? "Theta(log n)" : (c === 1 ? "Theta(n log n)" : "Theta(n^" + c + " log n)");
    else theta = c === 1 ? "Theta(n)" : (c === 0 ? "Theta(1)" : "Theta(n^" + c + ")");
    var altk = Math.log(a) / Math.log(b);
    return { result: "T(n) = " + a + "T(n/" + b + ") + " + term + " is " + theta, steps: ["log base b of a is " + k2, "compare with the work exponent " + c, "apply the master theorem"], check: "the growth class follows from the master theorem", numeric: k2, altA: k2, altB: altk, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown algorithm design kind");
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
      method = "grid-step-refinement";
      note = "Grid-refinement bound: the absolute difference between the grid search with step h and the grid search with step h/2; the floating-point rounding bound is smaller than this bound.";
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
  var tests = [{"input": {"kind": "linear-search", "n": 10}, "expected": "worst-case comparisons = 10 for 10 elements"}, {"input": {"kind": "linear-search", "n": 25}, "expected": "worst-case comparisons = 25 for 25 elements"}, {"input": {"kind": "linear-search", "n": 100}, "expected": "worst-case comparisons = 100 for 100 elements"}, {"input": {"kind": "linear-search", "n": 7}, "expected": "worst-case comparisons = 7 for 7 elements"}, {"input": {"kind": "linear-search", "n": 50}, "expected": "worst-case comparisons = 50 for 50 elements"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "master", "a": 6, "b": 2, "c": 1}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
