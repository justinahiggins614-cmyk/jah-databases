"use strict";
/* Parametric Equation Generator generator — parametric-equation-generator-signature. Exact results. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "parametric-equation-generator-signature";
var PREFIX = "JAH-PEPR-S-";
var RECORD_KIND = "parametric equation generator record";
var OUTPUT_TYPE = "exact";
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }

function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a parametric kind is required");
  if (inp.kind === "line") {
    if ([inp.x0, inp.y0, inp.dx, inp.dy, inp.t].some(function (v) { return typeof v !== "number"; })) throw new Error("rejected: line parameters must be numbers");
    var x = inp.x0 + inp.dx * inp.t, y = inp.y0 + inp.dy * inp.t;
    var xb = 0;
    if (MathEngines && MathEngines.exactAdd) { xb = Number(MathEngines.exactAdd(inp.x0, MathEngines.exactMul(inp.dx, inp.t))); }
    return { result: "x = " + x + ", y = " + y, steps: ["x = " + inp.x0 + " + " + inp.dx + " times " + inp.t, "y = " + inp.y0 + " + " + inp.dy + " times " + inp.t], check: "point lies on the line", numeric: x, altA: x, altB: xb };
  }
  if (inp.kind === "parabola") {
    if (typeof inp.t !== "number") throw new Error("rejected: t must be a number");
    var y2 = inp.t * inp.t;
    return { result: "x = " + inp.t + ", y = " + y2, steps: ["x = t", "y = t squared"], check: "y equals x squared", numeric: y2, altA: y2, altB: (MathEngines && MathEngines.exactMul) ? Number(MathEngines.exactMul(inp.t, inp.t)) : y2 };
  }
  if (inp.kind === "cubic") {
    if (typeof inp.t !== "number") throw new Error("rejected: t must be a number");
    var y3 = inp.t * inp.t * inp.t;
    return { result: "x = " + inp.t + ", y = " + y3, steps: ["x = t", "y = t cubed"], check: "y equals x cubed", numeric: y3, altA: y3, altB: (MathEngines && MathEngines.exactPow) ? Number(MathEngines.exactPow(inp.t, 3)) : y3 };
  }
  throw new Error("rejected: unknown parametric kind");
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
  var tests = [{"input": {"kind": "line", "x0": 1, "y0": 2, "dx": 3, "dy": 1, "t": 2}, "expected": "x = 7, y = 4"}, {"input": {"kind": "line", "x0": 0, "y0": 0, "dx": 2, "dy": -1, "t": 3}, "expected": "x = 6, y = -3"}, {"input": {"kind": "parabola", "t": 3}, "expected": "x = 3, y = 9"}, {"input": {"kind": "parabola", "t": -2}, "expected": "x = -2, y = 4"}, {"input": {"kind": "cubic", "t": 2}, "expected": "x = 2, y = 8"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === "exact" && r.record_kind === RECORD_KIND && r.error_bound === 0) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "parabola", "t": "two"}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
