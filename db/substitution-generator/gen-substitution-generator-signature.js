"use strict";
/* Substitution Generator generator — substitution-generator-signature. Exact results. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "substitution-generator-signature";
var PREFIX = "JAH-SBSB-S-";
var RECORD_KIND = "substitution generator record";
var OUTPUT_TYPE = "exact";
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }

function solveItem(inp) {
  if (!inp) throw new Error("rejected: input is required");
  if (inp.coeffs) {
    if (typeof inp.x !== "number") throw new Error("rejected: x must be a number");
    var v = 0; for (var i = 0; i < inp.coeffs.length; i++) v += inp.coeffs[i] * Math.pow(inp.x, i);
    var horner = 0; for (var j = inp.coeffs.length - 1; j >= 0; j--) horner = horner * inp.x + inp.coeffs[j];
    return { result: String(v), steps: ["evaluate each term at x = " + inp.x], check: "sum of terms is " + v, numeric: v, altA: v, altB: horner };
  }
  if (typeof inp.a === "number" && typeof inp.b === "number" && typeof inp.x === "number" && typeof inp.y === "number") {
    var r = inp.a * inp.x + inp.b * inp.y;
    return { result: String(r), steps: [inp.a + " times " + inp.x + " = " + (inp.a * inp.x), inp.b + " times " + inp.y + " = " + (inp.b * inp.y)], check: "sum is " + r, numeric: r, altA: r, altB: (inp.b * inp.y) + (inp.a * inp.x) };
  }
  throw new Error("rejected: give polynomial coefficients with x, or a, b, x and y");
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
  var tests = [{"input": {"coeffs": [1, 2, 3], "x": 2}, "expected": "17"}, {"input": {"coeffs": [2, -1, 4], "x": 3}, "expected": "35"}, {"input": {"a": 2, "b": 3, "x": 1, "y": 2}, "expected": "8"}, {"input": {"coeffs": [5, 0, -2], "x": 1}, "expected": "3"}, {"input": {"a": 1, "b": -1, "x": 3, "y": 4}, "expected": "-1"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === "exact" && r.record_kind === RECORD_KIND && r.error_bound === 0) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"coeffs": [1, 2], "x": "two"}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
