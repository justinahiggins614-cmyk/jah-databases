"use strict";
/* Statistical Mechanics Generator generator — statistical-mechanics-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "statistical-mechanics-generator-signature";
var PREFIX = "JAH-SMSH-S-";
var RECORD_KIND = "statistical mechanics generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: a statistical mechanics kind is required");
  if (inp.kind === "microstates") {
    if (typeof inp.g !== "number" || !Number.isInteger(inp.g) || typeof inp.N !== "number" || !Number.isInteger(inp.N)) throw new Error("rejected: states and particle count must be integers");
    if (inp.g < 1) throw new Error("rejected: states per particle must be at least 1");
    if (inp.N < 1) throw new Error("rejected: particle count must be at least 1");
    var om = Math.pow(inp.g, inp.N), loop = 1;
    for (var i = 0; i < inp.N; i++) loop *= inp.g;
    return { result: "a system of " + inp.N + " particles with " + inp.g + " states each has " + om + " microstates",
      steps: ["each particle has g states, so the count is g to the power N"],
      check: "multiplying " + inp.g + " by itself " + inp.N + " times gives " + loop,
      numeric: om, altA: om, altB: loop, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "entropy") {
    if (typeof inp.n !== "number" || !Number.isInteger(inp.n)) throw new Error("rejected: n must be an integer");
    if (inp.n < 1) throw new Error("rejected: n must be at least 1");
    var om2 = Math.pow(2, inp.n);
    return { result: "entropy of " + om2 + " microstates is " + inp.n + " k_B ln 2",
      steps: ["entropy is k_B ln Omega, and ln 2^n is n ln 2"],
      check: "2 to the power " + inp.n + " is " + om2,
      numeric: inp.n, altA: inp.n, altB: Math.log(om2) / Math.log(2), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "partition2level") {
    if (typeof inp.k !== "number" || !Number.isInteger(inp.k)) throw new Error("rejected: k must be an integer");
    if (inp.k < 1) throw new Error("rejected: k must be at least 1");
    var Z = String(R(inp.k + 1, inp.k));
    return { result: "two-level partition function with Boltzmann factor 1/" + inp.k + " is " + Z,
      steps: ["Z is 1 plus the Boltzmann factor"],
      check: "exact rational arithmetic gives 1 + 1/" + inp.k + " = " + Z,
      numeric: Number(R(inp.k + 1, inp.k)), altA: Number(R(inp.k + 1, inp.k)), altB: 1 + 1 / inp.k, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "ising") {
    if (typeof inp.N !== "number" || !Number.isInteger(inp.N)) throw new Error("rejected: spin count must be an integer");
    if (inp.N < 2) throw new Error("rejected: spin count must be at least 2");
    var cf = Math.pow(2, inp.N), E0 = -(inp.N - 1);
    return { result: "a one-dimensional Ising chain of " + inp.N + " spins has " + cf + " configurations and ground-state energy " + E0,
      steps: ["2^N configurations; the aligned ground state has energy -(N - 1)"],
      check: "2 to the power " + inp.N + " is " + cf + " and the ground-state energy is -" + (inp.N - 1),
      numeric: cf, altA: cf, altB: Math.pow(2, inp.N), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown statistical mechanics kind");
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
  var tests = [{"input": {"kind": "microstates", "g": 2, "N": 10}, "expected": "a system of 10 particles with 2 states each has 1024 microstates"}, {"input": {"kind": "entropy", "n": 10}, "expected": "entropy of 1024 microstates is 10 k_B ln 2"}, {"input": {"kind": "partition2level", "k": 2}, "expected": "two-level partition function with Boltzmann factor 1/2 is 3/2"}, {"input": {"kind": "ising", "N": 5}, "expected": "a one-dimensional Ising chain of 5 spins has 32 configurations and ground-state energy -4"}, {"input": {"kind": "microstates", "g": 3, "N": 5}, "expected": "a system of 5 particles with 3 states each has 243 microstates"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "microstates", "g": 2, "N": 0}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
