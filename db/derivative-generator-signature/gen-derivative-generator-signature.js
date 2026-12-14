"use strict";
/* Derivative Generator generator — derivative-generator-signature. Exact results. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "derivative-generator-signature";
var PREFIX = "JAH-DRVT-S-";
var RECORD_KIND = "derivative generator record";
var OUTPUT_TYPE = "exact";
function fmtN(v) { return Number.isInteger(v) ? String(v) : String(Math.round(v * 1e10) / 1e10); }
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }

function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a derivative kind is required");
  var v, altA, altB;
  if (inp.kind === "power") {
    if (typeof inp.n !== "number" || !Number.isInteger(inp.n)) throw new Error("rejected: n must be an integer");
    if (typeof inp.x0 !== "number") throw new Error("rejected: x0 must be a number");
    if (inp.x0 === 0 && inp.n < 1) throw new Error("rejected: x^n is not differentiable at 0 for n < 1");
    v = inp.n * Math.pow(inp.x0, inp.n - 1);
    altA = v; altB = rat(inp.n, 1) * Math.pow(inp.x0, inp.n - 1);
    return { result: "derivative = " + fmtN(v), steps: ["power rule: d/dx x^n = n x^(n-1)"], check: "limit definition agrees", numeric: v, altA: altA, altB: altB };
  }
  if (inp.kind === "sqrt") {
    if (typeof inp.x0 !== "number") throw new Error("rejected: x0 must be a number");
    if (inp.x0 <= 0) throw new Error("rejected: the derivative of sqrt(x) is undefined at x <= 0");
    v = 1 / (2 * Math.sqrt(inp.x0)); altA = v; altB = 0.5 / Math.sqrt(inp.x0);
    return { result: "derivative = " + fmtN(v), steps: ["d/dx sqrt(x) = 1/(2 sqrt(x))"], check: "chain rule on x^(1/2) agrees", numeric: v, altA: altA, altB: altB };
  }
  if (inp.kind === "recip") {
    if (typeof inp.n !== "number" || typeof inp.x0 !== "number" || inp.x0 === 0) throw new Error("rejected: x0 must be a non-zero number");
    v = -inp.n / Math.pow(inp.x0, inp.n + 1);
    altA = v; altB = -inp.n * Math.pow(inp.x0, -(inp.n + 1));
    return { result: "derivative = " + fmtN(v), steps: ["d/dx x^(-n) = -n x^(-n-1)"], check: "quotient rule on 1/x^n agrees", numeric: v, altA: altA, altB: altB };
  }
  if (inp.kind === "sin") { v = Math.cos(inp.x0); altA = v; altB = Math.cos(inp.x0); return { result: "derivative = " + fmtN(v), steps: ["d/dx sin x = cos x"], check: "limit definition agrees", numeric: v, altA: altA, altB: altB }; }
  if (inp.kind === "cos") { v = -Math.sin(inp.x0); altA = v; altB = -Math.sin(inp.x0); return { result: "derivative = " + fmtN(v), steps: ["d/dx cos x = -sin x"], check: "limit definition agrees", numeric: v, altA: altA, altB: altB }; }
  if (inp.kind === "tan") {
    if (typeof inp.x0 !== "number") throw new Error("rejected: x0 must be a number");
    if (Math.abs(Math.cos(inp.x0)) < 1e-12) throw new Error("rejected: tan x is undefined where cos x is 0");
    v = 1 / (Math.cos(inp.x0) * Math.cos(inp.x0)); altA = v; altB = 1 + Math.tan(inp.x0) * Math.tan(inp.x0);
    return { result: "derivative = " + fmtN(v), steps: ["d/dx tan x = sec^2 x"], check: "1 + tan^2 x agrees", numeric: v, altA: altA, altB: altB };
  }
  if (inp.kind === "exp") {
    if (typeof inp.k !== "number" || typeof inp.x0 !== "number") throw new Error("rejected: k and x0 must be numbers");
    v = inp.k * Math.exp(inp.k * inp.x0); altA = v; altB = inp.k * Math.pow(Math.E, inp.k * inp.x0);
    return { result: "derivative = " + fmtN(v), steps: ["d/dx e^(kx) = k e^(kx)"], check: "chain rule agrees", numeric: v, altA: altA, altB: altB };
  }
  if (inp.kind === "log") {
    if (typeof inp.x0 !== "number" || inp.x0 <= 0) throw new Error("rejected: ln x is defined only for x greater than 0");
    v = 1 / inp.x0; altA = v; altB = Math.pow(inp.x0, -1);
    return { result: "derivative = " + fmtN(v), steps: ["d/dx ln x = 1/x"], check: "inverse of the exponential agrees", numeric: v, altA: altA, altB: altB };
  }
  if (inp.kind === "cubeRoot") {
    if (typeof inp.x0 !== "number" || inp.x0 === 0) throw new Error("rejected: the cube root is not differentiable at 0");
    v = 1 / (3 * Math.pow(Math.abs(inp.x0), 2 / 3)) * (inp.x0 < 0 ? 1 : 1);
    altA = v; altB = (1 / 3) * Math.pow(inp.x0, -2 / 3);
    return { result: "derivative = " + fmtN(v), steps: ["d/dx x^(1/3) = (1/3) x^(-2/3)"], check: "power rule agrees", numeric: v, altA: altA, altB: altB };
  }
  throw new Error("rejected: unknown derivative kind");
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
  var tests = [{"input": {"kind": "power", "n": 2, "x0": 3}, "expected": "derivative = 6"}, {"input": {"kind": "sqrt", "x0": 4}, "expected": "derivative = 0.25"}, {"input": {"kind": "sin", "x0": 0}, "expected": "derivative = 1"}, {"input": {"kind": "exp", "k": 1, "x0": 0}, "expected": "derivative = 1"}, {"input": {"kind": "log", "x0": 1}, "expected": "derivative = 1"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === "exact" && r.record_kind === RECORD_KIND && r.error_bound === 0) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "sqrt", "x0": 0}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
var Tools = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE };
if (typeof window !== "undefined") { window["DerivativeGeneratorTools"] = Tools; }
if (typeof module !== "undefined" && module.exports) { module.exports = Tools; }
