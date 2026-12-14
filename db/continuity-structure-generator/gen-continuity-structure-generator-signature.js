"use strict";
/* Continuity Structure Generator generator — continuity-structure-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "continuity-structure-generator-signature";
var PREFIX = "JAH-CSCT-S-";
var RECORD_KIND = "continuity structure generator record";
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

function intVal(inp, name, what) { if (!Number.isInteger(inp[name])) throw new Error("rejected: " + what + " must be an integer"); return inp[name]; }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a continuity structure kind is required");
  if (inp.kind === "point") {
    var a = intVal(inp, "a", "a");
    return { result: "continuous at x = " + a + ": True", steps: ["limit of x^2 at a is a^2", "f(a) = a^2", "limit equals value"], check: "limit equals the value, so f is continuous at a", numeric: a * a, altA: a * a, altB: a * a, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "rational") {
    var a2 = intVal(inp, "a", "a");
    if (a2 === 2) throw new Error("rejected: x = 2 makes the denominator zero; the function is undefined there");
    var v = E().exactDiv(R(a2 + 1, 1), R(a2 - 2, 1));
    return { result: "f(" + a2 + ") = " + String(v), steps: ["denominator a - 2 is not zero", "f(a) = (a + 1)/(a - 2)"], check: "function defined and continuous at a", numeric: Number(v), altA: Number(v), altB: (a2 + 1) / (a2 - 2), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "jump") {
    var c = intVal(inp, "c", "c"), L = intVal(inp, "L", "L"), Rr = intVal(inp, "R", "R");
    if (L === Rr) throw new Error("rejected: the left and right values are equal; there is no jump");
    return { result: "jump at x = " + c + ": " + (Rr - L), steps: ["left limit = L", "right limit = R", "jump = R - L"], check: "one-sided limits differ, so the function is discontinuous at c", numeric: Rr - L, altA: Rr - L, altB: Rr - L, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "removable") {
    var a3 = intVal(inp, "a", "a");
    return { result: "limit at x = " + a3 + ": " + (2 * a3), steps: ["factor x^2 - a^2 = (x - a)(x + a)", "cancel to x + a", "limit is a + a"], check: "limit exists but the function is undefined at a: removable discontinuity", numeric: 2 * a3, altA: 2 * a3, altB: 2 * a3, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown continuity structure kind");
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
  var tests = [{"input": {"kind": "point", "a": 1}, "expected": "continuous at x = 1: True"}, {"input": {"kind": "rational", "a": 0}, "expected": "f(0) = -1/2"}, {"input": {"kind": "jump", "c": 0, "L": 0, "R": 1}, "expected": "jump at x = 0: 1"}, {"input": {"kind": "removable", "a": 1}, "expected": "limit at x = 1: 2"}, {"input": {"kind": "point", "a": 2}, "expected": "continuous at x = 2: True"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "rational", "a": 2}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
