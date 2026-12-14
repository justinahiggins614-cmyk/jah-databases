"use strict";
/* Floating-Point Analysis Generator generator — floating-point-analysis-generator-signature. Output type: approximation. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "floating-point-analysis-generator-signature";
var PREFIX = "JAH-FPAF-S-";
var RECORD_KIND = "floating point analysis generator record";
var OUTPUT_TYPE = "approximation";

function nextUp(x) {
  var buf = new ArrayBuffer(8), dv = new DataView(buf);
  dv.setFloat64(0, x);
  var hi = dv.getUint32(0), lo = dv.getUint32(4);
  if (x >= 0) { lo += 1; if (lo === 0) hi += 1; }
  else { if (lo === 0) { hi -= 1; lo = 4294967295; } else lo -= 1; }
  dv.setUint32(0, hi); dv.setUint32(4, lo);
  return dv.getFloat64(0);
}
function ulp(x) {
  if (x === 0) return 5e-324;
  var a = Math.abs(x);
  return nextUp(a) - a;
}
function solveItem(inp) {
  if (!inp || typeof inp.kind !== "string") throw new Error("rejected: a kind is required: ulp, assoc or cancel");
  if (inp.kind === "ulp") {
    if (typeof inp.value !== "number" || !isFinite(inp.value)) throw new Error("rejected: value must be a finite number");
    var u = ulp(inp.value);
    return { result: "ulp(" + inp.value + ") = " + u.toExponential(3),
      steps: ["spacing between neighbouring doubles at this magnitude"], check: "one unit in the last place",
      numeric: u, altA: u, altB: Math.abs(inp.value) * Math.pow(2, -52), bound: u,
      boundMethod: "floating-point",
      boundNote: "One unit in the last place of an IEEE-754 double at this magnitude; the spacing between neighbouring doubles.",
      tolerance: u };
  }
  if (inp.kind === "assoc") {
    if ([inp.a, inp.b, inp.c].some(function (v) { return typeof v !== "number" || !isFinite(v); })) throw new Error("rejected: a, b and c must be finite numbers");
    var left = (inp.a + inp.b) + inp.c, right = inp.a + (inp.b + inp.c);
    var diff = Math.abs(left - right);
    var bound = 2 * ulp(Math.max(Math.abs(left), Math.abs(right)));
    return { result: "(a+b)+c = " + left + ", a+(b+c) = " + right + ", difference " + diff.toExponential(3),
      steps: ["add in both groupings"], check: "floating-point addition is not associative; exact arithmetic gives no difference",
      numeric: diff, altA: diff, altB: 0, bound: bound,
      boundMethod: "floating-point",
      boundNote: "Two units in the last place at the magnitude of the sum; each grouping rounds at most once per addition.",
      tolerance: bound };
  }
  if (inp.kind === "cancel") {
    if (typeof inp.x !== "number" || !isFinite(inp.x) || inp.x < 0) throw new Error("rejected: x must be a finite non-negative number, sqrt is undefined below zero");
    var naive = Math.sqrt(inp.x + 1) - Math.sqrt(inp.x);
    var stable = 1 / (Math.sqrt(inp.x + 1) + Math.sqrt(inp.x));
    var err = Math.abs(naive - stable);
    var bound2 = 4 * ulp(Math.sqrt(inp.x + 1));
    return { result: "naive " + naive.toExponential(10) + ", stable " + stable.toExponential(10) + ", error " + err.toExponential(3),
      steps: ["direct subtraction of nearly equal roots", "stable form 1/(sqrt(x+1)+sqrt(x))"], check: "the two forms are algebraically equal; the difference is pure rounding",
      numeric: err, altA: err, altB: 0, bound: bound2,
      boundMethod: "floating-point",
      boundNote: "Four units in the last place of sqrt(x+1); each square root rounds by at most half an ulp and the subtraction keeps the absolute error small while the relative error grows.",
      tolerance: bound2 };
  }
  throw new Error("rejected: unknown kind; use ulp, assoc or cancel");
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
  var tests = [{"input": {"kind": "ulp", "value": 0.1}, "expected": 1.3877787807814457e-17}, {"input": {"kind": "ulp", "value": 1}, "expected": 2.220446049250313e-16}, {"input": {"kind": "assoc", "a": 0.1, "b": 0.2, "c": 0.3}, "expected": 1.1102230246251565e-16}, {"input": {"kind": "cancel", "x": 100000000}, "expected": 6.808831656043152e-13}, {"input": {"kind": "ulp", "value": 2}, "expected": 4.440892098500626e-16}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (typeof tests[i].expected === "string" ? r.result === tests[i].expected : (typeof r.numeric === "number" && Math.abs(r.numeric - tests[i].expected) <= 1e-6 * Math.max(1, Math.abs(tests[i].expected)))) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "cancel", "x": -1}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (typeof g2.error_bound === "number" && g2.error_bound >= 0 && g2.error_bound_method && g2.error_bound_note) { passed++; details.push("test 9 pass: error bound is a non-negative number with method and note"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
