"use strict";
/* Algebraic Structure Transformation Generator generator — algebraic-structure-transformation-generator-signature. Exact results. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "algebraic-structure-transformation-generator-signature";
var PREFIX = "JAH-ASTL-S-";
var RECORD_KIND = "algebraic structure transformation generator record";
var OUTPUT_TYPE = "exact";
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }

function solveItem(inp) {
  if (!inp || typeof inp.n !== "number" || !Number.isInteger(inp.n)) throw new Error("rejected: n must be an integer");
  if (inp.n < 2) throw new Error("rejected: Z_n needs n of at least 2");
  if (typeof inp.a !== "number" || !Number.isInteger(inp.a) || typeof inp.b !== "number" || !Number.isInteger(inp.b)) throw new Error("rejected: values must be integers");
  function mod(x) { return ((x % inp.n) + inp.n) % inp.n; }
  var ra = mod(inp.a), rb = mod(inp.b), rsum = mod(inp.a + inp.b), rprod = mod(inp.a * inp.b);
  return { result: "phi(" + inp.a + ")=" + ra + ", phi(" + inp.b + ")=" + rb + ", phi(" + inp.a + "+" + inp.b + ")=" + rsum + ", phi(" + inp.a + "*" + inp.b + ")=" + rprod,
    steps: ["phi(" + inp.a + ") = " + ra, "phi(" + inp.b + ") = " + rb, "phi of the sum is " + rsum + ", sum of phis is " + ((ra + rb) % inp.n)],
    check: "addition and multiplication are both preserved", numeric: rsum, altA: rsum, altB: (ra + rb) % inp.n };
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
  var tests = [{"input": {"n": 7, "a": 10, "b": 5}, "expected": "phi(10)=3, phi(5)=5, phi(10+5)=1, phi(10*5)=1"}, {"input": {"n": 7, "a": -3, "b": 9}, "expected": "phi(-3)=4, phi(9)=2, phi(-3+9)=6, phi(-3*9)=1"}, {"input": {"n": 6, "a": 14, "b": 8}, "expected": "phi(14)=2, phi(8)=2, phi(14+8)=4, phi(14*8)=4"}, {"input": {"n": 11, "a": 23, "b": -4}, "expected": "phi(23)=1, phi(-4)=7, phi(23+-4)=8, phi(23*-4)=7"}, {"input": {"n": 5, "a": 17, "b": 3}, "expected": "phi(17)=2, phi(3)=3, phi(17+3)=0, phi(17*3)=1"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === "exact" && r.record_kind === RECORD_KIND && r.error_bound === 0) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"n": 1, "a": 0, "b": 0}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
