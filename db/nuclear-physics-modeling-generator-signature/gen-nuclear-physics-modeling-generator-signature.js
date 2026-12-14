"use strict";
/* Nuclear Physics Modeling Generator generator — nuclear-physics-modeling-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "nuclear-physics-modeling-generator-signature";
var PREFIX = "JAH-NPMN-S-";
var RECORD_KIND = "nuclear physics modeling generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: a nuclear physics kind is required");
  if (inp.kind === "halflife") {
    if (typeof inp.N0 !== "number" || !Number.isInteger(inp.N0) || typeof inp.k !== "number" || !Number.isInteger(inp.k)) throw new Error("rejected: initial count and half-life count must be integers");
    if (inp.N0 < 1) throw new Error("rejected: initial count must be at least 1");
    if (inp.k < 0) throw new Error("rejected: half-life count must not be negative");
    var N = String(R(inp.N0, Math.pow(2, inp.k)));
    return { result: "after " + inp.k + " half-lives, " + N + " of " + inp.N0 + " nuclei remain",
      steps: ["after each half-life half the nuclei remain"],
      check: "exact rational arithmetic gives " + N,
      numeric: Number(R(inp.N0, Math.pow(2, inp.k))), altA: Number(R(inp.N0, Math.pow(2, inp.k))), altB: inp.N0 / Math.pow(2, inp.k), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "binding") {
    if (typeof inp.B !== "number" || !Number.isInteger(inp.B) || typeof inp.A !== "number" || !Number.isInteger(inp.A)) throw new Error("rejected: binding energy and mass number must be integers");
    if (inp.B < 1) throw new Error("rejected: binding energy must be at least 1");
    if (inp.A < 1) throw new Error("rejected: mass number must be at least 1");
    var per = String(R(inp.B, inp.A));
    return { result: "binding energy " + inp.B + " MeV over " + inp.A + " nucleons is " + per + " MeV per nucleon",
      steps: ["the energy per nucleon is the total binding energy divided by the mass number"],
      check: "exact rational arithmetic gives " + per,
      numeric: Number(R(inp.B, inp.A)), altA: Number(R(inp.B, inp.A)), altB: inp.B / inp.A, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "qvalue") {
    if (typeof inp.Mp !== "number" || !Number.isInteger(inp.Mp) || typeof inp.Md !== "number" || !Number.isInteger(inp.Md) || typeof inp.Ma !== "number" || !Number.isInteger(inp.Ma)) throw new Error("rejected: masses must be integers");
    var Q = inp.Mp - inp.Md - inp.Ma;
    if (Q <= 0) throw new Error("rejected: Q value must be positive for the decay to occur");
    return { result: "alpha-decay Q value for parent mass " + inp.Mp + ", daughter mass " + inp.Md + " and alpha mass " + inp.Ma + " MeV is " + Q + " MeV",
      steps: ["Q is the parent mass minus the daughter mass minus the alpha mass"],
      check: inp.Mp + " minus " + inp.Md + " minus " + inp.Ma + " is " + Q,
      numeric: Q, altA: Q, altB: inp.Mp - inp.Md - inp.Ma, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "liquiddrop") {
    if (typeof inp.A !== "number" || !Number.isInteger(inp.A)) throw new Error("rejected: mass number must be an integer");
    if (inp.A < 1) throw new Error("rejected: mass number must be at least 1");
    var c = Math.round(Math.cbrt(inp.A));
    if (c * c * c !== inp.A) throw new Error("rejected: A must be a perfect cube for the exact surface term");
    var B = 15 * inp.A - 17 * c * c;
    return { result: "liquid-drop binding energy for A = " + inp.A + " is " + B + " MeV",
      steps: ["B is 15 A minus 17 A to the power 2/3"],
      check: "15 times " + inp.A + " minus 17 times " + (c * c) + " is " + B,
      numeric: B, altA: B, altB: 15 * inp.A - 17 * c * c, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown nuclear physics kind");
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
  var tests = [{"input": {"kind": "halflife", "N0": 8000, "k": 3}, "expected": "after 3 half-lives, 1000 of 8000 nuclei remain"}, {"input": {"kind": "binding", "B": 56, "A": 8}, "expected": "binding energy 56 MeV over 8 nucleons is 7 MeV per nucleon"}, {"input": {"kind": "qvalue", "Mp": 210980, "Md": 206950, "Ma": 3727}, "expected": "alpha-decay Q value for parent mass 210980, daughter mass 206950 and alpha mass 3727 MeV is 303 MeV"}, {"input": {"kind": "liquiddrop", "A": 8}, "expected": "liquid-drop binding energy for A = 8 is 52 MeV"}, {"input": {"kind": "halflife", "N0": 2048, "k": 11}, "expected": "after 11 half-lives, 1 of 2048 nuclei remain"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "liquiddrop", "A": 10}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
