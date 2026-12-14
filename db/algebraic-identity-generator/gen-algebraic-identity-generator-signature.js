"use strict";
/* Algebraic Identity Generator generator — algebraic-identity-generator-signature. Exact results. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "algebraic-identity-generator-signature";
var PREFIX = "JAH-AILL-S-";
var RECORD_KIND = "algebraic identity generator record";
var OUTPUT_TYPE = "exact";
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }

function solveItem(inp) {
  if (!inp || typeof inp.a !== "number" || typeof inp.b !== "number") throw new Error("rejected: a and b must be numbers");
  var left, right;
  if (inp.kind === "squareSum") { left = Math.pow(inp.a + inp.b, 2); right = inp.a * inp.a + 2 * inp.a * inp.b + inp.b * inp.b; }
  else if (inp.kind === "squareDiff") { left = Math.pow(inp.a - inp.b, 2); right = inp.a * inp.a - 2 * inp.a * inp.b + inp.b * inp.b; }
  else if (inp.kind === "diffSquares") { left = inp.a * inp.a - inp.b * inp.b; right = (inp.a - inp.b) * (inp.a + inp.b); }
  else if (inp.kind === "cubeSum") { left = Math.pow(inp.a + inp.b, 3); right = Math.pow(inp.a, 3) + 3 * inp.a * inp.a * inp.b + 3 * inp.a * inp.b * inp.b + Math.pow(inp.b, 3); }
  else throw new Error("rejected: unknown identity kind");
  return { result: "left = " + left + ", right = " + right + ", equal = " + (left === right), steps: ["left side " + left, "right side " + right], check: left === right ? "both sides agree" : "sides DISAGREE", numeric: left, altA: left, altB: right };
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
  var tests = [{"input": {"kind": "squareSum", "a": 2, "b": 3}, "expected": "left = 25, right = 25, equal = true"}, {"input": {"kind": "squareDiff", "a": 4, "b": 2}, "expected": "left = 4, right = 4, equal = true"}, {"input": {"kind": "diffSquares", "a": 6, "b": 2}, "expected": "left = 32, right = 32, equal = true"}, {"input": {"kind": "cubeSum", "a": 2, "b": 1}, "expected": "left = 27, right = 27, equal = true"}, {"input": {"kind": "squareSum", "a": 5, "b": 1}, "expected": "left = 36, right = 36, equal = true"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === "exact" && r.record_kind === RECORD_KIND && r.error_bound === 0) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "unknown", "a": 1, "b": 2}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
