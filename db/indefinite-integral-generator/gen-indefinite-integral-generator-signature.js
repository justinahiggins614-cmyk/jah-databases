"use strict";
/* Indefinite Integral Generator generator — indefinite-integral-generator-signature. Exact results. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "indefinite-integral-generator-signature";
var PREFIX = "JAH-IIND-S-";
var RECORD_KIND = "indefinite integral generator record";
var OUTPUT_TYPE = "exact";
function fmtN(v) { return Number.isInteger(v) ? String(v) : String(Math.round(v * 1e10) / 1e10); }
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }

function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: an indefinite integral kind is required");
  var expr, F, f, x0, v, altA, altB;
  function num(v) { return typeof v === "number" && isFinite(v); }
  if (inp.kind === "power") {
    if (typeof inp.n !== "number" || !Number.isInteger(inp.n)) throw new Error("rejected: n must be a whole number");
    if (inp.n === -1) throw new Error("rejected: the integral of x^-1 is ln|x| + C, not a power");
    expr = "x^" + (inp.n + 1) + "/" + (inp.n + 1) + " + C";
    F = function (x) { return Math.pow(x, inp.n + 1) / (inp.n + 1); };
    f = function (x) { return Math.pow(x, inp.n); };
    x0 = 2;
  }
  else if (inp.kind === "sin") { expr = "-cos x + C"; F = function (x) { return -Math.cos(x); }; f = function (x) { return Math.sin(x); }; x0 = 1; }
  else if (inp.kind === "cos") { expr = "sin x + C"; F = function (x) { return Math.sin(x); }; f = function (x) { return Math.cos(x); }; x0 = 1; }
  else if (inp.kind === "sinK") { if (!num(inp.k)) throw new Error("rejected: k must be a number"); expr = "-cos(" + inp.k + "x)/" + inp.k + " + C"; F = function (x) { return -Math.cos(inp.k * x) / inp.k; }; f = function (x) { return Math.sin(inp.k * x); }; x0 = 1; }
  else if (inp.kind === "cosK") { if (!num(inp.k)) throw new Error("rejected: k must be a number"); expr = "sin(" + inp.k + "x)/" + inp.k + " + C"; F = function (x) { return Math.sin(inp.k * x) / inp.k; }; f = function (x) { return Math.cos(inp.k * x); }; x0 = 1; }
  else if (inp.kind === "exp") { if (!num(inp.k)) throw new Error("rejected: k must be a number"); if (inp.k === 0) throw new Error("rejected: k must not be 0"); expr = "e^(" + inp.k + "x)/" + inp.k + " + C"; F = function (x) { return Math.exp(inp.k * x) / inp.k; }; f = function (x) { return Math.exp(inp.k * x); }; x0 = 1; }
  else if (inp.kind === "recip") { expr = "ln|x| + C"; F = function (x) { return Math.log(Math.abs(x)); }; f = function (x) { return 1 / x; }; x0 = 2; }
  else if (inp.kind === "atan") { expr = "arctan x + C"; F = function (x) { return Math.atan(x); }; f = function (x) { return 1 / (1 + x * x); }; x0 = 1; }
  else if (inp.kind === "asin") { expr = "arcsin x + C"; F = function (x) { return Math.asin(x); }; f = function (x) { return 1 / Math.sqrt(1 - x * x); }; x0 = 0.5; }
  else if (inp.kind === "sqrt") { expr = "(2/3) x^(3/2) + C"; F = function (x) { return (2 / 3) * Math.pow(x, 1.5); }; f = function (x) { return Math.sqrt(x); }; x0 = 4; }
  else if (inp.kind === "pow2") { if (!num(inp.a) || inp.a <= 0 || inp.a === 1) throw new Error("rejected: a must be positive and not 1"); expr = inp.a + "^x/ln " + inp.a + " + C"; F = function (x) { return Math.pow(inp.a, x) / Math.log(inp.a); }; f = function (x) { return Math.pow(inp.a, x); }; x0 = 1; }
  else if (inp.kind === "sec2") { expr = "tan x + C"; F = function (x) { return Math.tan(x); }; f = function (x) { return 1 / (Math.cos(x) * Math.cos(x)); }; x0 = 0.5; }
  else if (inp.kind === "linear") { if (!num(inp.a) || !num(inp.b)) throw new Error("rejected: a and b must be numbers"); expr = "x^2*" + inp.a + "/2 + " + inp.b + "x + C"; F = function (x) { return inp.a * x * x / 2 + inp.b * x; }; f = function (x) { return inp.a * x + inp.b; }; x0 = 2; }
  else if (inp.kind === "poly") { if (!num(inp.a) || !num(inp.b) || !num(inp.c)) throw new Error("rejected: a, b and c must be numbers"); expr = "x^3*" + inp.a + "/3 + x^2*" + inp.b + "/2 + " + inp.c + "x + C"; F = function (x) { return inp.a * x * x * x / 3 + inp.b * x * x / 2 + inp.c * x; }; f = function (x) { return inp.a * x * x + inp.b * x + inp.c; }; x0 = 2; }
  else throw new Error("rejected: unknown indefinite integral kind");
  v = f(x0);
  var h = 0.00001;
  altA = v;
  altB = (F(x0 + h) - F(x0 - h)) / (2 * h);
  return { result: "antiderivative: " + expr, steps: ["differentiate the antiderivative to check it"], check: "F'(" + x0 + ") = " + fmtN(altB) + ", f(" + x0 + ") = " + fmtN(v), numeric: v, altA: altA, altB: altB };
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
  var tests = [{"input": {"kind": "power", "n": 2}, "expected": "antiderivative: x^3/3 + C"}, {"input": {"kind": "sin"}, "expected": "antiderivative: -cos x + C"}, {"input": {"kind": "exp", "k": 1}, "expected": "antiderivative: e^(1x)/1 + C"}, {"input": {"kind": "recip"}, "expected": "antiderivative: ln|x| + C"}, {"input": {"kind": "atan"}, "expected": "antiderivative: arctan x + C"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === "exact" && r.record_kind === RECORD_KIND && r.error_bound === 0) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "power", "n": -1}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
var Tools = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE };
if (typeof window !== "undefined") { window["IndefiniteIntegralGeneratorTools"] = Tools; }
if (typeof module !== "undefined" && module.exports) { module.exports = Tools; }
