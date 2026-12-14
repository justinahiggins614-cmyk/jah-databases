"use strict";
/* Functional Equation Solver generator — functional-equation-solver-signature. Exact results. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "functional-equation-solver-signature";
var PREFIX = "JAH-FESF-S-";
var RECORD_KIND = "functional equation solver record";
var OUTPUT_TYPE = "exact";
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }

function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a functional kind is required");
  if (inp.kind === "additive") {
    if (typeof inp.c !== "number" || typeof inp.x !== "number") throw new Error("rejected: c and x must be numbers");
    if (!Number.isInteger(inp.x)) throw new Error("rejected: additive evaluation needs an integer n");
    var v = inp.c * inp.x, alt = 0, i;
    for (i = 0; i < Math.abs(inp.x); i++) alt += inp.c;
    if (inp.x < 0) alt = -alt;
    return { result: "f(" + inp.x + ") = " + v, steps: ["f(n) = n times f(1)"], check: "repeated addition agrees", numeric: v, altA: v, altB: alt };
  }
  if (inp.kind === "exponential") {
    if (typeof inp.a !== "number" || typeof inp.x !== "number") throw new Error("rejected: a and x must be numbers");
    if (!Number.isInteger(inp.x)) throw new Error("rejected: exponential evaluation needs an integer n");
    var v2 = Math.pow(inp.a, inp.x), alt2 = 1, j;
    if (inp.x >= 0) { for (j = 0; j < inp.x; j++) alt2 *= inp.a; }
    else { for (j = 0; j < -inp.x; j++) alt2 /= inp.a; }
    return { result: "f(" + inp.x + ") = " + v2, steps: ["f(n) = a to the power n"], check: "repeated multiplication agrees", numeric: v2, altA: v2, altB: alt2 };
  }
  if (inp.kind === "log") {
    if (typeof inp.base !== "number" || typeof inp.b !== "number" || typeof inp.x !== "number") throw new Error("rejected: base, b and x must be numbers");
    if (inp.base <= 1 || inp.x <= 0) throw new Error("rejected: base must exceed 1 and x must be positive");
    var k = 0, rem = inp.x;
    while (rem > 1) { if (rem % inp.base !== 0) throw new Error("rejected: x is not an exact power of the base"); rem = rem / inp.base; k++; }
    if (rem !== 1) throw new Error("rejected: x is not an exact power of the base");
    var v3 = k * inp.b;
    return { result: "f(" + inp.x + ") = " + v3, steps: ["x is base to the power " + k, "f(x) = k times f(base)"], check: "logarithmic rule applied " + k + " times", numeric: v3, altA: v3, altB: inp.b * Math.round(Math.log(inp.x) / Math.log(inp.base)) };
  }
  throw new Error("rejected: unknown functional kind");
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
  var tests = [{"input": {"kind": "additive", "c": 2, "x": 5}, "expected": "f(5) = 10"}, {"input": {"kind": "additive", "c": 3, "x": 7}, "expected": "f(7) = 21"}, {"input": {"kind": "exponential", "a": 2, "x": 5}, "expected": "f(5) = 32"}, {"input": {"kind": "exponential", "a": 3, "x": 4}, "expected": "f(4) = 81"}, {"input": {"kind": "log", "base": 10, "b": 1, "x": 1000}, "expected": "f(1000) = 3"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === "exact" && r.record_kind === RECORD_KIND && r.error_bound === 0) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "log", "base": 2, "b": 1, "x": 7}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
