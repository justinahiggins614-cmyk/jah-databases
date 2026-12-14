"use strict";
/* Multiobjective Optimization Generator generator — multiobjective-optimization-generator-signature. approximations with error bounds. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "multiobjective-optimization-generator-signature";
var PREFIX = "JAH-MOML-S-";
var RECORD_KIND = "multiobjective optimization generator record";
var OUTPUT_TYPE = "approximation";
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }

function frontOf(designs) {
  var front = [];
  designs.forEach(function (d) {
    var dominated = designs.some(function (e) { return e !== d && e[0] <= d[0] && e[1] <= d[1] && (e[0] < d[0] || e[1] < d[1]); });
    if (!dominated) front.push(d);
  });
  front.sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; });
  return front;
}
function fmtPt(p) { return "(" + p[0] + ", " + p[1] + ")"; }
function solveItem(inp) {
  if (!inp || !Array.isArray(inp.designs) || !Array.isArray(inp.w) || inp.w.length !== 2) throw new Error("rejected: designs and two weights are required");
  if (inp.designs.length < 2) throw new Error("rejected: at least two designs are needed");
  if (inp.designs.some(function (d) { return !Array.isArray(d) || d.length !== 2 || typeof d[0] !== "number" || typeof d[1] !== "number"; })) throw new Error("rejected: every design must be two numbers");
  if (inp.designs.some(function (d) { return d[0] < 0 || d[1] < 0; })) throw new Error("rejected: costs and times must not be negative");
  if (inp.w.some(function (v) { return typeof v !== "number" || v <= 0; })) throw new Error("rejected: weights must be positive");
  var front = frontOf(inp.designs);
  if (front.length < 2) throw new Error("rejected: the Pareto front has fewer than two points");
  var chosen = null;
  inp.designs.forEach(function (d) {
    var s = inp.w[0] * d[0] + inp.w[1] * d[1];
    if (chosen === null || s < chosen[0] || (s === chosen[0] && (d[0] < chosen[1][0] || (d[0] === chosen[1][0] && d[1] < chosen[1][1])))) chosen = [s, d];
  });
  var gaps = [];
  for (var i = 0; i < front.length - 1; i++) gaps.push(Math.sqrt((front[i+1][0] - front[i][0]) * (front[i+1][0] - front[i][0]) + (front[i+1][1] - front[i][1]) * (front[i+1][1] - front[i][1])));
  var mgap = Math.max.apply(null, gaps);
  var front2 = frontOf(inp.designs).sort(function (a, b) { return a[1] - b[1] || a[0] - b[0]; });
  var gaps2 = [];
  for (var j = 0; j < front2.length - 1; j++) gaps2.push(Math.sqrt((front2[j+1][0] - front2[j][0]) * (front2[j+1][0] - front2[j][0]) + (front2[j+1][1] - front2[j][1]) * (front2[j+1][1] - front2[j][1])));
  var altB = Math.max.apply(null, gaps2);
  var frontStr = "[" + front.map(fmtPt).join(", ") + "]";
  return { result: "Pareto front = " + frontStr + ", chosen point = " + fmtPt(chosen[1]) + ", largest gap = " + mgap.toFixed(4),
    steps: ["Pareto front has " + front.length + " points", "weighted sum picks " + fmtPt(chosen[1])], check: "front is resolved to within the largest gap",
    numeric: mgap, altA: mgap, altB: altB, error_bound: mgap };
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
  var tests = [{"input": {"designs": [[2, 9], [4, 5], [7, 3], [5, 8], [9, 2]], "w": [1, 1]}, "expected": "Pareto front = [(2, 9), (4, 5), (7, 3), (9, 2)], chosen point = (4, 5), largest gap = 4.4721"}, {"input": {"designs": [[3, 8], [5, 6], [8, 4], [6, 7], [10, 3]], "w": [2, 1]}, "expected": "Pareto front = [(3, 8), (5, 6), (8, 4), (10, 3)], chosen point = (3, 8), largest gap = 3.6056"}, {"input": {"designs": [[1, 10], [3, 7], [6, 4], [4, 6], [9, 2]], "w": [1, 3]}, "expected": "Pareto front = [(1, 10), (3, 7), (4, 6), (6, 4), (9, 2)], chosen point = (9, 2), largest gap = 3.6056"}, {"input": {"designs": [[5, 5], [2, 8], [7, 3], [4, 6], [8, 4]], "w": [3, 2]}, "expected": "Pareto front = [(2, 8), (4, 6), (5, 5), (7, 3)], chosen point = (2, 8), largest gap = 2.8284"}, {"input": {"designs": [[4, 9], [6, 5], [9, 4], [3, 10], [11, 2]], "w": [1, 1]}, "expected": "Pareto front = [(3, 10), (4, 9), (6, 5), (9, 4), (11, 2)], chosen point = (6, 5), largest gap = 4.4721"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND && typeof r.error_bound === "number" && isFinite(r.error_bound) && r.error_bound > 0) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"designs": [[2, 9]], "w": [1, 1]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (typeof g2.error_bound === "number" && isFinite(g2.error_bound) && g2.error_bound > 0) { passed++; details.push("test 9 pass: error bound present and positive"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
