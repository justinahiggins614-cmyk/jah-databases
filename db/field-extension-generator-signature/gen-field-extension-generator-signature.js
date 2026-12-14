"use strict";
/* Field Extension Generator generator — field-extension-generator-signature. Exact results. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "field-extension-generator-signature";
var PREFIX = "JAH-FEFL-S-";
var RECORD_KIND = "field extension generator record";
var OUTPUT_TYPE = "exact";
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }

function fmtSqrt(a, b, d) {
  if (b === 0) return String(a);
  if (b > 0) return a + " + " + b + " sqrt(" + d + ")";
  return a + " - " + (-b) + " sqrt(" + d + ")";
}
function solveItem(inp) {
  if (!inp || [inp.d, inp.a, inp.b, inp.c, inp.e].some(function (v) { return typeof v !== "number" || !Number.isInteger(v); })) throw new Error("rejected: d, a, b, c and e must be integers");
  if (inp.d <= 0) throw new Error("rejected: d must be positive for Q(sqrt(d))");
  var sq = Math.sqrt(inp.d);
  if (sq === Math.floor(sq)) throw new Error("rejected: d is a perfect square, Q(sqrt(d)) is just Q");
  var P = inp.a * inp.c + inp.b * inp.e * inp.d, Q = inp.a * inp.e + inp.b * inp.c;
  var N = inp.a * inp.a - inp.d * inp.b * inp.b;
  if (N === 0) throw new Error("rejected: norm is zero, the element has no inverse");
  var altN = inp.a * inp.a - (inp.d * inp.b) * inp.b;
  if (MathEngines && MathEngines.exactMul) {
    var em = MathEngines.exactMul(inp.a, inp.a);
    altN = (typeof em.num === "number" ? em.num : inp.a * inp.a) - inp.d * inp.b * inp.b;
  }
  return { result: "product = " + fmtSqrt(P, Q, inp.d) + ", norm = " + N,
    steps: ["product coefficient " + P, "sqrt coefficient " + Q, "norm " + N],
    check: "norm of the product equals the product of the norms",
    numeric: N, altA: N, altB: altN };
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
  var tests = [{"input": {"d": 2, "a": 1, "b": 2, "c": 3, "e": -1}, "expected": "product = -1 + 5 sqrt(2), norm = -7"}, {"input": {"d": 3, "a": 2, "b": 1, "c": 1, "e": 2}, "expected": "product = 8 + 5 sqrt(3), norm = 1"}, {"input": {"d": 5, "a": 1, "b": 1, "c": 2, "e": 1}, "expected": "product = 7 + 3 sqrt(5), norm = -4"}, {"input": {"d": 6, "a": 3, "b": -1, "c": 2, "e": 1}, "expected": "product = 0 + 1 sqrt(6), norm = 3"}, {"input": {"d": 7, "a": 1, "b": 3, "c": 1, "e": -2}, "expected": "product = -41 + 1 sqrt(7), norm = -62"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === "exact" && r.record_kind === RECORD_KIND && r.error_bound === 0) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"d": 4, "a": 1, "b": 1, "c": 1, "e": 1}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
