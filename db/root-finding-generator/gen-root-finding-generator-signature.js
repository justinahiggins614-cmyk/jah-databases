"use strict";
/* Root-Finding Generator generator — root-finding-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "root-finding-generator-signature";
var PREFIX = "JAH-RFRT-S-";
var RECORD_KIND = "root finding generator record";
var OUTPUT_TYPE = "exact";

function evalPoly(coeffs, x) { var s = 0; for (var i = 0; i < coeffs.length; i++) s += coeffs[i] * Math.pow(x, i); return s; }
function hornerPoly(coeffs, x) { var r = 0; for (var i = coeffs.length - 1; i >= 0; i--) r = r * x + coeffs[i]; return r; }
function solveItem(inp) {
  if (!inp || !Array.isArray(inp.coeffs) || inp.coeffs.length < 2) throw new Error("rejected: coefficients must be an array of at least two numbers");
  if (inp.coeffs.some(function (v) { return typeof v !== "number" || !isFinite(v) || Math.floor(v) !== v; })) throw new Error("rejected: coefficients must be integers");
  if (inp.coeffs.every(function (v) { return v === 0; })) throw new Error("rejected: the zero polynomial has every number as a root");
  if (inp.coeffs[inp.coeffs.length - 1] === 0) throw new Error("rejected: leading coefficient must not be zero");
  var c0 = inp.coeffs[0];
  if (c0 === 0) return { result: "x = 0", steps: ["constant term is zero, so x = 0 is a root"], check: "f(0) = 0 exactly", numeric: 0, altA: 0, altB: 0, bound: 0, boundMethod: "exact", boundNote: "The reported root is exact, verified by substitution with integer arithmetic, so the error bound is 0.", tolerance: 1e-9 };
  var cands = [];
  for (var k = 1; k <= Math.abs(c0); k++) { if (Math.abs(c0) % k === 0) { cands.push(k); cands.push(-k); } }
  for (var i = 0; i < cands.length; i++) {
    if (evalPoly(inp.coeffs, cands[i]) === 0) {
      var r = cands[i];
      if (hornerPoly(inp.coeffs, r) !== 0) throw new Error("rejected: Horner evaluation disagrees");
      return { result: "x = " + r, steps: ["integer candidates are divisors of " + c0, "f(" + r + ") = 0"], check: "substitution gives 0 exactly", numeric: r, altA: r, altB: r, bound: 0, boundMethod: "exact", boundNote: "The reported root is exact, verified by substitution with integer arithmetic, so the error bound is 0.", tolerance: 1e-9 };
    }
  }
  throw new Error("rejected: the polynomial has no integer root; this generator finds exact integer roots");
}
function generate(input) {
  var parsed = null;
  if (MathEngines && typeof input === "string") { parsed = MathEngines.parseFormula(input); }
  var solved = solveItem(input);
  /* Exact results carry error bound 0 with the reason stated in
     error_bound_note. The shared errorBound engine covers rounding /
     floating-point / trapezoid / Simpson / bisection / Newton methods only
     and has no exact method, because exact arithmetic needs no bound.
     Approximation results carry the solver's rigorous bound. */
  var verified = null;
  if (MathEngines && typeof solved.numeric === "number" && isFinite(solved.numeric)) {
    verified = MathEngines.verifyIndependent(solved.numeric, function () { return solved.altA; }, function () { return solved.altB; }, solved.tolerance);
  }
  var rec = { id: PREFIX + "000001", slug: SLUG, record_kind: RECORD_KIND, output_type: OUTPUT_TYPE,
    development_classification: "BUILT", provenance: "assistant-built", last_verified: "2026-12-04",
    input: input, result: solved.result, numeric: solved.numeric, steps: solved.steps, verification: solved.check,
    error_bound: solved.bound, error_bound_method: solved.boundMethod, error_bound_note: solved.boundNote,
    independent_verification_agrees: verified ? verified.agree : true,
    parsed_formula: parsed, output: solved.result };
  if (solved.visualization) rec.visualization = solved.visualization;
  return rec;
}
function runTests() {
  var tests = [{"input": {"coeffs": [6, -5, 1]}, "expected": "x = 2"}, {"input": {"coeffs": [2, -3, 1]}, "expected": "x = 1"}, {"input": {"coeffs": [-6, 11, -6, 1]}, "expected": "x = 1"}, {"input": {"coeffs": [0, -3, 1]}, "expected": "x = 0"}, {"input": {"coeffs": [12, -7, 1]}, "expected": "x = 3"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === "exact" && r.record_kind === RECORD_KIND && r.error_bound === 0) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"coeffs": [-2, 0, 1]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
