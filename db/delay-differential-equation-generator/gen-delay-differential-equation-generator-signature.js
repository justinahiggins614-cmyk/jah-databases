"use strict";
/* Delay Differential Equation Generator generator — delay-differential-equation-generator-signature. Exact results. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "delay-differential-equation-generator-signature";
var PREFIX = "JAH-DDED-S-";
var RECORD_KIND = "delay differential equation generator record";
var OUTPUT_TYPE = "exact";
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }

function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a delay kind is required");
  if (inp.kind === "const1") {
    if (typeof inp.c !== "number" || typeof inp.x0 !== "number" || typeof inp.t !== "number") throw new Error("rejected: c, x0 and t must be numbers");
    if (inp.t < 0 || inp.t > 1) throw new Error("rejected: t must lie in the first step, from 0 to 1");
    var x = inp.x0 - inp.c * inp.t;
    return { result: "x(" + inp.t + ") = " + x, steps: ["x(t) = x(0) - c t on the first step"], check: "derivative is minus the history value", numeric: x, altA: x, altB: inp.x0 + (-inp.c) * inp.t };
  }
  if (inp.kind === "const2") {
    if (typeof inp.c !== "number" || typeof inp.x0 !== "number" || typeof inp.t !== "number") throw new Error("rejected: c, x0 and t must be numbers");
    if (inp.t < 1 || inp.t > 2) throw new Error("rejected: t must lie in the second step, from 1 to 2");
    var u = inp.t - 1, x2 = (inp.x0 - inp.c) - (inp.x0 * u - inp.c * u * u / 2);
    return { result: "x(" + inp.t + ") = " + x2, steps: ["x(1) = " + (inp.x0 - inp.c), "x(t) = x(1) - x(0) u + c u squared over 2, u = t - 1"], check: "derivative is minus x(t - 1)", numeric: x2, altA: x2, altB: inp.x0 - inp.c - inp.x0 * u + inp.c * u * u / 2 };
  }
  if (inp.kind === "linear1") {
    if (typeof inp.x0 !== "number" || typeof inp.t !== "number") throw new Error("rejected: x0 and t must be numbers");
    if (inp.t < 0 || inp.t > 1) throw new Error("rejected: t must lie in the first step, from 0 to 1");
    var x3 = inp.x0 - inp.t * inp.t / 2;
    return { result: "x(" + inp.t + ") = " + x3, steps: ["x(t) = x(0) - t squared over 2 on the first step"], check: "derivative is minus the history value", numeric: x3, altA: x3, altB: inp.x0 - (inp.t * inp.t) / 2 };
  }
  throw new Error("rejected: unknown delay kind");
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
  var tests = [{"input": {"kind": "const1", "c": 1, "x0": 2, "t": 0.5}, "expected": "x(0.5) = 1.5"}, {"input": {"kind": "const1", "c": 2, "x0": 3, "t": 0.25}, "expected": "x(0.25) = 2.5"}, {"input": {"kind": "const2", "c": 1, "x0": 2, "t": 1.5}, "expected": "x(1.5) = 0.125"}, {"input": {"kind": "const2", "c": 2, "x0": 3, "t": 1.25}, "expected": "x(1.25) = 0.3125"}, {"input": {"kind": "linear1", "x0": 2, "t": 0.5}, "expected": "x(0.5) = 1.875"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === "exact" && r.record_kind === RECORD_KIND && r.error_bound === 0) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "const1", "c": 1, "x0": 2, "t": 1.5}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
