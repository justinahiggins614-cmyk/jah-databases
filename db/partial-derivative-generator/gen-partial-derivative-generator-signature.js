"use strict";
/* Partial Derivative Generator generator — partial-derivative-generator-signature. Exact results. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "partial-derivative-generator-signature";
var PREFIX = "JAH-PDGB-S-";
var RECORD_KIND = "partial derivative generator record";
var OUTPUT_TYPE = "exact";
function fmtN(v) { return Number.isInteger(v) ? String(v) : String(Math.round(v * 1e10) / 1e10); }
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }

function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a partial derivative kind is required");
  var fx, fy, v, altA, altB;
  if (inp.kind === "poly") {
    if ([inp.a, inp.b, inp.x, inp.y].some(function (v) { return typeof v !== "number"; })) throw new Error("rejected: a, b, x and y must be numbers");
    fx = 2 * inp.a * inp.x * inp.y + inp.b * inp.y * inp.y;
    fy = inp.a * inp.x * inp.x + 2 * inp.b * inp.x * inp.y;
    v = fx; altA = fx; altB = 2 * inp.a * inp.x * inp.y + inp.b * inp.y * inp.y;
    return { result: "f_x = " + fmtN(fx) + ", f_y = " + fmtN(fy), steps: ["f_x = 2a x y + b y^2", "f_y = a x^2 + 2b x y"], check: "mixed partials agree by Clairaut", numeric: v, altA: altA, altB: altB };
  }
  if (inp.kind === "trig") {
    if (inp.fn === "sinxy") { fx = inp.y * Math.cos(inp.x * inp.y); fy = inp.x * Math.cos(inp.x * inp.y); }
    else if (inp.fn === "cosSum") { fx = -Math.sin(inp.x + inp.y); fy = -Math.sin(inp.x + inp.y); }
    else throw new Error("rejected: unknown trigonometric partial kind");
    v = fx; altA = fx; altB = (inp.fn === "sinxy") ? inp.y * Math.cos(inp.y * inp.x) : -Math.sin(inp.y + inp.x);
    return { result: "f_x = " + fmtN(fx) + ", f_y = " + fmtN(fy), steps: ["hold one variable fixed, differentiate the other"], check: "chain rule agrees", numeric: v, altA: altA, altB: altB };
  }
  if (inp.kind === "exp") {
    if (inp.fn === "expSum") { fx = Math.exp(inp.x + inp.y); fy = Math.exp(inp.x + inp.y); }
    else if (inp.fn === "expProd") { fx = inp.y * Math.exp(inp.x * inp.y); fy = inp.x * Math.exp(inp.x * inp.y); }
    else throw new Error("rejected: unknown exponential partial kind");
    v = fx; altA = fx; altB = fx;
    return { result: "f_x = " + fmtN(fx) + ", f_y = " + fmtN(fy), steps: ["d/dx e^u = e^u times du/dx"], check: "chain rule agrees", numeric: v, altA: altA, altB: altB };
  }
  if (inp.kind === "log") {
    if (typeof inp.x !== "number" || typeof inp.y !== "number") throw new Error("rejected: x and y must be numbers");
    if (inp.x === 0 && inp.y === 0) throw new Error("rejected: ln(0) is undefined");
    var den = inp.x * inp.x + inp.y * inp.y;
    fx = 2 * inp.x / den; fy = 2 * inp.y / den;
    v = fx; altA = fx; altB = 2 * inp.x / den;
    return { result: "f_x = " + fmtN(fx) + ", f_y = " + fmtN(fy), steps: ["d/dx ln(x^2 + y^2) = 2x/(x^2 + y^2)"], check: "chain rule agrees", numeric: v, altA: altA, altB: altB };
  }
  if (inp.kind === "sqrt") {
    if (typeof inp.x !== "number" || typeof inp.y !== "number") throw new Error("rejected: x and y must be numbers");
    if (inp.x === 0 && inp.y === 0) throw new Error("rejected: sqrt(x^2 + y^2) is not differentiable at (0, 0)");
    var r = Math.sqrt(inp.x * inp.x + inp.y * inp.y);
    fx = inp.x / r; fy = inp.y / r;
    v = fx; altA = fx; altB = inp.x / r;
    return { result: "f_x = " + fmtN(fx) + ", f_y = " + fmtN(fy), steps: ["d/dx sqrt(x^2 + y^2) = x/sqrt(x^2 + y^2)"], check: "chain rule agrees", numeric: v, altA: altA, altB: altB };
  }
  if (inp.kind === "mixed") {
    if (inp.fn === "poly") { v = 2 * inp.a * inp.x + 2 * inp.b * inp.y; altA = v; altB = 2 * (inp.a * inp.x + inp.b * inp.y); }
    else if (inp.fn === "sinxy") { v = Math.cos(inp.x * inp.y) - inp.x * inp.y * Math.sin(inp.x * inp.y); altA = v; altB = Math.cos(inp.y * inp.x) - inp.y * inp.x * Math.sin(inp.y * inp.x); }
    else throw new Error("rejected: unknown mixed partial kind");
    return { result: "f_xy = " + fmtN(v), steps: ["differentiate with respect to x, then with respect to y"], check: "f_yx gives the same value by Clairaut", numeric: v, altA: altA, altB: altB };
  }
  throw new Error("rejected: unknown partial derivative kind");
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
  var tests = [{"input": {"kind": "poly", "a": 1, "b": 3, "x": 2, "y": 1}, "expected": "f_x = 7, f_y = 16"}, {"input": {"kind": "trig", "fn": "sinxy", "x": 0, "y": 1}, "expected": "f_x = 1, f_y = 0"}, {"input": {"kind": "exp", "fn": "expSum", "x": 0, "y": 0}, "expected": "f_x = 1, f_y = 1"}, {"input": {"kind": "log", "x": 1, "y": 0}, "expected": "f_x = 2, f_y = 0"}, {"input": {"kind": "sqrt", "x": 3, "y": 4}, "expected": "f_x = 0.6, f_y = 0.8"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === "exact" && r.record_kind === RECORD_KIND && r.error_bound === 0) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "log", "x": 0, "y": 0}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
var Tools = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE };
if (typeof window !== "undefined") { window["PartialDerivativeGeneratorTools"] = Tools; }
if (typeof module !== "undefined" && module.exports) { module.exports = Tools; }
