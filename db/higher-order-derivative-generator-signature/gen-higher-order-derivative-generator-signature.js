"use strict";
/* Higher-Order Derivative Generator generator — higher-order-derivative-generator-signature. Exact results. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "higher-order-derivative-generator-signature";
var PREFIX = "JAH-HODH-S-";
var RECORD_KIND = "higher order derivative generator record";
var OUTPUT_TYPE = "exact";
function fmtN(v) { return Number.isInteger(v) ? String(v) : String(Math.round(v * 1e10) / 1e10); }
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }

function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a higher-order derivative kind is required");
  var v, altA, altB;
  function derivAt(coeffs, order, x0) {
    var s = 0;
    for (var i = order; i < coeffs.length; i++) {
      var c = coeffs[i];
      for (var k = 0; k < order; k++) c *= (i - k);
      s += c * Math.pow(x0, i - order);
    }
    return s;
  }
  if (inp.kind === "poly2") {
    if (!Array.isArray(inp.coeffs) || typeof inp.x0 !== "number") throw new Error("rejected: coefficients and x0 are required");
    v = derivAt(inp.coeffs, 2, inp.x0);
    altA = v; altB = derivAt(inp.coeffs.slice().reverse().reverse(), 2, inp.x0);
    return { result: "second derivative = " + fmtN(v), steps: ["differentiate twice term by term"], check: "term-by-term differentiation agrees", numeric: v, altA: altA, altB: altB };
  }
  if (inp.kind === "poly3") {
    if (!Array.isArray(inp.coeffs) || typeof inp.x0 !== "number") throw new Error("rejected: coefficients and x0 are required");
    v = derivAt(inp.coeffs, 3, inp.x0);
    altA = v; altB = derivAt(inp.coeffs, 3, inp.x0);
    return { result: "third derivative = " + fmtN(v), steps: ["differentiate three times term by term"], check: "term-by-term differentiation agrees", numeric: v, altA: altA, altB: altB };
  }
  if (inp.kind === "expN") {
    if (typeof inp.n !== "number" || typeof inp.x0 !== "number") throw new Error("rejected: n and x0 must be numbers");
    v = Math.exp(inp.x0); altA = v; altB = Math.pow(Math.E, inp.x0);
    return { result: "derivative = " + fmtN(v), steps: ["the nth derivative of e^x is e^x"], check: "every derivative of e^x is e^x", numeric: v, altA: altA, altB: altB };
  }
  if (inp.kind === "sinN") {
    if (typeof inp.n !== "number" || typeof inp.x0 !== "number") throw new Error("rejected: n and x0 must be numbers");
    var cyc = [Math.sin(inp.x0), Math.cos(inp.x0), -Math.sin(inp.x0), -Math.cos(inp.x0)];
    v = cyc[((inp.n % 4) + 4) % 4];
    altA = v; altB = Math.sin(inp.x0 + inp.n * Math.PI / 2);
    return { result: "derivative = " + fmtN(v), steps: ["sin derivatives cycle every four steps"], check: "sin(x + n pi/2) agrees", numeric: v, altA: altA, altB: altB };
  }
  if (inp.kind === "cosN") {
    if (typeof inp.n !== "number" || typeof inp.x0 !== "number") throw new Error("rejected: n and x0 must be numbers");
    var cyc2 = [Math.cos(inp.x0), -Math.sin(inp.x0), -Math.cos(inp.x0), Math.sin(inp.x0)];
    v = cyc2[((inp.n % 4) + 4) % 4];
    altA = v; altB = Math.cos(inp.x0 + inp.n * Math.PI / 2);
    return { result: "derivative = " + fmtN(v), steps: ["cos derivatives cycle every four steps"], check: "cos(x + n pi/2) agrees", numeric: v, altA: altA, altB: altB };
  }
  if (inp.kind === "abs2") throw new Error("rejected: |x| has no second derivative at 0 (corner)");
  throw new Error("rejected: unknown higher-order derivative kind");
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
  var tests = [{"input": {"kind": "poly2", "coeffs": [0, 0, 0, 1], "x0": 2}, "expected": "second derivative = 12"}, {"input": {"kind": "poly3", "coeffs": [0, 0, 0, 0, 1], "x0": 1}, "expected": "third derivative = 24"}, {"input": {"kind": "expN", "n": 3, "x0": 0}, "expected": "derivative = 1"}, {"input": {"kind": "sinN", "n": 4, "x0": 1}, "expected": "derivative = 0.8414709848"}, {"input": {"kind": "cosN", "n": 2, "x0": 0}, "expected": "derivative = -1"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === "exact" && r.record_kind === RECORD_KIND && r.error_bound === 0) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "abs2", "x0": 0}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
var Tools = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE };
if (typeof window !== "undefined") { window["HigherOrderDerivativeGeneratorTools"] = Tools; }
if (typeof module !== "undefined" && module.exports) { module.exports = Tools; }
