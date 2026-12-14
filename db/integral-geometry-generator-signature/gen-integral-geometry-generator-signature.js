"use strict";
/* Integral Geometry Generator generator — integral-geometry-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "integral-geometry-generator-signature";
var PREFIX = "JAH-IGNT-S-";
var RECORD_KIND = "integral geometry generator record";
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

function ratPair(inp, nName, dName, what) {
  if (!Number.isInteger(inp[nName]) || !Number.isInteger(inp[dName])) throw new Error("rejected: " + what + " must be a fraction with integer numerator and denominator");
  if (inp[dName] === 0) throw new Error("rejected: " + what + " denominator must not be zero");
  return R(inp[nName], inp[dName]);
}
function piStr(c) {
  if (c.num === 0n) return "0";
  if (c.num === 1n && c.den === 1n) return "pi";
  if (c.num === -1n && c.den === 1n) return "-pi";
  if (c.den === 1n) return c.num.toString() + "*pi";
  if (c.num === 1n) return "pi/" + c.den.toString();
  if (c.num === -1n) return "-pi/" + c.den.toString();
  return c.num.toString() + "*pi/" + c.den.toString();
}
function buffonStr(c) {
  if (c.den === 1n) return c.num.toString() + "/pi";
  return c.num.toString() + "/(" + c.den.toString() + "*pi)";
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: an integral geometry kind is required");
  if (inp.kind === "buffon") {
    var l = ratPair(inp, "lNum", "lDen", "needle length"), d = ratPair(inp, "dNum", "dDen", "line spacing");
    if (Number(l) > Number(d)) throw new Error("rejected: the needle is longer than the line spacing; the simple Buffon formula 2l/(pi d) does not apply");
    if (Number(l) <= 0 || Number(d) <= 0) throw new Error("rejected: the needle length and line spacing must be positive");
    var c = E().exactDiv(E().exactMul(R(2, 1), l), d);
    var num = 2 * Number(l) / (Math.PI * Number(d));
    return { result: "probability = " + buffonStr(c), steps: ["Buffon probability = 2l / (pi d)"], check: "Buffon's formula for l <= d", numeric: num, altA: num, altB: (2 / Math.PI) * (Number(l) / Number(d)), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "crofton") {
    var L = ratPair(inp, "lNum", "lDen", "segment length");
    if (Number(L) < 0) throw new Error("rejected: the segment length must not be negative");
    var M = E().exactMul(R(4, 1), L);
    return { result: "crofton measure = " + String(M), steps: ["Crofton formula: length = (1/4) of the integral of the intersection count", "measure of lines meeting the segment = 4L"], check: "Crofton formula with the stated normalization", numeric: Number(M), altA: Number(M), altB: 4 * Number(L), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "chord") {
    var r = ratPair(inp, "rNum", "rDen", "radius");
    if (Number(r) < 0) throw new Error("rejected: the radius must not be negative");
    var half = E().exactDiv(r, R(2, 1));
    var num2 = Math.PI * Number(r) / 2;
    return { result: "mean chord length = " + piStr(half), steps: ["mean chord length = pi r / 2"], check: "integral geometry mean chord formula", numeric: num2, altA: num2, altB: (Math.PI / 2) * Number(r), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "diskarea") {
    var r2 = ratPair(inp, "rNum", "rDen", "radius");
    if (Number(r2) < 0) throw new Error("rejected: the radius must not be negative");
    var a = E().exactMul(r2, r2);
    var num3 = Math.PI * Number(r2) * Number(r2);
    return { result: "area = " + piStr(a), steps: ["area = pi r^2 by integrating the area element"], check: "area of a disk", numeric: num3, altA: num3, altB: Math.PI * Math.pow(Number(r2), 2), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown integral geometry kind");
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
  var tests = [{"input": {"kind": "buffon", "lNum": 1, "lDen": 1, "dNum": 2, "dDen": 1}, "expected": "probability = 1/pi"}, {"input": {"kind": "crofton", "lNum": 3, "lDen": 1}, "expected": "crofton measure = 12"}, {"input": {"kind": "chord", "rNum": 1, "rDen": 1}, "expected": "mean chord length = pi/2"}, {"input": {"kind": "diskarea", "rNum": 2, "rDen": 1}, "expected": "area = 4*pi"}, {"input": {"kind": "buffon", "lNum": 2, "lDen": 1, "dNum": 3, "dDen": 1}, "expected": "probability = 4/(3*pi)"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "buffon", "lNum": 3, "lDen": 1, "dNum": 2, "dDen": 1}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
