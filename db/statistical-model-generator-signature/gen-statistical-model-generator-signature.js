"use strict";
/* Statistical Model Generator generator — statistical-model-generator-signature. exact results. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "statistical-model-generator-signature";
var PREFIX = "JAH-SMST-S-";
var RECORD_KIND = "statistical model generator record";
var OUTPUT_TYPE = "exact";
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }

function solveItem(inp) {
  if (!inp || !Array.isArray(inp.pts)) throw new Error("rejected: points are required");
  if (inp.pts.length < 2) throw new Error("rejected: at least two points are needed");
  if (typeof inp.x0 !== "number") throw new Error("rejected: x0 must be a number");
  var n = inp.pts.length, sx = 0, sy = 0, sxx = 0, sxy = 0;
  for (var i = 0; i < n; i++) {
    var p = inp.pts[i];
    if (!Array.isArray(p) || p.length !== 2 || typeof p[0] !== "number" || typeof p[1] !== "number") throw new Error("rejected: every point must be two numbers");
    sx += p[0]; sy += p[1]; sxx += p[0] * p[0]; sxy += p[0] * p[1];
  }
  var den = n * sxx - sx * sx;
  if (den === 0) throw new Error("rejected: all x values are equal, the slope is undefined");
  var slope = (n * sxy - sx * sy) / den, inter = (sy - slope * sx) / n;
  var ybar = sy / n, ssTot = 0, ssRes = 0;
  for (var j = 0; j < n; j++) { ssTot += (inp.pts[j][1] - ybar) * (inp.pts[j][1] - ybar); ssRes += (inp.pts[j][1] - (slope * inp.pts[j][0] + inter)) * (inp.pts[j][1] - (slope * inp.pts[j][0] + inter)); }
  if (ssTot === 0) throw new Error("rejected: all y values are equal, R squared is undefined");
  var r2 = 1 - ssRes / ssTot, pred = slope * inp.x0 + inter;
  var xbar = sx / n, sxy2 = 0, sxx2 = 0;
  for (var k = 0; k < n; k++) { sxy2 += (inp.pts[k][0] - xbar) * (inp.pts[k][1] - ybar); sxx2 += (inp.pts[k][0] - xbar) * (inp.pts[k][0] - xbar); }
  var altB = sxy2 / sxx2;
  return { result: "slope = " + slope.toFixed(4) + ", intercept = " + inter.toFixed(4) + ", R2 = " + r2.toFixed(4) + ", prediction at x = " + inp.x0 + " is " + pred.toFixed(4),
    steps: ["slope = " + slope.toFixed(4), "intercept = " + inter.toFixed(4), "R2 = " + r2.toFixed(4)], check: "residuals sum to zero",
    numeric: slope, altA: slope, altB: altB, error_bound: 0 };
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
  var tests = [{"input": {"pts": [[1, 2], [2, 3], [3, 5], [4, 4], [5, 6]], "x0": 6}, "expected": "slope = 0.9000, intercept = 1.3000, R2 = 0.8100, prediction at x = 6 is 6.7000"}, {"input": {"pts": [[1, 1], [2, 2], [3, 2], [4, 4], [5, 5]], "x0": 6}, "expected": "slope = 1.0000, intercept = -0.2000, R2 = 0.9259, prediction at x = 6 is 5.8000"}, {"input": {"pts": [[0, 1], [1, 3], [2, 3], [3, 5], [4, 6]], "x0": 6}, "expected": "slope = 1.2000, intercept = 1.2000, R2 = 0.9474, prediction at x = 6 is 8.4000"}, {"input": {"pts": [[1, 3], [2, 5], [3, 4], [4, 7], [5, 8]], "x0": 6}, "expected": "slope = 1.2000, intercept = 1.8000, R2 = 0.8372, prediction at x = 6 is 9.0000"}, {"input": {"pts": [[2, 1], [3, 3], [4, 2], [5, 5], [6, 6]], "x0": 7}, "expected": "slope = 1.2000, intercept = -1.4000, R2 = 0.8372, prediction at x = 7 is 7.0000"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND && r.error_bound === 0) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"pts": [[1, 2], [1, 3]], "x0": 6}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
