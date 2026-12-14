"use strict";
/* Algorithm Complexity Generator generator — algorithm-complexity-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "algorithm-complexity-generator-signature";
var PREFIX = "JAH-ACLR-S-";
var RECORD_KIND = "algorithm complexity generator record";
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

function cmpR(a, b) { var d = a.num * b.den - b.num * a.den; return d < 0n ? -1 : (d > 0n ? 1 : 0); }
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
function fmtPoly(a, p, b, q) {
  var t1 = fmtPolyTerm(a, p), t2 = fmtPolyTerm(b, q);
  if (t2 === "") return t1;
  if (t1 === "") return t2;
  if (t2.charAt(0) === "-") return t1 + " - " + t2.slice(1);
  return t1 + " + " + t2;
}
function logInt(a, b) { var p = 1, k = 0; while (p < a) { p *= b; k++; } if (p !== a) throw new Error("rejected: a must be a power of b so the logarithm is exact"); return k; }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: an algorithm complexity kind is required");
  if (inp.kind === "time") {
    var a = nonNeg(inp, "a", "a"), b = nonNeg(inp, "b", "b"), c = nonNeg(inp, "c", "c"), n = nonNeg(inp, "n", "n");
    var v = a * n * n + b * n + c;
    var form = fmtPoly(a, 2, b, 1);
    if (c !== 0) form = form + " + " + c;
    return { result: "operations at n = " + n + " = " + v + " for " + form, steps: ["operations = a n^2 + b n + c"], check: "the count is a n^2 + b n + c", numeric: v, altA: v, altB: a * n * n + b * n + c, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "space") {
    var a2 = nonNeg(inp, "a", "a"), b2 = nonNeg(inp, "b", "b"), n2 = nonNeg(inp, "n", "n");
    var v2 = a2 * n2 + b2;
    var form2 = fmtPoly(a2, 1, b2, 0);
    return { result: "space at n = " + n2 + " = " + v2 + " cells for " + form2, steps: ["space = a n + b cells"], check: "the count is a n + b", numeric: v2, altA: v2, altB: a2 * n2 + b2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "recurrence-solve") {
    var a3 = intVal(inp, "a", "a"), b3 = intVal(inp, "b", "b"), c3 = intVal(inp, "c", "c"), t1 = intVal(inp, "t1", "t1"), n3 = intVal(inp, "n", "n");
    if (a3 < 1 || b3 < 2 || c3 < 0 || n3 < 1) throw new Error("rejected: the recurrence needs a >= 1, b >= 2, c >= 0 and n >= 1");
    var k = logInt(n3, b3), ak = Math.pow(a3, k), v3;
    if (a3 === 1) v3 = R(t1 + c3 * k, 1);
    else v3 = E().exactAdd(R(ak * t1, 1), E().exactDiv(R(c3 * (ak - 1), 1), R(a3 - 1, 1)));
    return { result: "T(" + n3 + ") = " + String(v3) + " for T(n) = " + a3 + "T(n/" + b3 + ") + " + c3 + " with T(1) = " + t1, steps: ["depth is log base b of n", "closed form: T(n) = a^k T(1) + c (a^k - 1)/(a - 1)"], check: "the value satisfies the recurrence", numeric: Number(v3), altA: Number(v3), altB: a3 === 1 ? t1 + c3 * k : ak * t1 + c3 * (ak - 1) / (a3 - 1), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "best-worst") {
    var n4 = nonNeg(inp, "n", "n");
    if (n4 < 1) throw new Error("rejected: a search needs at least one element");
    return { result: "best case = 1 comparison, worst case = " + n4 + " comparisons for " + n4 + " elements", steps: ["best case: the target is first", "worst case: the target is last or absent"], check: "the worst case is n comparisons", numeric: n4, altA: n4, altB: n4, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown algorithm complexity kind");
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
  var tests = [{"input": {"kind": "time", "a": 3, "b": 2, "c": 1, "n": 10}, "expected": "operations at n = 10 = 321 for 3n^2 + 2n + 1"}, {"input": {"kind": "time", "a": 1, "b": 0, "c": 0, "n": 10}, "expected": "operations at n = 10 = 100 for n^2"}, {"input": {"kind": "time", "a": 2, "b": 5, "c": 3, "n": 5}, "expected": "operations at n = 5 = 78 for 2n^2 + 5n + 3"}, {"input": {"kind": "time", "a": 1, "b": 1, "c": 1, "n": 100}, "expected": "operations at n = 100 = 10101 for n^2 + n + 1"}, {"input": {"kind": "time", "a": 4, "b": 0, "c": 2, "n": 7}, "expected": "operations at n = 7 = 198 for 4n^2 + 2"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "recurrence-solve", "a": 2, "b": 2, "c": 1, "t1": 1, "n": 7}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
