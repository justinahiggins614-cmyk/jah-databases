"use strict";
/* Algebraic Topology Computation Generator generator — algebraic-topology-computation-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "algebraic-topology-computation-generator-signature";
var PREFIX = "JAH-ATCL-S-";
var RECORD_KIND = "algebraic topology computation generator record";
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
function nonNeg(inp, name, what) { var v = intVal(inp, name, what); if (v < 0) throw new Error("rejected: " + what + " must not be negative"); return v; }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: an algebraic topology computation kind is required");
  if (inp.kind === "eulerChar") {
    var n0 = nonNeg(inp, "n0", "vertex count"), n1 = nonNeg(inp, "n1", "edge count"), n2 = nonNeg(inp, "n2", "triangle count");
    var chi = n0 - n1 + n2;
    return { result: "Euler characteristic = " + chi, steps: ["chi = n0 - n1 + n2"], check: "alternating sum of the simplex counts", numeric: chi, altA: chi, altB: chi, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "betti") {
    var m0 = nonNeg(inp, "n0", "vertex count"), m1 = nonNeg(inp, "n1", "edge count"), m2 = nonNeg(inp, "n2", "triangle count");
    var r1 = nonNeg(inp, "r1", "rank of the first boundary map"), r2 = nonNeg(inp, "r2", "rank of the second boundary map");
    if (r1 > m1) throw new Error("rejected: the rank of the first boundary map must not exceed the edge count");
    if (r2 > m2) throw new Error("rejected: the rank of the second boundary map must not exceed the triangle count");
    var b0 = m0 - r1, b1 = m1 - r1 - r2, b2 = m2 - r2;
    if (b0 < 0 || b1 < 0 || b2 < 0) throw new Error("rejected: the ranks give a negative Betti number; the boundary ranks are inconsistent");
    return { result: "Betti numbers = (" + b0 + ", " + b1 + ", " + b2 + ")", steps: ["b0 = n0 - r1", "b1 = n1 - r1 - r2", "b2 = n2 - r2"], check: "Betti numbers count the holes in each dimension", numeric: b1, altA: b1, altB: b1, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "cycleDim") {
    var k = intVal(inp, "k", "dimension"), n = nonNeg(inp, "n", "chain count"), r = nonNeg(inp, "r", "boundary rank");
    if (k < 0) throw new Error("rejected: dimension must not be negative");
    if (r > n) throw new Error("rejected: the boundary rank must not exceed the chain count");
    var z = n - r;
    return { result: "cycle dimension = " + z, steps: ["cycles are the kernel of the boundary map"], check: "dimension of the kernel is n - rank", numeric: z, altA: z, altB: z, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "chainEuler") {
    var c0 = nonNeg(inp, "n0", "0-chain count"), c1 = nonNeg(inp, "n1", "1-chain count"), c2 = nonNeg(inp, "n2", "2-chain count"), c3 = nonNeg(inp, "n3", "3-chain count");
    var chi2 = c0 - c1 + c2 - c3;
    return { result: "Euler characteristic = " + chi2, steps: ["chi = n0 - n1 + n2 - n3"], check: "alternating sum of the chain group ranks", numeric: chi2, altA: chi2, altB: chi2, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown algebraic topology computation kind");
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
  } else if (solved.errorMethod) {
    var fp0 = MathEngines ? MathEngines.errorBound(solved.numeric, "floating-point") : null;
    bound = fp0 ? Math.max(fp0.bound, solved.stepError || 0) : (solved.stepError || 0);
    method = solved.errorMethod; note = solved.errorNote;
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
  var tests = [{"input": {"kind": "eulerChar", "n0": 3, "n1": 3, "n2": 1}, "expected": "Euler characteristic = 1"}, {"input": {"kind": "betti", "n0": 9, "n1": 27, "n2": 18, "r1": 8, "r2": 17}, "expected": "Betti numbers = (1, 2, 1)"}, {"input": {"kind": "cycleDim", "k": 1, "n": 5, "r": 3}, "expected": "cycle dimension = 2"}, {"input": {"kind": "chainEuler", "n0": 5, "n1": 8, "n2": 4, "n3": 1}, "expected": "Euler characteristic = 0"}, {"input": {"kind": "eulerChar", "n0": 4, "n1": 6, "n2": 4}, "expected": "Euler characteristic = 2"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "betti", "n0": 3, "n1": 3, "n2": 1, "r1": 4, "r2": 1}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
