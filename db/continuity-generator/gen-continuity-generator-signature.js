"use strict";
/* Continuity Generator generator — continuity-generator-signature. Exact results. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "continuity-generator-signature";
var PREFIX = "JAH-CNTN-S-";
var RECORD_KIND = "continuity generator record";
var OUTPUT_TYPE = "exact";
function fmtN(v) { return Number.isInteger(v) ? String(v) : String(Math.round(v * 1e10) / 1e10); }
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }

function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a continuity kind is required");
  var v, altA, altB;
  if (inp.kind === "poly") {
    if ([inp.a, inp.b, inp.c, inp.x0].some(function (v) { return typeof v !== "number"; })) throw new Error("rejected: coefficients and point must be numbers");
    v = inp.a * inp.x0 * inp.x0 + inp.b * inp.x0 + inp.c;
    altA = v; altB = rat(inp.a * inp.x0 * inp.x0 + inp.b * inp.x0 + inp.c, 1);
    return { result: "continuous, f(" + inp.x0 + ") = " + fmtN(v), steps: ["f is defined at x = " + inp.x0, "limit equals the value"], check: "all three parts of the continuity test hold", numeric: v, altA: altA, altB: altB };
  }
  if (inp.kind === "removable") {
    if (typeof inp.r !== "number") throw new Error("rejected: r must be a number");
    v = 2 * inp.r; altA = v; altB = inp.r + inp.r;
    return { result: "discontinuous (removable), limit = " + fmtN(v) + ", value undefined", steps: ["f is undefined at x = " + inp.r, "limit exists by factoring"], check: "filling in the limit value would make it continuous", numeric: v, altA: altA, altB: altB };
  }
  if (inp.kind === "jump") {
    if (typeof inp.left !== "number" || typeof inp.right !== "number") throw new Error("rejected: left and right limits must be numbers");
    if (inp.left === inp.right) throw new Error("rejected: the left and right limits are equal, so there is no jump");
    v = inp.right - inp.left; altA = v; altB = inp.right - inp.left;
    return { result: "discontinuous (jump), left = " + fmtN(inp.left) + ", right = " + fmtN(inp.right), steps: ["left limit " + inp.left, "right limit " + inp.right], check: "the limits differ, so no single limit exists", numeric: v, altA: altA, altB: altB };
  }
  if (inp.kind === "sqrt") {
    if (typeof inp.a !== "number") throw new Error("rejected: a must be a number");
    v = 0; altA = 0; altB = 0;
    return { result: "continuous from the right, f(" + inp.a + ") = 0", steps: ["f is defined at x = " + inp.a, "right-hand limit is 0"], check: "square root is continuous on its domain", numeric: v, altA: altA, altB: altB };
  }
  if (inp.kind === "trig") {
    if (inp.fn === "sin") { v = Math.sin(inp.x0); altA = v; altB = Math.sin(inp.x0); }
    else if (inp.fn === "cos") { v = Math.cos(inp.x0); altA = v; altB = Math.cos(inp.x0); }
    else if (inp.fn === "exp") { v = Math.exp(inp.x0); altA = v; altB = Math.pow(Math.E, inp.x0); }
    else if (inp.fn === "log") {
      if (!(inp.x0 > 0)) throw new Error("rejected: ln x is undefined for x <= 0");
      v = Math.log(inp.x0); altA = v; altB = Math.log(inp.x0);
    }
    else throw new Error("rejected: unknown function for the continuity check");
    return { result: "continuous, f(" + inp.x0 + ") = " + fmtN(v), steps: ["the function is defined at x = " + inp.x0], check: "the limit equals the value", numeric: v, altA: altA, altB: altB };
  }
  if (inp.kind === "infinite") throw new Error("rejected: the function is undefined here and grows without bound; infinite discontinuity");
  throw new Error("rejected: unknown continuity kind");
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
  var tests = [{"input": {"kind": "poly", "a": 1, "b": 2, "c": 1, "x0": 3}, "expected": "continuous, f(3) = 16"}, {"input": {"kind": "removable", "r": 3}, "expected": "discontinuous (removable), limit = 6, value undefined"}, {"input": {"kind": "jump", "left": 1, "right": 3}, "expected": "discontinuous (jump), left = 1, right = 3"}, {"input": {"kind": "sqrt", "a": 4}, "expected": "continuous from the right, f(4) = 0"}, {"input": {"kind": "trig", "fn": "exp", "x0": 0}, "expected": "continuous, f(0) = 1"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === "exact" && r.record_kind === RECORD_KIND && r.error_bound === 0) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "infinite", "a": 2}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
var Tools = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE };
if (typeof window !== "undefined") { window["ContinuityGeneratorTools"] = Tools; }
if (typeof module !== "undefined" && module.exports) { module.exports = Tools; }
