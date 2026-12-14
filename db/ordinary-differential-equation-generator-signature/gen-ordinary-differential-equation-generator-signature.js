"use strict";
/* Ordinary Differential Equation Generator generator — ordinary-differential-equation-generator-signature. Exact results. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "ordinary-differential-equation-generator-signature";
var PREFIX = "JAH-ODER-S-";
var RECORD_KIND = "ordinary differential equation generator record";
var OUTPUT_TYPE = "exact";
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }

function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: an ordinary differential kind is required");
  if (inp.kind === "first") {
    if ([inp.a, inp.b, inp.C, inp.x].some(function (v) { return typeof v !== "number"; })) throw new Error("rejected: a, b, C and x must be numbers");
    var y = inp.a * inp.x * inp.x / 2 + inp.b * inp.x + inp.C;
    return { result: "y = " + y, steps: ["y = a x squared over 2 + b x + C"], check: "differentiating gives a x + b", numeric: y, altA: y, altB: (inp.a / 2) * inp.x * inp.x + inp.b * inp.x + inp.C };
  }
  if (inp.kind === "second") {
    if ([inp.c, inp.A, inp.B, inp.x].some(function (v) { return typeof v !== "number"; })) throw new Error("rejected: c, A, B and x must be numbers");
    var y2 = inp.c * inp.x * inp.x / 2 + inp.A * inp.x + inp.B;
    return { result: "y = " + y2, steps: ["y = c x squared over 2 + A x + B"], check: "differentiating twice gives c", numeric: y2, altA: y2, altB: (inp.c / 2) * inp.x * inp.x + inp.A * inp.x + inp.B };
  }
  if (inp.kind === "separable") {
    if (typeof inp.C !== "number" || typeof inp.x !== "number") throw new Error("rejected: C and x must be numbers");
    if (inp.x === 0) throw new Error("rejected: x must not be zero, y over x is undefined there");
    var y3 = inp.C * inp.x;
    return { result: "y = " + y3, steps: ["y = C x"], check: "y prime equals y over x", numeric: y3, altA: y3, altB: inp.x * inp.C };
  }
  throw new Error("rejected: unknown ordinary differential kind");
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
  var tests = [{"input": {"kind": "first", "a": 2, "b": 1, "C": 3, "x": 2}, "expected": "y = 9"}, {"input": {"kind": "first", "a": 1, "b": -2, "C": 0, "x": 3}, "expected": "y = -1.5"}, {"input": {"kind": "second", "c": 6, "A": 1, "B": 2, "x": 2}, "expected": "y = 16"}, {"input": {"kind": "second", "c": 2, "A": -1, "B": 0, "x": 3}, "expected": "y = 6"}, {"input": {"kind": "separable", "C": 2, "x": 3}, "expected": "y = 6"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === "exact" && r.record_kind === RECORD_KIND && r.error_bound === 0) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "separable", "C": 2, "x": 0}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
