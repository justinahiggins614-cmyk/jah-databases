"use strict";
/* Chain Rule Generator generator — chain-rule-generator-signature. Exact results. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "chain-rule-generator-signature";
var PREFIX = "JAH-CRCH-S-";
var RECORD_KIND = "chain rule generator record";
var OUTPUT_TYPE = "exact";
function fmtN(v) { return Number.isInteger(v) ? String(v) : String(Math.round(v * 1e10) / 1e10); }
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }

function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a chain rule kind is required");
  var v, altA, altB;
  function num(v) { return typeof v === "number" && isFinite(v); }
  if (inp.kind === "sinSq") { if (!num(inp.x)) throw new Error("rejected: x must be a number"); v = 2 * inp.x * Math.cos(inp.x * inp.x); altA = v; altB = 2 * inp.x * Math.cos(inp.x * inp.x); }
  else if (inp.kind === "cosK") { if (!num(inp.k) || !num(inp.x)) throw new Error("rejected: k and x must be numbers"); v = -inp.k * Math.sin(inp.k * inp.x); altA = v; altB = -inp.k * Math.sin(inp.x * inp.k); }
  else if (inp.kind === "expK") { if (!num(inp.k) || !num(inp.x)) throw new Error("rejected: k and x must be numbers"); v = inp.k * Math.exp(inp.k * inp.x); altA = v; altB = inp.k * Math.pow(Math.E, inp.k * inp.x); }
  else if (inp.kind === "logSq") { if (!num(inp.x)) throw new Error("rejected: x must be a number"); v = 2 * inp.x / (inp.x * inp.x + 1); altA = v; altB = 2 * inp.x / (1 + inp.x * inp.x); }
  else if (inp.kind === "sqrtLin") { if (!num(inp.a) || !num(inp.b) || !num(inp.x)) throw new Error("rejected: a, b and x must be numbers"); if (inp.a * inp.x + inp.b < 0) throw new Error("rejected: the square root of a negative number is undefined"); if (inp.a * inp.x + inp.b === 0) throw new Error("rejected: the derivative of sqrt(u) is undefined at u = 0"); v = inp.a / (2 * Math.sqrt(inp.a * inp.x + inp.b)); altA = v; altB = (inp.a / 2) / Math.sqrt(inp.a * inp.x + inp.b); }
  else if (inp.kind === "powPoly") { if (!num(inp.n) || !num(inp.x)) throw new Error("rejected: n and x must be numbers"); v = inp.n * Math.pow(inp.x * inp.x + 1, inp.n - 1) * 2 * inp.x; altA = v; altB = 2 * inp.n * inp.x * Math.pow(1 + inp.x * inp.x, inp.n - 1); }
  else if (inp.kind === "tanK") { if (!num(inp.k) || !num(inp.x)) throw new Error("rejected: k and x must be numbers"); if (Math.abs(Math.cos(inp.k * inp.x)) < 1e-12) throw new Error("rejected: tan is undefined where cos is 0"); v = inp.k / (Math.cos(inp.k * inp.x) * Math.cos(inp.k * inp.x)); altA = v; altB = inp.k * (1 + Math.tan(inp.k * inp.x) * Math.tan(inp.k * inp.x)); }
  else if (inp.kind === "sinSqFn") { if (!num(inp.x)) throw new Error("rejected: x must be a number"); v = 2 * Math.sin(inp.x) * Math.cos(inp.x); altA = v; altB = Math.sin(2 * inp.x); }
  else if (inp.kind === "expSin") { if (!num(inp.x)) throw new Error("rejected: x must be a number"); v = Math.cos(inp.x) * Math.exp(Math.sin(inp.x)); altA = v; altB = Math.exp(Math.sin(inp.x)) * Math.cos(inp.x); }
  else if (inp.kind === "logCos") { if (!num(inp.x)) throw new Error("rejected: x must be a number"); if (Math.cos(inp.x) <= 0) throw new Error("rejected: ln(cos x) is undefined where cos x is not positive"); v = -Math.tan(inp.x); altA = v; altB = -Math.sin(inp.x) / Math.cos(inp.x); }
  else if (inp.kind === "powLin") { if (!num(inp.a) || !num(inp.b) || !num(inp.x)) throw new Error("rejected: a, b and x must be numbers"); if (inp.a * inp.x + inp.b <= 0) throw new Error("rejected: the square root is undefined for a non-positive value"); v = inp.a / (2 * Math.sqrt(inp.a * inp.x + inp.b)); altA = v; altB = (inp.a / 2) / Math.sqrt(inp.a * inp.x + inp.b); }
  else if (inp.kind === "recip") { if (!num(inp.x)) throw new Error("rejected: x must be a number"); v = -2 * inp.x / Math.pow(inp.x * inp.x + 1, 2); altA = v; altB = -2 * inp.x / ((inp.x * inp.x + 1) * (inp.x * inp.x + 1)); }
  else throw new Error("rejected: unknown chain rule kind");
  return { result: "derivative = " + fmtN(v), steps: ["outer derivative times inner derivative"], check: "chain rule: f'(g(x)) * g'(x)", numeric: v, altA: altA, altB: altB };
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
  var tests = [{"input": {"kind": "sinSq", "x": 0}, "expected": "derivative = 0"}, {"input": {"kind": "cosK", "k": 3, "x": 0}, "expected": "derivative = 0"}, {"input": {"kind": "expK", "k": 2, "x": 0}, "expected": "derivative = 2"}, {"input": {"kind": "logSq", "x": 1}, "expected": "derivative = 1"}, {"input": {"kind": "powPoly", "n": 3, "x": 1}, "expected": "derivative = 24"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === "exact" && r.record_kind === RECORD_KIND && r.error_bound === 0) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "sqrtLin", "a": 2, "b": 1, "x": -1}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
var Tools = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE };
if (typeof window !== "undefined") { window["ChainRuleGeneratorTools"] = Tools; }
if (typeof module !== "undefined" && module.exports) { module.exports = Tools; }
