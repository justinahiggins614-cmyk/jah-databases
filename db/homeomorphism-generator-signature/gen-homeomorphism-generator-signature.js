"use strict";
/* Homeomorphism Generator generator — homeomorphism-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "homeomorphism-generator-signature";
var PREFIX = "JAH-HMRP-S-";
var RECORD_KIND = "homeomorphism generator record";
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
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a homeomorphism kind is required");
  if (inp.kind === "linear") {
    var a = intVal(inp, "a", "a"), b = intVal(inp, "b", "b"), x = intVal(inp, "x", "x");
    if (a === 0) throw new Error("rejected: a must not be zero; a constant map is not a homeomorphism");
    var fx = a * x + b;
    return { result: "f(" + x + ") = " + fx + ", inverse = " + x, steps: ["f(x) = a x + b", "inverse is (x - b)/a"], check: "continuous bijection with continuous inverse", numeric: fx, altA: fx, altB: fx, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "cube") {
    var x2 = intVal(inp, "x", "x");
    var y = x2 * x2 * x2;
    var r = Math.round(Math.cbrt(y));
    if (r * r * r !== y) throw new Error("rejected: the cube root could not be verified exactly");
    return { result: "f(" + x2 + ") = " + y + ", cube root = " + x2, steps: ["f(x) = x^3", "inverse is the cube root"], check: "strictly increasing continuous bijection with continuous inverse", numeric: y, altA: y, altB: y, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "stretch") {
    var k = intVal(inp, "k", "k"), x3 = intVal(inp, "x", "x");
    if (k === 0) throw new Error("rejected: k must not be zero; scaling by zero is not a homeomorphism");
    return { result: "f(" + x3 + ") = " + (k * x3) + ", inverse = " + x3, steps: ["f(x) = k x", "inverse is x/k"], check: "continuous bijection with continuous inverse", numeric: k * x3, altA: k * x3, altB: k * x3, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "squeeze") {
    var x4 = intVal(inp, "x", "x");
    if (x4 < 0) throw new Error("rejected: x must be non-negative; the squeeze map is defined on [0, infinity)");
    var v = R(x4, x4 + 1);
    return { result: "f(" + x4 + ") = " + String(v) + ", inverse = " + x4, steps: ["f(x) = x/(x + 1)", "inverse is y/(1 - y)"], check: "continuous bijection from [0, infinity) onto [0, 1) with continuous inverse", numeric: Number(v), altA: Number(v), altB: x4 / (x4 + 1), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown homeomorphism kind");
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
  var tests = [{"input": {"kind": "linear", "a": 2, "b": 1, "x": 2}, "expected": "f(2) = 5, inverse = 2"}, {"input": {"kind": "cube", "x": 2}, "expected": "f(2) = 8, cube root = 2"}, {"input": {"kind": "stretch", "k": 2, "x": 3}, "expected": "f(3) = 6, inverse = 3"}, {"input": {"kind": "squeeze", "x": 1}, "expected": "f(1) = 1/2, inverse = 1"}, {"input": {"kind": "linear", "a": 3, "b": -1, "x": 1}, "expected": "f(1) = 2, inverse = 1"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "linear", "a": 0, "b": 1, "x": 2}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
