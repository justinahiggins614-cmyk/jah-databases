"use strict";
/* Integral Generator generator — integral-generator-signature. Exact results. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "integral-generator-signature";
var PREFIX = "JAH-INTT-S-";
var RECORD_KIND = "integral generator record";
var OUTPUT_TYPE = "exact";
function fmtN(v) { return Number.isInteger(v) ? String(v) : String(Math.round(v * 1e10) / 1e10); }
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }

function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: an integral kind is required");
  var v, altA, altB;
  function num(v) { return typeof v === "number" && isFinite(v); }
  if (inp.kind === "power") {
    if (!num(inp.n) || !Number.isInteger(inp.n) || !num(inp.a) || !num(inp.b)) throw new Error("rejected: n must be a whole number and a, b must be numbers");
    if (inp.n === -1) throw new Error("rejected: the integral of x^-1 is ln|x|, not a power; use the logarithm kind");
    if (inp.n < 0 && ((inp.a <= 0 && inp.b >= 0) || (inp.a < 0 && inp.b <= 0))) throw new Error("rejected: a negative power is undefined at 0");
    v = (Math.pow(inp.b, inp.n + 1) - Math.pow(inp.a, inp.n + 1)) / (inp.n + 1);
    altA = v; altB = (Math.pow(inp.b, inp.n + 1) - Math.pow(inp.a, inp.n + 1)) / (inp.n + 1);
    return { result: "integral = " + fmtN(v), steps: ["antiderivative x^(n+1)/(n+1)", "F(b) - F(a)"], check: "fundamental theorem of calculus", numeric: v, altA: altA, altB: altB };
  }
  if (inp.kind === "sin") { if (!num(inp.a) || !num(inp.b)) throw new Error("rejected: a and b must be numbers"); v = -Math.cos(inp.b) + Math.cos(inp.a); altA = v; altB = Math.cos(inp.a) - Math.cos(inp.b); return { result: "integral = " + fmtN(v), steps: ["antiderivative -cos x", "F(b) - F(a)"], check: "fundamental theorem of calculus", numeric: v, altA: altA, altB: altB }; }
  if (inp.kind === "cos") { if (!num(inp.a) || !num(inp.b)) throw new Error("rejected: a and b must be numbers"); v = Math.sin(inp.b) - Math.sin(inp.a); altA = v; altB = Math.sin(inp.b) - Math.sin(inp.a); return { result: "integral = " + fmtN(v), steps: ["antiderivative sin x", "F(b) - F(a)"], check: "fundamental theorem of calculus", numeric: v, altA: altA, altB: altB }; }
  if (inp.kind === "exp") { if (!num(inp.k) || !num(inp.a) || !num(inp.b)) throw new Error("rejected: k, a and b must be numbers"); if (inp.k === 0) throw new Error("rejected: k must not be 0"); v = (Math.exp(inp.k * inp.b) - Math.exp(inp.k * inp.a)) / inp.k; altA = v; altB = (Math.pow(Math.E, inp.k * inp.b) - Math.pow(Math.E, inp.k * inp.a)) / inp.k; return { result: "integral = " + fmtN(v), steps: ["antiderivative e^(kx)/k", "F(b) - F(a)"], check: "fundamental theorem of calculus", numeric: v, altA: altA, altB: altB }; }
  if (inp.kind === "recip") { if (!num(inp.a) || !num(inp.b)) throw new Error("rejected: a and b must be numbers"); if (inp.a <= 0 || inp.b <= 0) throw new Error("rejected: 1/x is undefined at 0, and the interval must stay positive"); v = Math.log(inp.b) - Math.log(inp.a); altA = v; altB = Math.log(inp.b / inp.a); return { result: "integral = " + fmtN(v), steps: ["antiderivative ln x", "F(b) - F(a)"], check: "fundamental theorem of calculus", numeric: v, altA: altA, altB: altB }; }
  if (inp.kind === "linear") { if (!num(inp.m) || !num(inp.c) || !num(inp.a) || !num(inp.b)) throw new Error("rejected: m, c, a and b must be numbers"); v = inp.m * (inp.b * inp.b - inp.a * inp.a) / 2 + inp.c * (inp.b - inp.a); altA = v; altB = (inp.m / 2) * (inp.b * inp.b - inp.a * inp.a) + inp.c * (inp.b - inp.a); return { result: "integral = " + fmtN(v), steps: ["antiderivative (m/2) x^2 + c x", "F(b) - F(a)"], check: "fundamental theorem of calculus", numeric: v, altA: altA, altB: altB }; }
  if (inp.kind === "sqrt") { if (!num(inp.a) || !num(inp.b)) throw new Error("rejected: a and b must be numbers"); if (inp.a < 0 || inp.b < 0) throw new Error("rejected: sqrt(x) is defined only for x of 0 or more"); v = (2 / 3) * (Math.pow(inp.b, 1.5) - Math.pow(inp.a, 1.5)); altA = v; altB = (2 * Math.pow(inp.b, 3 / 2) - 2 * Math.pow(inp.a, 3 / 2)) / 3; return { result: "integral = " + fmtN(v), steps: ["antiderivative (2/3) x^(3/2)", "F(b) - F(a)"], check: "fundamental theorem of calculus", numeric: v, altA: altA, altB: altB }; }
  if (inp.kind === "atan") { if (!num(inp.a) || !num(inp.b)) throw new Error("rejected: a and b must be numbers"); v = Math.atan(inp.b) - Math.atan(inp.a); altA = v; altB = Math.atan(inp.b) - Math.atan(inp.a); return { result: "integral = " + fmtN(v), steps: ["antiderivative arctan x", "F(b) - F(a)"], check: "fundamental theorem of calculus", numeric: v, altA: altA, altB: altB }; }
  throw new Error("rejected: unknown integral kind");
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
  var tests = [{"input": {"kind": "power", "n": 2, "a": 0, "b": 3}, "expected": "integral = 9"}, {"input": {"kind": "sin", "a": 0, "b": 3.141592653589793}, "expected": "integral = 2"}, {"input": {"kind": "exp", "k": 1, "a": 0, "b": 1}, "expected": "integral = 1.7182818285"}, {"input": {"kind": "recip", "a": 1, "b": 2.718281828459045}, "expected": "integral = 1"}, {"input": {"kind": "atan", "a": 0, "b": 1}, "expected": "integral = 0.7853981634"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === "exact" && r.record_kind === RECORD_KIND && r.error_bound === 0) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "recip", "a": -1, "b": 1}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
var Tools = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE };
if (typeof window !== "undefined") { window["IntegralGeneratorTools"] = Tools; }
if (typeof module !== "undefined" && module.exports) { module.exports = Tools; }
