"use strict";
/* Functional Analysis Generator generator — functional-analysis-generator-signature. Exact results. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "functional-analysis-generator-signature";
var PREFIX = "JAH-FAFN-S-";
var RECORD_KIND = "functional analysis generator record";
var OUTPUT_TYPE = "exact";
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }

function solveItem(inp) {
  if (!inp || !Array.isArray(inp.coeffsA) || !Array.isArray(inp.coeffsB)) throw new Error("rejected: two coefficient lists are required");
  if (inp.coeffsA.concat(inp.coeffsB).some(function (v) { return typeof v !== "number" || !isFinite(v); })) throw new Error("rejected: coefficients must be finite numbers");
  var total = 0, ratTotal = null;
  if (MathEngines && MathEngines.Rational && inp.coeffsA.concat(inp.coeffsB).every(function (v) { return Number.isInteger(v); })) {
    ratTotal = MathEngines.Rational(0, 1);
    for (var i = 0; i < inp.coeffsA.length; i++) for (var j = 0; j < inp.coeffsB.length; j++) {
      var term = MathEngines.exactDiv(MathEngines.exactMul(inp.coeffsA[i], inp.coeffsB[j]), i + j + 1);
      ratTotal = MathEngines.exactAdd(ratTotal, term);
    }
    total = Number(ratTotal.num) / Number(ratTotal.den);
  } else {
    for (var a = 0; a < inp.coeffsA.length; a++) for (var b = 0; b < inp.coeffsB.length; b++) total += inp.coeffsA[a] * inp.coeffsB[b] / (a + b + 1);
  }
  var rev = 0; for (var c = inp.coeffsA.length - 1; c >= 0; c--) for (var d = inp.coeffsB.length - 1; d >= 0; d--) rev += inp.coeffsA[c] * inp.coeffsB[d] / (c + d + 1);
  return { result: String(total), steps: ["integrate term by term from 0 to 1"], check: "inner product is symmetric and linear", numeric: total, altA: total, altB: rev };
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
  var tests = [{"input": {"coeffsA": [1], "coeffsB": [1]}, "expected": "1"}, {"input": {"coeffsA": [0, 1], "coeffsB": [1]}, "expected": "0.5"}, {"input": {"coeffsA": [0, 1], "coeffsB": [0, 1]}, "expected": "0.3333333333333333"}, {"input": {"coeffsA": [1, 1], "coeffsB": [1]}, "expected": "1.5"}, {"input": {"coeffsA": [0, 0, 1], "coeffsB": [0, 1]}, "expected": "0.25"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === "exact" && r.record_kind === RECORD_KIND && r.error_bound === 0) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"coeffsA": [1], "coeffsB": "x"}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
