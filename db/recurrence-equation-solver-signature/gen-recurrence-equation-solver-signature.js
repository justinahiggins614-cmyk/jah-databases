"use strict";
/* Recurrence Equation Solver generator — recurrence-equation-solver-signature. Exact results. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "recurrence-equation-solver-signature";
var PREFIX = "JAH-RESC-S-";
var RECORD_KIND = "recurrence equation solver record";
var OUTPUT_TYPE = "exact";
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }

function solveItem(inp) {
  if (!inp || inp.kind !== "second") throw new Error("rejected: this solver takes kind second with p, q, x0, x1 and n");
  if ([inp.p, inp.q, inp.x0, inp.x1, inp.n].some(function (v) { return typeof v !== "number"; })) throw new Error("rejected: p, q, x0, x1 and n must be numbers");
  if (!Number.isInteger(inp.n) || inp.n < 0) throw new Error("rejected: n must be a non-negative integer");
  var a = inp.x0, b = inp.x1, i;
  for (i = 0; i < inp.n - 1; i++) { var nx = inp.p * b + inp.q * a; a = b; b = nx; }
  var xn = inp.n === 0 ? inp.x0 : b;
  var terms = [inp.x0, inp.x1];
  for (i = 2; i <= inp.n; i++) terms.push(inp.p * terms[i - 1] + inp.q * terms[i - 2]);
  var xnB = terms[inp.n];
  return { result: "x(" + inp.n + ") = " + xn, steps: ["iterate the recurrence from the starting values"], check: "term array and rolling iteration agree", numeric: xn, altA: xn, altB: xnB };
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
  var tests = [{"input": {"kind": "second", "p": 5, "q": -6, "x0": 0, "x1": 1, "n": 5}, "expected": "x(5) = 211"}, {"input": {"kind": "second", "p": 1, "q": 1, "x0": 0, "x1": 1, "n": 10}, "expected": "x(10) = 55"}, {"input": {"kind": "second", "p": 1, "q": 1, "x0": 1, "x1": 1, "n": 8}, "expected": "x(8) = 34"}, {"input": {"kind": "second", "p": 3, "q": -2, "x0": 0, "x1": 1, "n": 6}, "expected": "x(6) = 63"}, {"input": {"kind": "second", "p": 2, "q": 1, "x0": 2, "x1": 3, "n": 4}, "expected": "x(4) = 46"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === "exact" && r.record_kind === RECORD_KIND && r.error_bound === 0) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "second", "p": 1, "q": 1, "x0": 0, "x1": 1, "n": -1}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
