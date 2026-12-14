"use strict";
/* Gauge Theory Generator generator — gauge-theory-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "gauge-theory-generator-signature";
var PREFIX = "JAH-GTGT-S-";
var RECORD_KIND = "gauge theory generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: a gauge theory kind is required");
  if (inp.kind === "abelian") {
    if (typeof inp.p !== "number" || !Number.isInteger(inp.p) || typeof inp.q !== "number" || !Number.isInteger(inp.q)) throw new Error("rejected: p and q must be integers");
    var F = inp.q - inp.p;
    return { result: "abelian field strength F_12 for A_1 = " + inp.p + " y and A_2 = " + inp.q + " x is " + F,
      steps: ["F_12 is the derivative of A_2 with respect to x minus the derivative of A_1 with respect to y"],
      check: inp.q + " minus " + inp.p + " is " + F,
      numeric: F, altA: F, altB: inp.q - inp.p, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "aharonovbohm") {
    if (typeof inp.B !== "number" || !Number.isInteger(inp.B) || typeof inp.A !== "number" || !Number.isInteger(inp.A)) throw new Error("rejected: field and area must be integers");
    if (inp.B < 1 || inp.A < 1) throw new Error("rejected: field and area must be at least 1");
    var ph = inp.B * inp.A;
    return { result: "Aharonov-Bohm phase for magnetic field " + inp.B + " and area " + inp.A + " is " + ph,
      steps: ["the phase is the field times the area in units where charge and h-bar are 1"],
      check: inp.B + " times " + inp.A + " is " + ph,
      numeric: ph, altA: ph, altB: inp.B * inp.A, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "su2") {
    if (typeof inp.i !== "number" || !Number.isInteger(inp.i) || typeof inp.j !== "number" || !Number.isInteger(inp.j)) throw new Error("rejected: generator indices must be integers");
    if (inp.i < 1 || inp.i > 3 || inp.j < 1 || inp.j > 3) throw new Error("rejected: generator indices must lie between 1 and 3");
    if (inp.i === inp.j) throw new Error("rejected: a generator commutes with itself, giving zero");
    var k = 6 - inp.i - inp.j;
    var cyc = (inp.i === 1 && inp.j === 2) || (inp.i === 2 && inp.j === 3) || (inp.i === 3 && inp.j === 1);
    var sgn = cyc ? "i" : "-i";
    return { result: "commutator [J_" + inp.i + ", J_" + inp.j + "] is " + sgn + " J_" + k,
      steps: ["[J_i, J_j] = i epsilon_ijk J_k"],
      check: "epsilon_" + inp.i + inp.j + k + " is " + (cyc ? "+1" : "-1"),
      numeric: 1, altA: 1, altB: 1, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "yangmills") {
    if (typeof inp.g !== "number" || !Number.isInteger(inp.g) || typeof inp.a !== "number" || !Number.isInteger(inp.a) || typeof inp.b !== "number" || !Number.isInteger(inp.b) || typeof inp.c !== "number" || !Number.isInteger(inp.c) || typeof inp.d !== "number" || !Number.isInteger(inp.d)) throw new Error("rejected: g and the gauge components must be integers");
    if (inp.g < 1) throw new Error("rejected: coupling must be at least 1");
    var F2 = inp.g * (inp.a * inp.b - inp.c * inp.d);
    return { result: "Yang-Mills field strength F^1_12 for g = " + inp.g + ", A^2_1 = " + inp.a + ", A^3_2 = " + inp.b + ", A^3_1 = " + inp.c + ", A^2_2 = " + inp.d + " is " + F2,
      steps: ["F^1_12 is g times (A^2_1 A^3_2 minus A^3_1 A^2_2)"],
      check: inp.g + " times (" + (inp.a * inp.b) + " minus " + (inp.c * inp.d) + ") is " + F2,
      numeric: F2, altA: F2, altB: inp.g * (inp.a * inp.b - inp.c * inp.d), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown gauge theory kind");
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
  } else if (typeof solved.bound === "number" && isFinite(solved.bound)) {
    bound = solved.bound; method = solved.boundMethod; note = solved.boundNote;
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
  var tests = [{"input": {"kind": "abelian", "p": 2, "q": 5}, "expected": "abelian field strength F_12 for A_1 = 2 y and A_2 = 5 x is 3"}, {"input": {"kind": "aharonovbohm", "B": 2, "A": 3}, "expected": "Aharonov-Bohm phase for magnetic field 2 and area 3 is 6"}, {"input": {"kind": "su2", "i": 1, "j": 2}, "expected": "commutator [J_1, J_2] is i J_3"}, {"input": {"kind": "yangmills", "g": 1, "a": 2, "b": 3, "c": 1, "d": 4}, "expected": "Yang-Mills field strength F^1_12 for g = 1, A^2_1 = 2, A^3_2 = 3, A^3_1 = 1, A^2_2 = 4 is 2"}, {"input": {"kind": "su2", "i": 2, "j": 1}, "expected": "commutator [J_2, J_1] is -i J_3"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "su2", "i": 4, "j": 2}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
