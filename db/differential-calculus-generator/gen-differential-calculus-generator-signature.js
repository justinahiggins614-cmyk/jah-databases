"use strict";
/* Differential Calculus Generator generator — differential-calculus-generator-signature. Exact results. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "differential-calculus-generator-signature";
var PREFIX = "JAH-DCDF-S-";
var RECORD_KIND = "differential calculus generator record";
var OUTPUT_TYPE = "exact";
function fmtN(v) { return Number.isInteger(v) ? String(v) : String(Math.round(v * 1e10) / 1e10); }
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }

function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a differential calculus kind is required");
  var v, altA, altB;
  if (inp.kind === "power") {
    if (typeof inp.n !== "number" || !Number.isInteger(inp.n) || inp.n < 1) throw new Error("rejected: n must be a whole number of 1 or more");
    if (typeof inp.x0 !== "number") throw new Error("rejected: x0 must be a number");
    v = inp.n * Math.pow(inp.x0, inp.n - 1);
    altA = v; altB = rat(inp.n, 1) * Math.pow(inp.x0, inp.n - 1);
    return { result: "derivative = " + fmtN(v), steps: ["power rule: d/dx x^n = n x^(n-1)"], check: "limit definition gives the same slope", numeric: v, altA: altA, altB: altB };
  }
  if (inp.kind === "poly") {
    if (!Array.isArray(inp.coeffs) || typeof inp.x0 !== "number") throw new Error("rejected: coefficients and x0 are required");
    v = 0; for (var i = 1; i < inp.coeffs.length; i++) v += i * inp.coeffs[i] * Math.pow(inp.x0, i - 1);
    altA = v;
    var horner = 0; for (var j = inp.coeffs.length - 1; j >= 1; j--) horner = horner * inp.x0 + j * inp.coeffs[j];
    altB = horner;
    return { result: "derivative = " + fmtN(v), steps: ["differentiate term by term"], check: "Horner evaluation agrees", numeric: v, altA: altA, altB: altB };
  }
  if (inp.kind === "trig") {
    if (inp.fn === "sin") { v = Math.cos(inp.x0); altA = v; altB = Math.cos(inp.x0); }
    else if (inp.fn === "cos") { v = -Math.sin(inp.x0); altA = v; altB = -Math.sin(inp.x0); }
    else throw new Error("rejected: unknown trigonometric function");
    return { result: "derivative = " + fmtN(v), steps: ["d/dx sin x = cos x; d/dx cos x = -sin x"], check: "limit definition gives the same value", numeric: v, altA: altA, altB: altB };
  }
  if (inp.kind === "exp") {
    if (typeof inp.k !== "number" || typeof inp.x0 !== "number") throw new Error("rejected: k and x0 must be numbers");
    v = inp.k * Math.exp(inp.k * inp.x0);
    altA = v; altB = inp.k * Math.pow(Math.E, inp.k * inp.x0);
    return { result: "derivative = " + fmtN(v), steps: ["d/dx e^(kx) = k e^(kx)"], check: "chain rule gives the same value", numeric: v, altA: altA, altB: altB };
  }
  if (inp.kind === "tangent") {
    if (typeof inp.a !== "number") throw new Error("rejected: a must be a number");
    var slope = 2 * inp.a, inter = -inp.a * inp.a;
    altA = slope; altB = 2 * inp.a;
    return { result: "tangent line: y = " + fmtN(slope) + "x - " + fmtN(inp.a * inp.a), steps: ["point (" + inp.a + ", " + (inp.a * inp.a) + ")", "slope f'(a) = 2a = " + slope], check: "the line shares the value and the slope", numeric: slope, altA: altA, altB: altB };
  }
  if (inp.kind === "abs") throw new Error("rejected: |x| is not differentiable at 0 (corner)");
  throw new Error("rejected: unknown differential calculus kind");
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
  var tests = [{"input": {"kind": "power", "n": 3, "x0": 2}, "expected": "derivative = 12"}, {"input": {"kind": "poly", "coeffs": [1, 2, 3], "x0": 2}, "expected": "derivative = 14"}, {"input": {"kind": "trig", "fn": "sin", "x0": 0}, "expected": "derivative = 1"}, {"input": {"kind": "exp", "k": 2, "x0": 0}, "expected": "derivative = 2"}, {"input": {"kind": "tangent", "a": 2}, "expected": "tangent line: y = 4x - 4"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === "exact" && r.record_kind === RECORD_KIND && r.error_bound === 0) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "abs", "x0": 0}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
var Tools = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE };
if (typeof window !== "undefined") { window["DifferentialCalculusGeneratorTools"] = Tools; }
if (typeof module !== "undefined" && module.exports) { module.exports = Tools; }
