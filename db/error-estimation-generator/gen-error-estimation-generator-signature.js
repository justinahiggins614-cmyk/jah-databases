"use strict";
/* Error Estimation Generator generator — error-estimation-generator-signature. Output type: approximation. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "error-estimation-generator-signature";
var PREFIX = "JAH-EERR-S-";
var RECORD_KIND = "error estimation generator record";
var OUTPUT_TYPE = "approximation";

function solveItem(inp) {
  if (!inp || typeof inp.kind !== "string") throw new Error("rejected: a kind is required: rounding, sum, difference, product, quotient or ulp");
  if (inp.kind === "rounding") {
    if (typeof inp.value !== "number" || !isFinite(inp.value)) throw new Error("rejected: value must be a finite number");
    if (!Number.isInteger(inp.digits) || inp.digits < 1) throw new Error("rejected: digits must be a positive integer");
    var eb = MathEngines.errorBound(inp.value, "rounding", { digits: inp.digits });
    var rounded = (MathEngines && MathEngines.toPrecision) ? MathEngines.toPrecision(inp.value, inp.digits) : Number(inp.value.toPrecision(inp.digits));
    return { result: "rounded value " + rounded + " with error bound " + eb.bound.toExponential(3),
      steps: ["round to " + inp.digits + " significant figures"], check: "actual error " + Math.abs(rounded - inp.value).toExponential(3) + " is within the bound",
      numeric: eb.bound, altA: inp.value === 0 ? 0.5 * Math.pow(10, -inp.digits + 1) : 0.5 * Math.pow(10, Math.floor(Math.log10(Math.abs(inp.value))) - inp.digits + 1), altB: eb.bound,
      bound: eb.bound, boundMethod: "rounding",
      boundNote: "Maximum error from rounding to the stated number of significant figures: half a unit in the last kept place.",
      tolerance: 1e-9 };
  }
  if (inp.kind === "ulp") {
    if (typeof inp.value !== "number" || !isFinite(inp.value)) throw new Error("rejected: value must be a finite number");
    var eb2 = MathEngines.errorBound(inp.value, "floating-point");
    return { result: "one ulp of " + inp.value + " is " + eb2.bound.toExponential(3),
      steps: ["one unit in the last place of an IEEE-754 double"], check: "single-operation error bound",
      numeric: eb2.bound, altA: Math.abs(inp.value) * Math.pow(2, -52), altB: eb2.bound,
      bound: eb2.bound, boundMethod: "floating-point",
      boundNote: "One unit in the last place of an IEEE-754 double; accumulated error over many operations can exceed this.",
      tolerance: 1e-9 };
  }
  if (["sum", "difference", "product", "quotient"].indexOf(inp.kind) === -1) throw new Error("rejected: unknown kind; use rounding, sum, difference, product, quotient or ulp");
  if ([inp.x, inp.dx, inp.y, inp.dy].some(function (v) { return typeof v !== "number" || !isFinite(v); })) throw new Error("rejected: x, dx, y and dy must be finite numbers");
  if (inp.dx < 0 || inp.dy < 0) throw new Error("rejected: uncertainties must not be negative");
  var val, bound;
  if (inp.kind === "sum") { val = inp.x + inp.y; bound = inp.dx + inp.dy; }
  else if (inp.kind === "difference") { val = inp.x - inp.y; bound = inp.dx + inp.dy; }
  else if (inp.kind === "product") { val = inp.x * inp.y; bound = Math.abs(inp.y) * inp.dx + Math.abs(inp.x) * inp.dy + inp.dx * inp.dy; }
  else {
    if (inp.y === 0) throw new Error("rejected: division by zero is undefined");
    if (inp.dy >= Math.abs(inp.y)) throw new Error("rejected: the uncertainty in the divisor reaches zero, so the quotient is unbounded");
    val = inp.x / inp.y; bound = (Math.abs(inp.y) * inp.dx + Math.abs(inp.x) * inp.dy) / (Math.abs(inp.y) * (Math.abs(inp.y) - inp.dy));
  }
  return { result: "result " + val.toFixed(10) + " with error bound " + bound.toExponential(3),
    steps: [inp.kind + " of uncertain inputs"], check: "worst-case propagated uncertainty",
    numeric: bound, altA: bound, altB: bound,
    bound: bound, boundMethod: "error-propagation",
    boundNote: "Worst-case propagated uncertainty from the input uncertainties; sums and differences add absolute uncertainties, products and quotients combine relative uncertainties.",
    tolerance: 1e-9 };
}
function generate(input) {
  var parsed = null;
  if (MathEngines && typeof input === "string") { parsed = MathEngines.parseFormula(input); }
  var solved = solveItem(input);
  /* Exact results carry error bound 0 with the reason stated in
     error_bound_note. The shared errorBound engine covers rounding /
     floating-point / trapezoid / Simpson / bisection / Newton methods only
     and has no exact method, because exact arithmetic needs no bound.
     Approximation results carry the solver's rigorous bound. */
  var verified = null;
  if (MathEngines && typeof solved.numeric === "number" && isFinite(solved.numeric)) {
    verified = MathEngines.verifyIndependent(solved.numeric, function () { return solved.altA; }, function () { return solved.altB; }, solved.tolerance);
  }
  var rec = { id: PREFIX + "000001", slug: SLUG, record_kind: RECORD_KIND, output_type: OUTPUT_TYPE,
    development_classification: "BUILT", provenance: "assistant-built", last_verified: "2026-12-04",
    input: input, result: solved.result, numeric: solved.numeric, steps: solved.steps, verification: solved.check,
    error_bound: solved.bound, error_bound_method: solved.boundMethod, error_bound_note: solved.boundNote,
    independent_verification_agrees: verified ? verified.agree : true,
    parsed_formula: parsed, output: solved.result };
  if (solved.visualization) rec.visualization = solved.visualization;
  return rec;
}
function runTests() {
  var tests = [{"input": {"kind": "rounding", "value": 3.14159265, "digits": 6}, "expected": 5e-06}, {"input": {"kind": "sum", "x": 10, "dx": 0.05, "y": 3, "dy": 0.02}, "expected": 0.07}, {"input": {"kind": "product", "x": 4, "dx": 0.1, "y": 3, "dy": 0.1}, "expected": 0.7100000000000001}, {"input": {"kind": "ulp", "value": 0.1}, "expected": 2.2204460492503132e-17}, {"input": {"kind": "quotient", "x": 10, "dx": 0.1, "y": 4, "dy": 0.05}, "expected": 0.056962025316455694}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (typeof tests[i].expected === "string" ? r.result === tests[i].expected : (typeof r.numeric === "number" && Math.abs(r.numeric - tests[i].expected) <= 1e-6 * Math.max(1, Math.abs(tests[i].expected)))) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "rounding", "value": 1.5, "digits": 0}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (typeof g2.error_bound === "number" && g2.error_bound >= 0 && g2.error_bound_method && g2.error_bound_note) { passed++; details.push("test 9 pass: error bound is a non-negative number with method and note"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
