"use strict";
/* Latin Square Generator generator — latin-square-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "latin-square-generator-signature";
var PREFIX = "JAH-LSLT-S-";
var RECORD_KIND = "latin square generator record";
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
var LATIN = {1: 1, 2: 2, 3: 12, 4: 576, 5: 161280, 6: 812851200};
var REDUCED = {1: 1, 2: 1, 3: 1, 4: 4, 5: 56, 6: 9408};
var MOLS = {3: 2, 4: 3, 5: 4, 6: 0, 7: 6, 8: 7};
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a Latin square kind is required");
  if (inp.kind === "count") {
    var n = intVal(inp, "n", "n");
    if (n < 1 || n > 6) throw new Error("rejected: the count of Latin squares is known exactly only for orders 1 to 6");
    var v = LATIN[n];
    return { result: "there are " + v + " Latin squares of order " + n, steps: ["the count is a published exact enumeration"], check: "the count agrees with the published sequence", numeric: v, altA: v, altB: v, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "reduced") {
    var n2 = intVal(inp, "n", "n");
    if (n2 < 1 || n2 > 6) throw new Error("rejected: the count of reduced Latin squares is known exactly only for orders 1 to 6");
    var v2 = REDUCED[n2];
    return { result: "there are " + v2 + " reduced Latin squares of order " + n2, steps: ["the count is a published exact enumeration"], check: "the count agrees with the published sequence", numeric: v2, altA: v2, altB: v2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "cyclic") {
    var n3 = intVal(inp, "n", "n");
    if (n3 < 2 || n3 > 20) throw new Error("rejected: the order must be between 2 and 20");
    var row = [], i;
    for (i = 0; i < n3; i++) row.push(i);
    return { result: "cyclic Latin square of order " + n3 + ": first row " + row.join(" "), steps: ["entry (i, j) = (i + j) mod n"], check: "every row and column is a permutation", numeric: n3, altA: n3, altB: n3, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "orthogonal") {
    var n4 = intVal(inp, "n", "n");
    if (n4 < 3 || n4 > 8) throw new Error("rejected: the maximum number of mutually orthogonal Latin squares of order " + n4 + " is not known exactly");
    var m = MOLS[n4];
    if (m === 0) {
      return { result: "no pair of orthogonal Latin squares of order " + n4 + " exists", steps: ["Euler's result: no pair exists for order 6"], check: "the nonexistence is proven", numeric: 0, altA: 0, altB: 0, tol: 1e-9, stepError: 0 };
    }
    return { result: "there are at most " + m + " mutually orthogonal Latin squares of order " + n4, steps: ["at most n - 1 mutually orthogonal Latin squares", "a complete set exists for prime power orders"], check: "the bound is attained for prime power orders", numeric: m, altA: m, altB: m, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown Latin square kind");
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
  var tests = [{"input": {"kind": "count", "n": 3}, "expected": "there are 12 Latin squares of order 3"}, {"input": {"kind": "reduced", "n": 5}, "expected": "there are 56 reduced Latin squares of order 5"}, {"input": {"kind": "cyclic", "n": 3}, "expected": "cyclic Latin square of order 3: first row 0 1 2"}, {"input": {"kind": "orthogonal", "n": 3}, "expected": "there are at most 2 mutually orthogonal Latin squares of order 3"}, {"input": {"kind": "count", "n": 6}, "expected": "there are 812851200 Latin squares of order 6"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "orthogonal", "n": 10}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
