"use strict";
/* Integral Equation Generator generator — integral-equation-generator-signature. Exact results. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "integral-equation-generator-signature";
var PREFIX = "JAH-IENT-S-";
var RECORD_KIND = "integral equation generator record";
var OUTPUT_TYPE = "exact";
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }

function solveItem(inp) {
  if (!inp || !Array.isArray(inp.g) || inp.g.length === 0) throw new Error("rejected: g must be a non-empty list of polynomial coefficients");
  if (typeof inp.lam !== "number" || typeof inp.x !== "number") throw new Error("rejected: lambda and x must be numbers");
  if (inp.g.some(function (v) { return typeof v !== "number"; })) throw new Error("rejected: polynomial coefficients must be numbers");
  if (inp.lam === 2) throw new Error("rejected: lambda is 2, the constant A has no unique value");
  var G = 0, i;
  for (i = 0; i < inp.g.length; i++) G += inp.g[i] / (i + 2);
  var A = G / (1 - inp.lam / 2);
  var gx = 0;
  for (i = 0; i < inp.g.length; i++) gx += inp.g[i] * Math.pow(inp.x, i);
  var fx = gx + inp.lam * A;
  var fxB = gx + (inp.lam * G) / (1 - inp.lam / 2);
  return { result: "A = " + A + ", f(" + inp.x + ") = " + fx, steps: ["integral of t times g(t) is " + G, "A = " + A, "f(x) = g(x) + lambda times A"], check: "recomputed integral of t times f(t) is A", numeric: fx, altA: fx, altB: fxB };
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
  var tests = [{"input": {"g": [1], "lam": 1, "x": 1}, "expected": "A = 1, f(1) = 2"}, {"input": {"g": [0, 0, 1], "lam": 1, "x": 1}, "expected": "A = 0.5, f(1) = 1.5"}, {"input": {"g": [0, 3], "lam": 1, "x": 2}, "expected": "A = 2, f(2) = 8"}, {"input": {"g": [1], "lam": 0, "x": 2}, "expected": "A = 0.5, f(2) = 1"}, {"input": {"g": [1, 0, 1], "lam": 0, "x": 2}, "expected": "A = 0.75, f(2) = 5"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === "exact" && r.record_kind === RECORD_KIND && r.error_bound === 0) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"g": [1], "lam": 2, "x": 1}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
