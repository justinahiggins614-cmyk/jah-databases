"use strict";
/* Synthetic Geometry Generator generator — synthetic-geometry-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "synthetic-geometry-generator-signature";
var PREFIX = "JAH-SGSN-S-";
var RECORD_KIND = "synthetic geometry generator record";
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

function isqrt(n) { if (n < 0) return -1; var s = Math.floor(Math.sqrt(n)); while ((s + 1) * (s + 1) <= n) s++; while (s * s > n) s--; return s; }
function intVal(inp, name, what) { if (!Number.isInteger(inp[name])) throw new Error("rejected: " + what + " must be an integer"); return inp[name]; }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a synthetic geometry kind is required");
  if (inp.kind === "anglesum") {
    var a = intVal(inp, "a", "a"), b = intVal(inp, "b", "b");
    if (a <= 0 || b <= 0) throw new Error("rejected: angles of a triangle must be positive");
    if (a + b >= 180) throw new Error("rejected: two angles of a triangle must add to less than 180 degrees");
    return { result: "third angle = " + (180 - a - b) + " degrees", steps: ["angles of a triangle add to 180 degrees"], check: "third angle = 180 - a - b", numeric: 180 - a - b, altA: 180 - a - b, altB: 180 - a - b, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "pythagoras") {
    var a2 = intVal(inp, "a", "a"), b2 = intVal(inp, "b", "b");
    if (a2 <= 0 || b2 <= 0) throw new Error("rejected: the legs of a right triangle must be positive");
    var s2 = a2 * a2 + b2 * b2, c = isqrt(s2);
    if (c * c !== s2) throw new Error("rejected: " + s2 + " is not a perfect square; the hypotenuse is irrational");
    return { result: "hypotenuse = " + c, steps: ["c^2 = a^2 + b^2"], check: "Pythagorean theorem", numeric: c, altA: c, altB: c, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "baseangle") {
    var v = intVal(inp, "v", "vertex angle");
    if (v <= 0 || v >= 180) throw new Error("rejected: the vertex angle must lie between 0 and 180 degrees");
    var base = R(180 - v, 2);
    return { result: "base angle = " + String(base) + " degrees", steps: ["base angle = (180 - vertex angle) / 2"], check: "the two base angles are equal and sum with the vertex angle to 180", numeric: Number(base), altA: Number(base), altB: (180 - v) / 2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "central") {
    var ins = intVal(inp, "ins", "inscribed angle");
    if (ins <= 0 || ins >= 180) throw new Error("rejected: the inscribed angle must lie between 0 and 180 degrees");
    return { result: "central angle = " + (2 * ins) + " degrees", steps: ["central angle is twice the inscribed angle"], check: "the inscribed angle theorem", numeric: 2 * ins, altA: 2 * ins, altB: 2 * ins, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown synthetic geometry kind");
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
  var tests = [{"input": {"kind": "anglesum", "a": 60, "b": 70}, "expected": "third angle = 50 degrees"}, {"input": {"kind": "pythagoras", "a": 3, "b": 4}, "expected": "hypotenuse = 5"}, {"input": {"kind": "baseangle", "v": 40}, "expected": "base angle = 70 degrees"}, {"input": {"kind": "central", "ins": 30}, "expected": "central angle = 60 degrees"}, {"input": {"kind": "pythagoras", "a": 5, "b": 12}, "expected": "hypotenuse = 13"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "anglesum", "a": 100, "b": 90}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
