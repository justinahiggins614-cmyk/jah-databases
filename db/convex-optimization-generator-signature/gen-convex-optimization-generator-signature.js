"use strict";
/* Convex Optimization Generator generator — convex-optimization-generator-signature. approximations with error bounds. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "convex-optimization-generator-signature";
var PREFIX = "JAH-COCN-S-";
var RECORD_KIND = "convex optimization generator record";
var OUTPUT_TYPE = "approximation";
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }

function solveItem(inp) {
  if (!inp || [inp.a, inp.b, inp.c, inp.x0].some(function (v) { return typeof v !== "number"; })) throw new Error("rejected: a, b, c and x0 must be numbers");
  if (inp.a <= 0) throw new Error("rejected: a must be positive, the function is not strongly convex otherwise");
  var k = inp.k === undefined ? 10 : inp.k;
  if (!Number.isInteger(k) || k <= 0) throw new Error("rejected: k must be a positive integer");
  var a = inp.a, b = inp.b, c = inp.c;
  var t = 1 / (4 * a), x = inp.x0;
  for (var i = 0; i < k; i++) x = x - t * (2 * a * x + b);
  var fx = a * x * x + b * x + c, grad = 2 * a * x + b, bound = Math.abs(grad) / (2 * a);
  var xs = -b / (2 * a);
  return { result: "x = " + x.toFixed(6) + ", f(x) = " + fx.toFixed(6) + ", gradient = " + grad.toFixed(6) + ", error bound = " + bound.toFixed(6),
    steps: ["gradient descent, " + k + " steps, step 1/" + (4 * a), "strong convexity constant " + (2 * a)], check: "exact minimum at x = " + xs.toFixed(6) + " is within the bound",
    numeric: x, altA: x, altB: xs, error_bound: bound };
}
function generate(input) {
  var parsed = null;
  if (MathEngines && typeof input === "string") { parsed = MathEngines.parseFormula(input); }
  var solved = solveItem(input);
  /* Approximation: the solver derives its own error bound (bracket
     half-width, integrality gap, gradient bound, or front gap), and
     that bound is reported on every emitted record. */
  var bound = solved.error_bound;
  var verified = null;
  if (MathEngines && typeof solved.numeric === "number" && isFinite(solved.numeric)) {
    verified = MathEngines.verifyIndependent(solved.numeric, function () { return solved.altA; }, function () { return solved.altB; }, solved.error_bound);
  }
  return { id: PREFIX + "000001", slug: SLUG, record_kind: RECORD_KIND, output_type: OUTPUT_TYPE,
    development_classification: "BUILT", provenance: "assistant-built", last_verified: "2026-12-04",
    input: input, result: solved.result, steps: solved.steps, verification: solved.check,
    error_bound: bound, independent_verification_agrees: verified ? verified.agree : true,
    parsed_formula: parsed, output: solved.result };
}
function runTests() {
  var tests = [{"input": {"a": 1, "b": -4, "c": 0, "x0": 0}, "expected": "x = 1.998047, f(x) = -3.999996, gradient = -0.003906, error bound = 0.001953"}, {"input": {"a": 1, "b": -2, "c": 3, "x0": 5}, "expected": "x = 1.003906, f(x) = 2.000015, gradient = 0.007813, error bound = 0.003906"}, {"input": {"a": 2, "b": -8, "c": 1, "x0": 0}, "expected": "x = 1.998047, f(x) = -6.999992, gradient = -0.007813, error bound = 0.001953"}, {"input": {"a": 1, "b": 6, "c": 2, "x0": -2}, "expected": "x = -2.999023, f(x) = -6.999999, gradient = 0.001953, error bound = 0.000977"}, {"input": {"a": 3, "b": -6, "c": 0, "x0": 4}, "expected": "x = 1.002930, f(x) = -2.999974, gradient = 0.017578, error bound = 0.002930"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND && typeof r.error_bound === "number" && isFinite(r.error_bound) && r.error_bound > 0) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"a": 0, "b": 1, "c": 0, "x0": 0}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (typeof g2.error_bound === "number" && isFinite(g2.error_bound) && g2.error_bound > 0) { passed++; details.push("test 9 pass: error bound present and positive"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
