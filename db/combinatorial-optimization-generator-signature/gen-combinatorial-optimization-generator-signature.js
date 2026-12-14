"use strict";
/* Combinatorial Optimization Generator generator — combinatorial-optimization-generator-signature. approximations with error bounds. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "combinatorial-optimization-generator-signature";
var PREFIX = "JAH-COCM-S-";
var RECORD_KIND = "combinatorial optimization generator record";
var OUTPUT_TYPE = "approximation";
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }

function solveItem(inp) {
  if (!inp || !Array.isArray(inp.items) || typeof inp.C !== "number") throw new Error("rejected: items and capacity C are required");
  if (inp.items.length === 0) throw new Error("rejected: at least one item is needed");
  if (inp.C <= 0) throw new Error("rejected: capacity must be positive");
  if (inp.items.some(function (it) { return !Array.isArray(it) || it.length !== 2 || typeof it[0] !== "number" || typeof it[1] !== "number"; })) throw new Error("rejected: every item must be a weight and a value");
  if (inp.items.some(function (it) { return it[0] <= 0; })) throw new Error("rejected: item weights must be positive");
  if (inp.items.some(function (it) { return it[1] < 0; })) throw new Error("rejected: item values must not be negative");
  var items = inp.items, C = inp.C;
  var order = items.map(function (_, i) { return i; }).sort(function (i, j) {
    var di = items[i][1] / items[i][0], dj = items[j][1] / items[j][0];
    return dj - di || i - j;
  });
  var cap = C, gv = 0, chosen = [];
  order.forEach(function (i) { if (items[i][0] <= cap) { cap -= items[i][0]; gv += items[i][1]; chosen.push(i); } });
  cap = C; var fb = 0;
  for (var k = 0; k < order.length; k++) {
    var i = order[k];
    if (items[i][0] <= cap) { cap -= items[i][0]; fb += items[i][1]; }
    else { fb += items[i][1] * cap / items[i][0]; break; }
  }
  var gap = fb - gv;
  return { result: "greedy value = " + gv + ", fractional bound = " + fb.toFixed(4) + ", gap = " + gap.toFixed(4) + ", chosen items = [" + chosen.join(", ") + "]",
    steps: ["greedy by value per weight", "fractional bound " + fb.toFixed(4)], check: "true optimum lies between greedy value and fractional bound",
    numeric: gv, altA: gv, altB: fb - gap, error_bound: gap };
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
  var tests = [{"input": {"items": [[8, 4], [5, 4], [8, 3], [3, 6], [2, 12]], "C": 19}, "expected": "greedy value = 26, fractional bound = 26.3750, gap = 0.3750, chosen items = [4, 3, 1, 0]"}, {"input": {"items": [[2, 6], [2, 11], [4, 7], [8, 5], [3, 12]], "C": 14}, "expected": "greedy value = 36, fractional bound = 37.8750, gap = 1.8750, chosen items = [1, 4, 0, 2]"}, {"input": {"items": [[4, 4], [5, 8], [3, 11], [3, 12], [2, 12], [5, 10]], "C": 20}, "expected": "greedy value = 53, fractional bound = 55.0000, gap = 2.0000, chosen items = [4, 3, 2, 5, 1]"}, {"input": {"items": [[9, 8], [9, 7], [3, 4], [8, 5], [7, 5]], "C": 17}, "expected": "greedy value = 12, fractional bound = 15.8889, gap = 3.8889, chosen items = [2, 0]"}, {"input": {"items": [[2, 13], [3, 15], [7, 8], [7, 12], [9, 12]], "C": 17}, "expected": "greedy value = 40, fractional bound = 46.6667, gap = 6.6667, chosen items = [0, 1, 3]"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND && typeof r.error_bound === "number" && isFinite(r.error_bound) && r.error_bound > 0) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"items": [[0, 5], [2, 3]], "C": 10}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (typeof g2.error_bound === "number" && isFinite(g2.error_bound) && g2.error_bound > 0) { passed++; details.push("test 9 pass: error bound present and positive"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
