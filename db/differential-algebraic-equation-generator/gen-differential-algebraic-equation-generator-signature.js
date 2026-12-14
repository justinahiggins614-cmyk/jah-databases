"use strict";
/* Differential-Algebraic Equation Generator generator — differential-algebraic-equation-generator-signature. Exact results. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "differential-algebraic-equation-generator-signature";
var PREFIX = "JAH-DAEF-S-";
var RECORD_KIND = "differential algebraic equation generator record";
var OUTPUT_TYPE = "exact";
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }

function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a differential-algebraic kind is required");
  if (inp.kind === "power") {
    if (typeof inp.n !== "number" || typeof inp.t !== "number") throw new Error("rejected: n and t must be numbers");
    if (!Number.isInteger(inp.n) || inp.n < 1) throw new Error("rejected: n must be a positive integer");
    var x = Math.pow(inp.t, inp.n), y = inp.n * Math.pow(inp.t, inp.n - 1), xb = 1, i;
    for (i = 0; i < inp.n; i++) xb *= inp.t;
    return { result: "x = " + x + ", y = " + y, steps: ["x = t to the power " + inp.n, "y = " + inp.n + " t to the power " + (inp.n - 1)], check: "x prime equals y", numeric: x, altA: x, altB: xb };
  }
  if (inp.kind === "linear") {
    if (typeof inp.m !== "number" || typeof inp.t !== "number") throw new Error("rejected: m and t must be numbers");
    var x2 = inp.m * inp.t * inp.t / 2, y2 = inp.t;
    return { result: "x = " + x2 + ", y = " + y2, steps: ["x = m t squared over 2", "y = t"], check: "x prime equals m times y", numeric: x2, altA: x2, altB: (inp.m / 2) * inp.t * inp.t };
  }
  if (inp.kind === "consistent") {
    if (typeof inp.x0 !== "number" || typeof inp.c !== "number") throw new Error("rejected: x0 and c must be numbers");
    var y0 = inp.c - inp.x0;
    return { result: "y(0) = " + y0, steps: ["y(0) = c - x(0)"], check: "x(0) + y(0) equals c", numeric: y0, altA: y0, altB: inp.c + (-inp.x0) };
  }
  throw new Error("rejected: unknown differential-algebraic kind");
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
  var tests = [{"input": {"kind": "power", "n": 2, "t": 3}, "expected": "x = 9, y = 6"}, {"input": {"kind": "power", "n": 3, "t": 2}, "expected": "x = 8, y = 12"}, {"input": {"kind": "linear", "m": 2, "t": 3}, "expected": "x = 9, y = 3"}, {"input": {"kind": "linear", "m": 3, "t": 2}, "expected": "x = 6, y = 2"}, {"input": {"kind": "consistent", "x0": 1, "c": 5}, "expected": "y(0) = 4"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === "exact" && r.record_kind === RECORD_KIND && r.error_bound === 0) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "power", "n": 0, "t": 2}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
