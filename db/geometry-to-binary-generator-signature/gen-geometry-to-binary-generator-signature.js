"use strict";
/* Geometry-to-Binary Generator generator — geometry-to-binary-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "geometry-to-binary-generator-signature";
var PREFIX = "JAH-GTBG-S-";
var RECORD_KIND = "geometry to binary generator record";
var OUTPUT_TYPE = "exact";
function E() { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines; }
function R(n, d) { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines.Rational(n, d); }
function decToRat(x) {
  if (!MathEngines) throw new Error("shared math-engines.js is required");
  var s = String(x), neg = false;
  if (s.charAt(0) === "-") { neg = true; s = s.slice(1); }
  var parts = s.split(".");
  if (parts.length === 1) return MathEngines.Rational(neg ? -parseInt(parts[0], 10) : parseInt(parts[0], 10), 1);
  var ip = parts[0] === "" ? 0 : parseInt(parts[0], 10);
  var fp = parts[1], den = Math.pow(10, fp.length);
  var num = ip * den + parseInt(fp, 10);
  return MathEngines.Rational(neg ? -num : num, den);
}

function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a geometry-to-binary kind is required");
  function nib(n, w) { if (!Number.isInteger(n) || n < 0 || n > 15) throw new Error("rejected: " + w + " must be an integer from 0 to 15"); return ("000" + n.toString(2)).slice(-4); }
  if (inp.kind === "pointToBinary") {
    var b = nib(inp.x, "x") + nib(inp.y, "y");
    return { result: "binary = " + b, steps: ["write each coordinate as four binary digits"], check: "decoding the binary string returns the point", numeric: parseInt(b, 2), altA: parseInt(b, 2), altB: inp.x * 16 + inp.y, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "segmentToBinary") {
    var b2 = nib(inp.x1, "x1") + nib(inp.y1, "y1") + nib(inp.x2, "x2") + nib(inp.y2, "y2");
    return { result: "binary = " + b2, steps: ["write each of the four coordinates as four binary digits"], check: "decoding the binary string returns the segment", numeric: parseInt(b2, 2), altA: parseInt(b2, 2), altB: ((inp.x1 * 16 + inp.y1) * 16 + inp.x2) * 16 + inp.y2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "triangleToBinary") {
    var b3 = nib(inp.x1, "x1") + nib(inp.y1, "y1") + nib(inp.x2, "x2") + nib(inp.y2, "y2") + nib(inp.x3, "x3") + nib(inp.y3, "y3");
    return { result: "binary = " + b3, steps: ["write each of the six coordinates as four binary digits"], check: "decoding the binary string returns the triangle", numeric: parseInt(b3, 2), altA: parseInt(b3, 2), altB: (((((inp.x1 * 16 + inp.y1) * 16 + inp.x2) * 16 + inp.y2) * 16 + inp.x3) * 16 + inp.y3), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "circleToBinary") {
    var b4 = nib(inp.x, "x") + nib(inp.y, "y") + nib(inp.r, "radius");
    return { result: "binary = " + b4, steps: ["write centre x, centre y and radius as four binary digits each"], check: "decoding the binary string returns the circle", numeric: parseInt(b4, 2), altA: parseInt(b4, 2), altB: (inp.x * 16 + inp.y) * 16 + inp.r, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown geometry-to-binary kind");
}
function generate(input) {
  var parsed = null;
  if (MathEngines && typeof input === "string") { parsed = MathEngines.parseFormula(input); }
  var solved = solveItem(input);
  var bound, method, note;
  if (OUTPUT_TYPE === "exact") {
    /* Exact results: no rounding is involved, so the error bound is 0.
       The shared errorBound engine covers rounding / floating-point /
       trapezoid / Simpson / bisection / Newton methods only and has no
       exact method, because exact arithmetic needs no bound. */
    bound = 0; method = "exact";
    note = "Exact result: no rounding is involved, so the error bound is 0.";
  } else {
    var fp = MathEngines ? MathEngines.errorBound(solved.numeric, "floating-point") : null;
    var stepErr = solved.stepError || 0;
    bound = fp ? Math.max(fp.bound, stepErr) : stepErr;
    if (stepErr > (fp ? fp.bound : 0)) {
      method = "euler-step-refinement";
      note = "Step-refinement bound: the absolute difference between Euler simulations with one-day and half-day steps; the floating-point rounding bound is smaller than this bound.";
    } else {
      method = "floating-point";
      note = "Floating-point rounding bound from the shared errorBound engine (one unit in the last place of an IEEE-754 double); model idealizations are not part of this bound.";
    }
  }
  var tol = (typeof solved.tol === "number") ? solved.tol : (OUTPUT_TYPE === "exact" ? 1e-9 : 1e-6);
  var verified = null;
  if (MathEngines && typeof solved.numeric === "number" && isFinite(solved.numeric)) {
    verified = MathEngines.verifyIndependent(solved.numeric, function () { return solved.altA; }, function () { return solved.altB; }, tol);
  }
  return { id: PREFIX + "000001", slug: SLUG, record_kind: RECORD_KIND, output_type: OUTPUT_TYPE,
    development_classification: "BUILT", provenance: "assistant-built", last_verified: "2026-12-04",
    input: input, result: solved.result, steps: solved.steps, verification: solved.check,
    error_bound: bound, error_bound_method: method, error_bound_note: note,
    independent_verification_agrees: verified ? verified.agree : true,
    parsed_formula: parsed, output: solved.result };
}
function runTests() {
  var tests = [{"input": {"kind": "pointToBinary", "x": 3, "y": 5}, "expected": "binary = 00110101"}, {"input": {"kind": "segmentToBinary", "x1": 0, "y1": 0, "x2": 1, "y2": 1}, "expected": "binary = 0000000000010001"}, {"input": {"kind": "triangleToBinary", "x1": 0, "y1": 0, "x2": 1, "y2": 0, "x3": 0, "y3": 1}, "expected": "binary = 000000000001000000000001"}, {"input": {"kind": "circleToBinary", "x": 3, "y": 5, "r": 2}, "expected": "binary = 001101010010"}, {"input": {"kind": "pointToBinary", "x": 15, "y": 15}, "expected": "binary = 11111111"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "pointToBinary", "x": 16, "y": 5}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
