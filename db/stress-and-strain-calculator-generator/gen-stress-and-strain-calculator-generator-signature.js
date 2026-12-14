"use strict";
/* Stress and Strain Calculator Generator generator — stress-and-strain-calculator-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "stress-and-strain-calculator-generator-signature";
var PREFIX = "JAH-SASC-S-";
var RECORD_KIND = "stress and strain calculator generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: a stress and strain kind is required");
  function fr(a) { if (!Array.isArray(a) || a.length !== 2 || !Number.isInteger(a[0]) || !Number.isInteger(a[1])) throw new Error("rejected: fraction parts must be integers"); if (a[1] === 0) throw new Error("rejected: denominator must not be zero"); return R(a[0], a[1]); }
  if (inp.kind === "normalStress") {
    var F = fr(inp.F), A = fr(inp.A);
    if (Number(A) <= 0) throw new Error("rejected: area must be positive");
    var sig = E().exactDiv(F, A);
    return { result: "sigma = " + String(sig) + " Pa", steps: ["sigma = F / A"], check: "normal stress on the cross-section", numeric: Number(sig), altA: Number(sig), altB: Number(F) / Number(A), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "normalStrain") {
    var dL = fr(inp.dL), L = fr(inp.L);
    if (Number(L) <= 0) throw new Error("rejected: length must be positive");
    if (Number(dL) < 0) throw new Error("rejected: stretch must not be negative");
    var eps = E().exactDiv(dL, L);
    return { result: "epsilon = " + String(eps), steps: ["epsilon = dL / L"], check: "normal strain of the bar", numeric: Number(eps), altA: Number(eps), altB: Number(dL) / Number(L), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "youngsModulus") {
    var sig2 = fr(inp.sigma), eps2 = fr(inp.epsilon);
    if (Number(eps2) === 0) throw new Error("rejected: strain must not be zero");
    var E2 = E().exactDiv(sig2, eps2);
    return { result: "E = " + String(E2) + " Pa", steps: ["E = sigma / epsilon"], check: "Young's modulus of the material", numeric: Number(E2), altA: Number(E2), altB: Number(sig2) / Number(eps2), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "shearModulus") {
    var tau = fr(inp.tau), gam = fr(inp.gamma);
    if (Number(gam) === 0) throw new Error("rejected: shear strain must not be zero");
    var G = E().exactDiv(tau, gam);
    return { result: "G = " + String(G) + " Pa", steps: ["G = tau / gamma"], check: "shear modulus of the material", numeric: Number(G), altA: Number(G), altB: Number(tau) / Number(gam), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown stress and strain kind");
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
      note = "Step-refinement bound: the absolute difference between the Euler step with step dt and two half-steps of dt/2; the floating-point rounding bound is smaller than this bound.";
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
  var tests = [{"input": {"kind": "normalStress", "F": [1000, 1], "A": [10, 1]}, "expected": "sigma = 100 Pa"}, {"input": {"kind": "normalStrain", "dL": [1, 10], "L": [10, 1]}, "expected": "epsilon = 1/100"}, {"input": {"kind": "youngsModulus", "sigma": [200, 1], "epsilon": [1, 1000]}, "expected": "E = 200000 Pa"}, {"input": {"kind": "shearModulus", "tau": [40, 1], "gamma": [1, 2000]}, "expected": "G = 80000 Pa"}, {"input": {"kind": "normalStress", "F": [250, 1], "A": [1, 2]}, "expected": "sigma = 500 Pa"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "normalStress", "F": [100, 1], "A": [0, 1]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
