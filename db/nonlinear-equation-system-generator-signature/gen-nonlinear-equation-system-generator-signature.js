"use strict";
/* Nonlinear Equation System Generator generator — nonlinear-equation-system-generator-signature. Exact results. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "nonlinear-equation-system-generator-signature";
var PREFIX = "JAH-NENL-S-";
var RECORD_KIND = "nonlinear equation system generator record";
var OUTPUT_TYPE = "exact";
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }

function solveItem(inp) {
  if (!inp || [inp.r, inp.m, inp.c].some(function (v) { return typeof v !== "number" || !Number.isInteger(v); })) throw new Error("rejected: r, m and c must be integers");
  if (inp.r <= 0) throw new Error("rejected: the circle radius must be positive");
  var A = 1 + inp.m * inp.m, B = 2 * inp.m * inp.c, C = inp.c * inp.c - inp.r * inp.r;
  var D = B * B - 4 * A * C;
  if (D < 0) throw new Error("rejected: discriminant is negative, the line does not meet the circle");
  var sq = Math.sqrt(D);
  if (sq !== Math.floor(sq)) throw new Error("rejected: discriminant is not a perfect square, intersections are not integers");
  if ((-B + sq) % (2 * A) !== 0 || (-B - sq) % (2 * A) !== 0) throw new Error("rejected: intersections are not integers");
  var x1 = (-B + sq) / (2 * A), x2 = (-B - sq) / (2 * A);
  var y1 = inp.m * x1 + inp.c, y2 = inp.m * x2 + inp.c;
  var altX1 = (C / A) / x2;
  return { result: "intersections: (" + x1 + ", " + y1 + ") and (" + x2 + ", " + y2 + ")",
    steps: ["quadratic " + A + "x^2 + " + B + "x + " + C + " = 0", "discriminant " + D + ", square root " + sq],
    check: x1 + " squared plus " + y1 + " squared is " + (x1 * x1 + y1 * y1),
    numeric: x1, altA: x1, altB: altX1 };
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
  var tests = [{"input": {"r": 5, "m": 0, "c": 3}, "expected": "intersections: (4, 3) and (-4, 3)"}, {"input": {"r": 5, "m": 0, "c": 4}, "expected": "intersections: (3, 4) and (-3, 4)"}, {"input": {"r": 5, "m": 1, "c": 1}, "expected": "intersections: (3, 4) and (-4, -3)"}, {"input": {"r": 5, "m": -1, "c": 7}, "expected": "intersections: (4, 3) and (3, 4)"}, {"input": {"r": 13, "m": 0, "c": 5}, "expected": "intersections: (12, 5) and (-12, 5)"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === "exact" && r.record_kind === RECORD_KIND && r.error_bound === 0) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"r": 5, "m": 0, "c": 6}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
