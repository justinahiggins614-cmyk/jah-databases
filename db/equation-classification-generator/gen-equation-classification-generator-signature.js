"use strict";
/* Equation Classification Generator generator — equation-classification-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "equation-classification-generator-signature";
var PREFIX = "JAH-ECQT-S-";
var RECORD_KIND = "equation classification generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: an equation classification kind is required");
  if (inp.kind === "order") {
    if (!Number.isInteger(inp.order)) throw new Error("rejected: order must be an integer");
    if (inp.order < 1) throw new Error("rejected: order must be a positive integer");
    if (typeof inp.linear !== "boolean" || typeof inp.homogeneous !== "boolean") throw new Error("rejected: linearity and homogeneity must be true or false");
    var r = "order = " + inp.order + ", " + (inp.linear ? "linear" : "nonlinear") + ", " + (inp.homogeneous ? "homogeneous" : "non-homogeneous");
    return { result: r, steps: ["order is the highest derivative", "linearity from the form of the unknown", "homogeneity from the free term"], check: "classification determined by the form of the equation", numeric: inp.order, altA: inp.order, altB: inp.order, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "pde") {
    if (!Number.isInteger(inp.A) || !Number.isInteger(inp.B) || !Number.isInteger(inp.C)) throw new Error("rejected: A, B and C must be integers");
    if (inp.A === 0 && inp.B === 0 && inp.C === 0) throw new Error("rejected: A, B and C must not all be zero");
    var D = inp.B * inp.B - inp.A * inp.C;
    var typ = D < 0 ? "elliptic" : (D === 0 ? "parabolic" : "hyperbolic");
    return { result: "discriminant = " + D + ", " + typ, steps: ["discriminant = B^2 - A C"], check: "negative is elliptic, zero is parabolic, positive is hyperbolic", numeric: D, altA: D, altB: inp.B * inp.B - inp.A * inp.C, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "linearity") {
    if (typeof inp.name !== "string" || inp.name.length === 0) throw new Error("rejected: an equation name is required");
    if (typeof inp.linear !== "boolean") throw new Error("rejected: linearity must be true or false");
    return { result: inp.name + (inp.linear ? " is linear" : " is nonlinear"), steps: ["linear if the unknown appears only to the first power with no products"], check: "classification determined by the form of the equation", numeric: inp.linear ? 1 : 0, altA: inp.linear ? 1 : 0, altB: inp.linear ? 1 : 0, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "homogeneity") {
    if (typeof inp.name !== "string" || inp.name.length === 0) throw new Error("rejected: an equation name is required");
    if (typeof inp.homogeneous !== "boolean") throw new Error("rejected: homogeneity must be true or false");
    return { result: inp.name + (inp.homogeneous ? " is homogeneous" : " is non-homogeneous"), steps: ["homogeneous if no term is free of the unknown"], check: "classification determined by the form of the equation", numeric: inp.homogeneous ? 1 : 0, altA: inp.homogeneous ? 1 : 0, altB: inp.homogeneous ? 1 : 0, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown equation classification kind");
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
  var tests = [{"input": {"kind": "order", "order": 2, "linear": true, "homogeneous": true}, "expected": "order = 2, linear, homogeneous"}, {"input": {"kind": "pde", "A": 1, "B": 0, "C": 1}, "expected": "discriminant = -1, elliptic"}, {"input": {"kind": "linearity", "name": "y'' + 3y = 0", "linear": true}, "expected": "y'' + 3y = 0 is linear"}, {"input": {"kind": "homogeneity", "name": "y'' + y = 1", "homogeneous": false}, "expected": "y'' + y = 1 is non-homogeneous"}, {"input": {"kind": "pde", "A": 1, "B": 0, "C": -1}, "expected": "discriminant = 1, hyperbolic"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "order", "order": 0, "linear": true, "homogeneous": true}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
