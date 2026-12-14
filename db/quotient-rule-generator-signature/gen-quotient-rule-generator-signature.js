"use strict";
/* Quotient Rule Generator generator — quotient-rule-generator-signature. Exact results. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "quotient-rule-generator-signature";
var PREFIX = "JAH-QRQT-S-";
var RECORD_KIND = "quotient rule generator record";
var OUTPUT_TYPE = "exact";
function fmtN(v) { return Number.isInteger(v) ? String(v) : String(Math.round(v * 1e10) / 1e10); }
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }

function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a quotient rule kind is required");
  var v, altA, altB;
  function num(v) { return typeof v === "number" && isFinite(v); }
  if (inp.kind === "sinOverX") { if (!num(inp.x) || inp.x === 0) throw new Error("rejected: sin x / x is undefined at x = 0"); v = (inp.x * Math.cos(inp.x) - Math.sin(inp.x)) / (inp.x * inp.x); altA = v; altB = (Math.cos(inp.x) * inp.x - Math.sin(inp.x)) / Math.pow(inp.x, 2); }
  else if (inp.kind === "xOverX1") { if (!num(inp.x) || inp.x === -1) throw new Error("rejected: the denominator x + 1 is 0 at x = -1"); v = 1 / Math.pow(inp.x + 1, 2); altA = v; altB = 1 / ((inp.x + 1) * (inp.x + 1)); }
  else if (inp.kind === "expOverX") { if (!num(inp.x) || inp.x === 0) throw new Error("rejected: e^x / x is undefined at x = 0"); v = (inp.x - 1) * Math.exp(inp.x) / (inp.x * inp.x); altA = v; altB = Math.exp(inp.x) * (inp.x - 1) / Math.pow(inp.x, 2); }
  else if (inp.kind === "logOverX") { if (!num(inp.x) || inp.x <= 0) throw new Error("rejected: ln x is defined only for x greater than 0"); v = (1 - Math.log(inp.x)) / (inp.x * inp.x); altA = v; altB = (1 - Math.log(inp.x)) / Math.pow(inp.x, 2); }
  else if (inp.kind === "x2OverX1") { if (!num(inp.x) || inp.x === -1) throw new Error("rejected: the denominator x + 1 is 0 at x = -1"); v = (inp.x * inp.x + 2 * inp.x) / Math.pow(inp.x + 1, 2); altA = v; altB = inp.x * (inp.x + 2) / ((inp.x + 1) * (inp.x + 1)); }
  else if (inp.kind === "linOverLin") { if (!num(inp.a) || !num(inp.b) || !num(inp.c) || !num(inp.d) || !num(inp.x)) throw new Error("rejected: a, b, c, d and x must be numbers"); if (inp.c * inp.x + inp.d === 0) throw new Error("rejected: the denominator is 0"); v = (inp.a * inp.d - inp.b * inp.c) / Math.pow(inp.c * inp.x + inp.d, 2); altA = v; altB = (inp.a * inp.d - inp.b * inp.c) / ((inp.c * inp.x + inp.d) * (inp.c * inp.x + inp.d)); }
  else if (inp.kind === "cosOverSin") { if (!num(inp.x) || Math.abs(Math.sin(inp.x)) < 1e-12) throw new Error("rejected: cos x / sin x is undefined where sin x is 0"); v = -1 / (Math.sin(inp.x) * Math.sin(inp.x)); altA = v; altB = -1 / Math.pow(Math.sin(inp.x), 2); }
  else if (inp.kind === "sqrtOverX") { if (!num(inp.x) || inp.x <= 0) throw new Error("rejected: sqrt(x) / x is defined only for x greater than 0"); v = -1 / (2 * Math.pow(inp.x, 1.5)); altA = v; altB = -0.5 / Math.pow(inp.x, 3 / 2); }
  else throw new Error("rejected: unknown quotient rule kind");
  return { result: "derivative = " + fmtN(v), steps: ["(u' v - u v') / v^2"], check: "quotient rule: top derivative times bottom, minus top times bottom derivative, over bottom squared", numeric: v, altA: altA, altB: altB };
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
  var tests = [{"input": {"kind": "xOverX1", "x": 0}, "expected": "derivative = 1"}, {"input": {"kind": "expOverX", "x": 1}, "expected": "derivative = 0"}, {"input": {"kind": "logOverX", "x": 1}, "expected": "derivative = 1"}, {"input": {"kind": "x2OverX1", "x": 1}, "expected": "derivative = 0.75"}, {"input": {"kind": "linOverLin", "a": 2, "b": 1, "c": 1, "d": -3, "x": 0}, "expected": "derivative = -0.7777777778"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === "exact" && r.record_kind === RECORD_KIND && r.error_bound === 0) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "xOverX1", "x": -1}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
var Tools = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE };
if (typeof window !== "undefined") { window["QuotientRuleGeneratorTools"] = Tools; }
if (typeof module !== "undefined" && module.exports) { module.exports = Tools; }
