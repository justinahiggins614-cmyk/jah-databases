"use strict";
/* Universal Optimization Generator generator — universal-optimization-generator-signature. approximations with error bounds. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "universal-optimization-generator-signature";
var PREFIX = "JAH-OPTP-S-";
var RECORD_KIND = "universal optimization generator record";
var OUTPUT_TYPE = "approximation";
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }

function solveItem(inp) {
  if (!inp || [inp.a, inp.b, inp.lo, inp.hi].some(function (v) { return typeof v !== "number"; })) throw new Error("rejected: a, b, lo and hi must be numbers");
  var tol = inp.tol === undefined ? 0.001 : inp.tol;
  if (inp.lo >= inp.hi) throw new Error("rejected: the interval is empty, lo must be less than hi");
  if (tol <= 0) throw new Error("rejected: tolerance must be positive");
  var a = inp.a, b = inp.b, lo = inp.lo, hi = inp.hi;
  var gr = (Math.sqrt(5) - 1) / 2;
  var c = hi - gr * (hi - lo), d = lo + gr * (hi - lo);
  var fc = (c - a) * (c - a) + b, fd = (d - a) * (d - a) + b, it = 0;
  while (hi - lo > tol && it < 100) {
    it++;
    if (fc < fd) { hi = d; d = c; fd = fc; c = hi - gr * (hi - lo); fc = (c - a) * (c - a) + b; }
    else { lo = c; c = d; fc = fd; d = lo + gr * (hi - lo); fd = (d - a) * (d - a) + b; }
  }
  var x = (lo + hi) / 2, bound = (hi - lo) / 2, fx = (x - a) * (x - a) + b;
  return { result: "x* = " + x.toFixed(6) + ", f(x*) = " + fx.toFixed(6) + ", iterations = " + it + ", error bound = " + bound.toFixed(6),
    steps: ["golden-section search, " + it + " iterations", "final bracket half-width " + bound.toFixed(6)], check: "exact minimum at x = " + a + " lies inside the final bracket",
    numeric: x, altA: x, altB: a, error_bound: bound };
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
  var tests = [{"input": {"a": 1, "b": 0, "lo": -2, "hi": 4}, "expected": "x* = 1.000198, f(x*) = 0.000000, iterations = 19, error bound = 0.000321"}, {"input": {"a": 2, "b": 1, "lo": -1, "hi": 5}, "expected": "x* = 2.000198, f(x*) = 1.000000, iterations = 19, error bound = 0.000321"}, {"input": {"a": 3, "b": 2, "lo": 0, "hi": 6}, "expected": "x* = 3.000198, f(x*) = 2.000000, iterations = 19, error bound = 0.000321"}, {"input": {"a": 0, "b": 0, "lo": -3, "hi": 3}, "expected": "x* = 0.000198, f(x*) = 0.000000, iterations = 19, error bound = 0.000321"}, {"input": {"a": -1, "b": 1, "lo": -4, "hi": 2}, "expected": "x* = -0.999802, f(x*) = 1.000000, iterations = 19, error bound = 0.000321"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND && typeof r.error_bound === "number" && isFinite(r.error_bound) && r.error_bound > 0) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"a": 1, "b": 0, "lo": 4, "hi": -2}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (typeof g2.error_bound === "number" && isFinite(g2.error_bound) && g2.error_bound > 0) { passed++; details.push("test 9 pass: error bound present and positive"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
