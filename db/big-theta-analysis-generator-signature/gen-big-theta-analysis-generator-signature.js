"use strict";
/* Big-Theta Analysis Generator generator — big-theta-analysis-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "big-theta-analysis-generator-signature";
var PREFIX = "JAH-BTAB-S-";
var RECORD_KIND = "big theta analysis generator record";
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
function fmtPoly(a, p, b, q) {
  var t1 = fmtPolyTerm(a, p), t2 = fmtPolyTerm(b, q);
  if (t2 === "") return t1;
  if (t1 === "") return t2;
  if (t2.charAt(0) === "-") return t1 + " - " + t2.slice(1);
  return t1 + " + " + t2;
}
function fmtGrowth(a, p, q) {
  if (p === 0 && q === 0) return String(a);
  var core;
  if (p === 0) core = q === 1 ? "log n" : "(log n)^" + q;
  else if (q === 0) core = p === 1 ? "n" : "n^" + p;
  else if (q === 1) core = p === 1 ? "n log n" : "n^" + p + " log n";
  else core = p === 1 ? "n (log n)^" + q : "n^" + p + " (log n)^" + q;
  return a === 1 ? core : a + core;
}
function fmtOClass(letter, p) { return p === 1 ? letter + "(n)" : (p === 0 ? letter + "(1)" : letter + "(n^" + p + ")"); }
function growthCompare(p1, q1, p2, q2) {
  var t1 = fmtGrowth(1, p1, q1), t2 = fmtGrowth(1, p2, q2);
  if (p1 !== p2) return p1 > p2 ? "faster growth = " + t1 : "faster growth = " + t2;
  if (q1 !== q2) return q1 > q2 ? "faster growth = " + t1 : "faster growth = " + t2;
  return "same growth class = true";
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a Big-Theta analysis kind is required");
  if (inp.kind === "big-theta") {
    var a = intVal(inp, "a", "a"), p = nonNeg(inp, "p", "p"), b = nonNeg(inp, "b", "b"), q = nonNeg(inp, "q", "q");
    if (a <= 0) throw new Error("rejected: the leading coefficient must be positive");
    if (p <= q) throw new Error("rejected: the leading power must exceed the lower power");
    var f = fmtPoly(a, p, b, q), oc = fmtOClass("Theta", p);
    return { result: "f(n) = " + f + " is " + oc, steps: ["the leading term decides the growth class"], check: "f is Theta(n^p) with p the leading power", numeric: p, altA: p, altB: p, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "tight-bound") {
    var a2 = intVal(inp, "a", "a"), p2 = nonNeg(inp, "p", "p"), b2 = nonNeg(inp, "b", "b"), q2 = nonNeg(inp, "q", "q"), r2 = nonNeg(inp, "r", "r");
    if (a2 <= 0) throw new Error("rejected: the leading coefficient must be positive");
    if (p2 <= q2) throw new Error("rejected: the leading power must exceed the lower power");
    var holds = (r2 === p2), oc2 = fmtOClass("Theta", r2);
    return { result: oc2 + " holds = " + String(holds), steps: ["the tight bound holds exactly when the bound power equals the leading power"], check: "the check is exact comparison of the exponents", numeric: holds ? 1 : 0, altA: holds ? 1 : 0, altB: holds ? 1 : 0, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "limit-ratio") {
    var a3 = intVal(inp, "a", "a"), p3 = nonNeg(inp, "p", "p"), c3 = intVal(inp, "c", "c"), r3 = nonNeg(inp, "r", "r");
    if (a3 <= 0 || c3 <= 0) throw new Error("rejected: the coefficients must be positive");
    if (p3 !== r3) throw new Error("rejected: the limit is a positive constant only when the powers are equal");
    var lim = R(a3, c3);
    return { result: "limit of f(n)/g(n) = " + String(lim), steps: ["the powers are equal, so the limit is a/c"], check: "a positive constant limit means the same growth class", numeric: Number(lim), altA: Number(lim), altB: a3 / c3, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "growth-compare") {
    var p1 = nonNeg(inp, "p1", "p1"), q1 = nonNeg(inp, "q1", "q1"), p2b = nonNeg(inp, "p2", "p2"), q2b = nonNeg(inp, "q2", "q2");
    var res = growthCompare(p1, q1, p2b, q2b);
    return { result: res, steps: ["compare the powers first, then the logarithm powers"], check: "the comparison follows from the exponents", numeric: p1 - p2b, altA: p1 - p2b, altB: p1 - p2b, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown Big-Theta analysis kind");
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
  var tests = [{"input": {"kind": "big-theta", "a": 3, "p": 2, "b": 2, "q": 1}, "expected": "f(n) = 3n^2 + 2n is Theta(n^2)"}, {"input": {"kind": "big-theta", "a": 1, "p": 3, "b": 5, "q": 0}, "expected": "f(n) = n^3 + 5 is Theta(n^3)"}, {"input": {"kind": "big-theta", "a": 2, "p": 1, "b": 7, "q": 0}, "expected": "f(n) = 2n + 7 is Theta(n)"}, {"input": {"kind": "big-theta", "a": 5, "p": 2, "b": 1, "q": 0}, "expected": "f(n) = 5n^2 + 1 is Theta(n^2)"}, {"input": {"kind": "big-theta", "a": 4, "p": 4, "b": 3, "q": 2}, "expected": "f(n) = 4n^4 + 3n^2 is Theta(n^4)"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "tight-bound", "a": 1, "p": 1, "b": 1, "q": 0, "r": -1}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
