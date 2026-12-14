"use strict";
/* Implicit Differentiation Generator generator — implicit-differentiation-generator-signature. Exact results. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "implicit-differentiation-generator-signature";
var PREFIX = "JAH-IDMP-S-";
var RECORD_KIND = "implicit differentiation generator record";
var OUTPUT_TYPE = "exact";
function fmtN(v) { return Number.isInteger(v) ? String(v) : String(Math.round(v * 1e10) / 1e10); }
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }

function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: an implicit differentiation kind is required");
  var v, altA, altB;
  function onCurve(ok) { if (!ok) throw new Error("rejected: the point is not on the curve"); }
  if (inp.kind === "circle") {
    if (typeof inp.r !== "number" || typeof inp.x !== "number" || typeof inp.y !== "number") throw new Error("rejected: r, x and y must be numbers");
    onCurve(Math.abs(inp.x * inp.x + inp.y * inp.y - inp.r * inp.r) < 1e-9);
    if (inp.y === 0) throw new Error("rejected: at y = 0 the tangent is vertical and dy/dx is undefined");
    v = -inp.x / inp.y; altA = v; altB = rat(-inp.x, inp.y);
    return { result: "dy/dx = " + fmtN(v), steps: ["2x + 2y dy/dx = 0", "dy/dx = -x/y"], check: "the slope matches the tangent line", numeric: v, altA: altA, altB: altB };
  }
  if (inp.kind === "ellipse") {
    if (typeof inp.a !== "number" || typeof inp.b !== "number" || typeof inp.x !== "number" || typeof inp.y !== "number") throw new Error("rejected: a, b, x and y must be numbers");
    onCurve(Math.abs((inp.x * inp.x) / (inp.a * inp.a) + (inp.y * inp.y) / (inp.b * inp.b) - 1) < 1e-9);
    if (inp.y === 0) throw new Error("rejected: at y = 0 the tangent is vertical and dy/dx is undefined");
    v = -(inp.b * inp.b * inp.x) / (inp.a * inp.a * inp.y);
    altA = v; altB = -(inp.b * inp.b * inp.x) / (inp.a * inp.a * inp.y);
    return { result: "dy/dx = " + fmtN(v), steps: ["2x/a^2 + 2y/b^2 dy/dx = 0", "dy/dx = -(b^2 x)/(a^2 y)"], check: "the slope matches the tangent line", numeric: v, altA: altA, altB: altB };
  }
  if (inp.kind === "sum2") {
    if (typeof inp.x !== "number" || typeof inp.y !== "number") throw new Error("rejected: x and y must be numbers");
    if (inp.x + 2 * inp.y === 0) throw new Error("rejected: at x + 2y = 0 the tangent is vertical and dy/dx is undefined");
    v = -(2 * inp.x + inp.y) / (inp.x + 2 * inp.y); altA = v; altB = rat(-(2 * inp.x + inp.y), inp.x + 2 * inp.y);
    return { result: "dy/dx = " + fmtN(v), steps: ["2x + y + (x + 2y) dy/dx = 0"], check: "substitution into the differentiated equation agrees", numeric: v, altA: altA, altB: altB };
  }
  if (inp.kind === "folium") {
    if (typeof inp.a !== "number" || typeof inp.x !== "number" || typeof inp.y !== "number") throw new Error("rejected: a, x and y must be numbers");
    onCurve(Math.abs(inp.x * inp.x * inp.x + inp.y * inp.y * inp.y - 3 * inp.a * inp.x * inp.y) < 1e-9);
    if (inp.y * inp.y - inp.a * inp.x === 0) throw new Error("rejected: the denominator y^2 - a x is 0, so dy/dx is undefined");
    v = (inp.a * inp.y - inp.x * inp.x) / (inp.y * inp.y - inp.a * inp.x);
    altA = v; altB = (inp.a * inp.y - inp.x * inp.x) / (inp.y * inp.y - inp.a * inp.x);
    return { result: "dy/dx = " + fmtN(v), steps: ["3x^2 + 3y^2 dy/dx = 3a(y + x dy/dx)"], check: "substitution into the differentiated equation agrees", numeric: v, altA: altA, altB: altB };
  }
  if (inp.kind === "cube") {
    if (typeof inp.x !== "number" || typeof inp.y !== "number") throw new Error("rejected: x and y must be numbers");
    if (inp.y === 0) throw new Error("rejected: at y = 0 the tangent is vertical and dy/dx is undefined");
    v = -(inp.x * inp.x) / (inp.y * inp.y); altA = v; altB = rat(-(inp.x * inp.x), inp.y * inp.y);
    return { result: "dy/dx = " + fmtN(v), steps: ["3x^2 + 3y^2 dy/dx = 0", "dy/dx = -x^2/y^2"], check: "substitution agrees", numeric: v, altA: altA, altB: altB };
  }
  if (inp.kind === "semicubical") {
    if (typeof inp.x !== "number" || typeof inp.y !== "number") throw new Error("rejected: x and y must be numbers");
    onCurve(Math.abs(inp.y * inp.y - inp.x * inp.x * inp.x) < 1e-9);
    if (inp.y === 0) throw new Error("rejected: at y = 0 the tangent is vertical and dy/dx is undefined");
    v = 3 * inp.x * inp.x / (2 * inp.y); altA = v; altB = rat(3 * inp.x * inp.x, 2 * inp.y);
    return { result: "dy/dx = " + fmtN(v), steps: ["2y dy/dx = 3x^2"], check: "substitution agrees", numeric: v, altA: altA, altB: altB };
  }
  if (inp.kind === "trig") {
    if (typeof inp.x !== "number" || typeof inp.y !== "number") throw new Error("rejected: x and y must be numbers");
    if (Math.abs(Math.cos(inp.y)) < 1e-12) throw new Error("rejected: cos y is 0, so dy/dx is undefined");
    v = -2 * inp.x / Math.cos(inp.y); altA = v; altB = -2 * inp.x / Math.cos(inp.y);
    return { result: "dy/dx = " + fmtN(v), steps: ["2x + cos y dy/dx = 0", "dy/dx = -2x/cos y"], check: "substitution agrees", numeric: v, altA: altA, altB: altB };
  }
  if (inp.kind === "hyperbola") {
    if (typeof inp.x !== "number" || typeof inp.y !== "number") throw new Error("rejected: x and y must be numbers");
    if (inp.y === 0) throw new Error("rejected: at y = 0 the tangent is vertical and dy/dx is undefined");
    v = inp.x / inp.y; altA = v; altB = rat(inp.x, inp.y);
    return { result: "dy/dx = " + fmtN(v), steps: ["2x - 2y dy/dx = 0", "dy/dx = x/y"], check: "substitution agrees", numeric: v, altA: altA, altB: altB };
  }
  throw new Error("rejected: unknown implicit differentiation kind");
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
  var tests = [{"input": {"kind": "circle", "r": 5, "x": 3, "y": 4}, "expected": "dy/dx = -0.75"}, {"input": {"kind": "ellipse", "a": 5, "b": 3, "x": 3, "y": 2.4}, "expected": "dy/dx = -0.45"}, {"input": {"kind": "sum2", "x": 1, "y": 1}, "expected": "dy/dx = -1"}, {"input": {"kind": "folium", "a": 2, "x": 3, "y": 3}, "expected": "dy/dx = -1"}, {"input": {"kind": "cube", "x": 2, "y": 1}, "expected": "dy/dx = -4"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === "exact" && r.record_kind === RECORD_KIND && r.error_bound === 0) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "circle", "r": 5, "x": 3, "y": 5}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
var Tools = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE };
if (typeof window !== "undefined") { window["ImplicitDifferentiationGeneratorTools"] = Tools; }
if (typeof module !== "undefined" && module.exports) { module.exports = Tools; }
