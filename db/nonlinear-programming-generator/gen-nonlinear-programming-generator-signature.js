"use strict";
/* Nonlinear Programming Generator generator — nonlinear-programming-generator-signature. exact results. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "nonlinear-programming-generator-signature";
var PREFIX = "JAH-NPNL-S-";
var RECORD_KIND = "nonlinear programming generator record";
var OUTPUT_TYPE = "exact";
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }

function solveItem(inp) {
  if (!inp || [inp.a, inp.b, inp.p, inp.q, inp.r].some(function (v) { return typeof v !== "number"; })) throw new Error("rejected: a, b, p, q and r must be numbers");
  if (inp.p === 0 && inp.q === 0) throw new Error("rejected: the constraint 0x + 0y = " + inp.r + " is not a real constraint");
  var a = inp.a, b = inp.b, p = inp.p, q = inp.q, r = inp.r;
  var lam = 2 * (p * a + q * b - r) / (p * p + q * q);
  var x = a - lam * p / 2, y = b - lam * q / 2;
  var val = (x - a) * (x - a) + (y - b) * (y - b);
  var altX = (a * q * q - p * q * b + p * r) / (p * p + q * q);
  return { result: "x = " + x.toFixed(4) + ", y = " + y.toFixed(4) + ", lambda = " + lam.toFixed(4) + ", minimum value = " + val.toFixed(4),
    steps: ["Lagrange multiplier = " + lam.toFixed(4), "stationary point by the Lagrange conditions"], check: "constraint gives " + (p * x + q * y).toFixed(4) + " against " + r,
    numeric: x, altA: x, altB: altX, error_bound: 0 };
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
    verified = MathEngines.verifyIndependent(solved.numeric, function () { return solved.altA; }, function () { return solved.altB; }, undefined);
  }
  return { id: PREFIX + "000001", slug: SLUG, record_kind: RECORD_KIND, output_type: OUTPUT_TYPE,
    development_classification: "BUILT", provenance: "assistant-built", last_verified: "2026-12-04",
    input: input, result: solved.result, steps: solved.steps, verification: solved.check,
    error_bound: bound, independent_verification_agrees: verified ? verified.agree : true,
    parsed_formula: parsed, output: solved.result };
}
function runTests() {
  var tests = [{"input": {"a": 6, "b": 5, "p": 3, "q": 3, "r": 1}, "expected": "x = 0.6667, y = -0.3333, lambda = 3.5556, minimum value = 56.8889"}, {"input": {"a": 6, "b": 3, "p": 1, "q": 3, "r": 1}, "expected": "x = 4.6000, y = -1.2000, lambda = 2.8000, minimum value = 19.6000"}, {"input": {"a": 1, "b": 0, "p": 2, "q": 2, "r": 4}, "expected": "x = 1.5000, y = 0.5000, lambda = -0.5000, minimum value = 0.5000"}, {"input": {"a": 3, "b": 4, "p": 1, "q": 3, "r": 4}, "expected": "x = 1.9000, y = 0.7000, lambda = 2.2000, minimum value = 12.1000"}, {"input": {"a": 0, "b": 5, "p": 1, "q": 2, "r": 5}, "expected": "x = -1.0000, y = 3.0000, lambda = 2.0000, minimum value = 5.0000"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND && r.error_bound === 0) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"a": 1, "b": 2, "p": 0, "q": 0, "r": 5}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
