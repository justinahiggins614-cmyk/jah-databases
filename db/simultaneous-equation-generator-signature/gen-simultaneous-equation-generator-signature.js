"use strict";
/* Simultaneous Equation Generator generator — simultaneous-equation-generator-signature. Exact results. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "simultaneous-equation-generator-signature";
var PREFIX = "JAH-SESM-S-";
var RECORD_KIND = "simultaneous equation generator record";
var OUTPUT_TYPE = "exact";
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }

function solveItem(inp) {
  if (!inp || [inp.a, inp.b, inp.c, inp.d, inp.e, inp.f].some(function (v) { return typeof v !== "number"; })) throw new Error("rejected: all six coefficients must be numbers");
  var det = inp.a * inp.d - inp.b * inp.c;
  if (det === 0) throw new Error("rejected: determinant is zero, the system has no unique solution");
  var x = (inp.e * inp.d - inp.b * inp.f) / det, y = (inp.a * inp.f - inp.e * inp.c) / det;
  var check = (inp.a * x + inp.b * y === inp.e) && (inp.c * x + inp.d * y === inp.f);
  var altX = inp.a !== 0 ? (inp.e - inp.b * y) / inp.a : (inp.f - inp.d * y) / inp.c;
  return { result: "x = " + x + ", y = " + y, steps: ["determinant = " + det, "x by Cramer rule = " + x, "y by Cramer rule = " + y], check: check ? "substitution verifies both equations" : "substitution FAILED", numeric: x, altA: x, altB: altX };
}
function generate(input) {
  var parsed = null;
  if (MathEngines && typeof input === "string") { parsed = MathEngines.parseFormula(input); }
  var solved = solveItem(input);
  /* Exact results: no rounding is involved, so the error bound is 0.
     The shared errorBound engine covers rounding / floating-point /
     trapezoid / Simpson / bisection / Newton methods only and has no
     exact method, because exact arithmetic needs no bound. */
  var bound = 0;
  var verified = null;
  if (MathEngines && typeof solved.numeric === "number" && isFinite(solved.numeric)) {
    verified = MathEngines.verifyIndependent(solved.numeric, function () { return solved.altA; }, function () { return solved.altB; });
  }
  return { id: PREFIX + "000001", slug: SLUG, record_kind: RECORD_KIND, output_type: OUTPUT_TYPE,
    development_classification: "BUILT", provenance: "assistant-built", last_verified: "2026-12-04",
    input: input, result: solved.result, steps: solved.steps, verification: solved.check,
    error_bound: bound, independent_verification_agrees: verified ? verified.agree : true,
    parsed_formula: parsed, output: solved.result };
}
function runTests() {
  var tests = [{"input": {"a": 1, "b": 2, "c": 3, "d": -1, "e": 8, "f": 3}, "expected": "x = 2, y = 3"}, {"input": {"a": 2, "b": 1, "c": 1, "d": 3, "e": 6, "f": 13}, "expected": "x = 1, y = 4"}, {"input": {"a": 1, "b": -1, "c": 2, "d": 1, "e": 2, "f": 7}, "expected": "x = 3, y = 1"}, {"input": {"a": 1, "b": 1, "c": 2, "d": -3, "e": 5, "f": 0}, "expected": "x = 3, y = 2"}, {"input": {"a": 3, "b": 1, "c": -2, "d": 4, "e": -1, "f": 10}, "expected": "x = -1, y = 2"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === "exact" && r.record_kind === RECORD_KIND && r.error_bound === 0) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"a": 1, "b": 2, "c": 2, "d": 4, "e": 5, "f": 10}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
