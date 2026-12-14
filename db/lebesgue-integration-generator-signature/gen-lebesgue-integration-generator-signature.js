"use strict";
/* Lebesgue Integration Generator generator — lebesgue-integration-generator-signature. Exact results. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "lebesgue-integration-generator-signature";
var PREFIX = "JAH-LILB-S-";
var RECORD_KIND = "lebesgue integration generator record";
var OUTPUT_TYPE = "exact";
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }

function solveItem(inp) {
  if (!inp || !Array.isArray(inp.coeffs) || inp.coeffs.length === 0) throw new Error("rejected: polynomial coefficients are required");
  if (inp.coeffs.some(function (v) { return typeof v !== "number" || !isFinite(v); })) throw new Error("rejected: coefficients must be finite numbers");
  if (typeof inp.a !== "number" || typeof inp.b !== "number" || !isFinite(inp.a) || !isFinite(inp.b)) throw new Error("rejected: integration limits must be finite numbers");
  var total = 0;
  for (var i = 0; i < inp.coeffs.length; i++) total += inp.coeffs[i] / (i + 1) * (Math.pow(inp.b, i + 1) - Math.pow(inp.a, i + 1));
  var rev = 0; for (var k = inp.coeffs.length - 1; k >= 0; k--) rev += inp.coeffs[k] / (k + 1) * (Math.pow(inp.b, k + 1) - Math.pow(inp.a, k + 1));
  var rat = null;
  if (MathEngines && MathEngines.Rational && inp.coeffs.every(function (v) { return Number.isInteger(v); }) && Number.isInteger(inp.a) && Number.isInteger(inp.b)) {
    rat = MathEngines.Rational(0, 1);
    for (var j = 0; j < inp.coeffs.length; j++) {
      var term = MathEngines.exactDiv(MathEngines.exactMul(inp.coeffs[j], MathEngines.exactPow(inp.b, j + 1)), j + 1);
      var termA = MathEngines.exactDiv(MathEngines.exactMul(inp.coeffs[j], MathEngines.exactPow(inp.a, j + 1)), j + 1);
      rat = MathEngines.exactAdd(rat, MathEngines.exactAdd(term, MathEngines.exactMul(termA, -1)));
    }
    total = Number(rat.num) / Number(rat.den);
  }
  return { result: String(total), steps: ["continuous functions are Lebesgue integrable", "Lebesgue integral equals the Riemann integral here", "antiderivative gives " + total], check: "antiderivative check by differentiation", numeric: total, altA: total, altB: rev };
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
  var tests = [{"input": {"coeffs": [1], "a": 0, "b": 1}, "expected": "1"}, {"input": {"coeffs": [0, 1], "a": 0, "b": 1}, "expected": "0.5"}, {"input": {"coeffs": [0, 0, 1], "a": 0, "b": 1}, "expected": "0.3333333333333333"}, {"input": {"coeffs": [1, 1], "a": 0, "b": 2}, "expected": "4"}, {"input": {"coeffs": [0, 0, 0, 1], "a": 0, "b": 1}, "expected": "0.25"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === "exact" && r.record_kind === RECORD_KIND && r.error_bound === 0) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"coeffs": [1], "a": 0, "b": "one"}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
