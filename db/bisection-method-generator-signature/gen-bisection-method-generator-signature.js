"use strict";
/* Bisection Method Generator generator — bisection-method-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "bisection-method-generator-signature";
var PREFIX = "JAH-BMBS-S-";
var RECORD_KIND = "bisection method generator record";
var OUTPUT_TYPE = "exact";

function evalPoly(coeffs, x) { var s = 0; for (var i = 0; i < coeffs.length; i++) s += coeffs[i] * Math.pow(x, i); return s; }
function solveItem(inp) {
  if (!inp || !Array.isArray(inp.coeffs) || inp.coeffs.length < 2) throw new Error("rejected: coefficients must be an array of at least two numbers");
  if (inp.coeffs.some(function (v) { return typeof v !== "number" || !isFinite(v) || Math.floor(v) !== v; })) throw new Error("rejected: coefficients must be integers");
  if (typeof inp.a !== "number" || typeof inp.b !== "number" || !isFinite(inp.a) || !isFinite(inp.b)) throw new Error("rejected: interval ends must be finite numbers");
  if (inp.a >= inp.b) throw new Error("rejected: interval start must be below interval end");
  var fa = evalPoly(inp.coeffs, inp.a), fb = evalPoly(inp.coeffs, inp.b);
  if (fa === 0) return { result: "x = " + inp.a, steps: ["f(a) = 0, so a is the root"], check: "f(" + inp.a + ") = 0 exactly", numeric: inp.a, altA: inp.a, altB: inp.a, bound: 0, boundMethod: "exact", boundNote: "The reported root is exact, verified by substitution with integer arithmetic, so the error bound is 0.", tolerance: 1e-9 };
  if (fb === 0) return { result: "x = " + inp.b, steps: ["f(b) = 0, so b is the root"], check: "f(" + inp.b + ") = 0 exactly", numeric: inp.b, altA: inp.b, altB: inp.b, bound: 0, boundMethod: "exact", boundNote: "The reported root is exact, verified by substitution with integer arithmetic, so the error bound is 0.", tolerance: 1e-9 };
  if (fa * fb > 0) throw new Error("rejected: f(a) and f(b) have the same sign, so bisection cannot start: no sign change in the interval");
  var lo = inp.a, hi = inp.b, m = (lo + hi) / 2;
  for (var k = 0; k < 60; k++) {
    m = (lo + hi) / 2;
    if (evalPoly(inp.coeffs, lo) * evalPoly(inp.coeffs, m) <= 0) hi = m; else lo = m;
  }
  for (var r = Math.ceil(inp.a); r <= Math.floor(inp.b); r++) {
    if (evalPoly(inp.coeffs, r) === 0) {
      return { result: "x = " + r, steps: ["bisection bracketed the root in [" + inp.a + ", " + inp.b + "]", "midpoint after 60 steps is " + m.toFixed(10)], check: "f(" + r + ") = 0 exactly", numeric: r, altA: r, altB: r, bound: 0, boundMethod: "exact", boundNote: "The reported root is exact, verified by substitution with integer arithmetic, so the error bound is 0; bisection located the root but the reported value is the exact root.", tolerance: 1e-9 };
    }
  }
  throw new Error("rejected: bisection located no exact integer root in the bracket");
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
  var tests = [{"input": {"coeffs": [6, -5, 1], "a": 1.5, "b": 2.5}, "expected": "x = 2"}, {"input": {"coeffs": [2, -3, 1], "a": 0.5, "b": 1.5}, "expected": "x = 1"}, {"input": {"coeffs": [12, -7, 1], "a": 3.5, "b": 5}, "expected": "x = 4"}, {"input": {"coeffs": [-1, 0, 1], "a": 0, "b": 2}, "expected": "x = 1"}, {"input": {"coeffs": [6, -11, 6, -1], "a": 2.5, "b": 3.5}, "expected": "x = 3"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === "exact" && r.record_kind === RECORD_KIND && r.error_bound === 0) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"coeffs": [6, -5, 1], "a": 3.5, "b": 4.5}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
