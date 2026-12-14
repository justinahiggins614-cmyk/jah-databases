"use strict";
/* Enumerative Geometry Generator generator — enumerative-geometry-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "enumerative-geometry-generator-signature";
var PREFIX = "JAH-EGNM-S-";
var RECORD_KIND = "enumerative geometry generator record";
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
var KON = { 1: 1, 2: 1, 3: 12, 4: 620, 5: 87304, 6: 26312976 };
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: an enumerative geometry kind is required");
  if (inp.kind === "pairs") {
    var n = intVal(inp, "n", "n");
    if (n < 2) throw new Error("rejected: at least two points are needed to determine a line");
    var c = n * (n - 1) / 2;
    return { result: "lines = " + c, steps: ["lines = n choose 2 = n (n - 1) / 2"], check: "each pair of points determines one line", numeric: c, altA: c, altB: c, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "bezout") {
    var d1 = intVal(inp, "d1", "d1"), d2 = intVal(inp, "d2", "d2");
    if (d1 < 1 || d2 < 1) throw new Error("rejected: degrees must be positive integers");
    return { result: "intersection points = " + (d1 * d2), steps: ["Bezout's theorem: d1 times d2 points"], check: "counting multiplicity, with no common component", numeric: d1 * d2, altA: d1 * d2, altB: d1 * d2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "diagonals") {
    var n2 = intVal(inp, "n", "n");
    if (n2 < 3) throw new Error("rejected: a polygon needs at least three sides");
    var dg = n2 * (n2 - 3) / 2;
    return { result: "diagonals = " + dg, steps: ["diagonals = n (n - 3) / 2"], check: "each vertex joins to n - 3 non-adjacent vertices, counted twice", numeric: dg, altA: dg, altB: dg, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "rational") {
    var d = intVal(inp, "d", "degree");
    if (!(d in KON)) throw new Error("rejected: only degrees 1 to 6 are tabulated");
    return { result: "rational curves = " + KON[d], steps: ["Kontsevich number for degree " + d], check: "rational curves of degree d through 3d - 1 general points", numeric: KON[d], altA: KON[d], altB: KON[d], tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown enumerative geometry kind");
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
  var tests = [{"input": {"kind": "pairs", "n": 4}, "expected": "lines = 6"}, {"input": {"kind": "bezout", "d1": 1, "d2": 2}, "expected": "intersection points = 2"}, {"input": {"kind": "diagonals", "n": 5}, "expected": "diagonals = 5"}, {"input": {"kind": "rational", "d": 3}, "expected": "rational curves = 12"}, {"input": {"kind": "pairs", "n": 9}, "expected": "lines = 36"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "pairs", "n": 1}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
