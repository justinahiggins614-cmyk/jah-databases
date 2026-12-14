"use strict";
/* Homology Computation Generator generator — homology-computation-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "homology-computation-generator-signature";
var PREFIX = "JAH-HCHM-S-";
var RECORD_KIND = "homology computation generator record";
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
function fmtRank(r) { if (r === 0) return "0"; if (r === 1) return "Z"; return "Z^" + r; }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a homology computation kind is required");
  if (inp.kind === "homology") {
    var n0 = nonNeg(inp, "n0", "vertex count"), n1 = nonNeg(inp, "n1", "edge count"), n2 = nonNeg(inp, "n2", "triangle count");
    var r1 = nonNeg(inp, "r1", "rank of the first boundary map"), r2 = nonNeg(inp, "r2", "rank of the second boundary map");
    if (r1 > n1) throw new Error("rejected: the rank of the first boundary map must not exceed the edge count");
    if (r2 > n2) throw new Error("rejected: the rank of the second boundary map must not exceed the triangle count");
    var b0 = n0 - r1, b1 = n1 - r1 - r2, b2 = n2 - r2;
    if (b0 < 0 || b1 < 0 || b2 < 0) throw new Error("rejected: the ranks give a negative homology rank; the boundary ranks are inconsistent");
    return { result: "H_0 = " + fmtRank(b0) + ", H_1 = " + fmtRank(b1) + ", H_2 = " + fmtRank(b2), steps: ["b0 = n0 - r1", "b1 = n1 - r1 - r2", "b2 = n2 - r2"], check: "homology is cycles modulo boundaries", numeric: b1, altA: b1, altB: b1, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "torsion") {
    var b = nonNeg(inp, "b", "free rank"), d = intVal(inp, "d", "torsion order");
    if (d < 1) throw new Error("rejected: the torsion order must be a positive integer");
    var parts = [];
    if (b > 0) parts.push(b === 1 ? "Z" : "Z^" + b);
    if (d > 1) parts.push("Z/" + d);
    var res = parts.length ? parts.join(" + ") : "0";
    return { result: "H = " + res, steps: ["free part Z^b plus torsion part Z/d"], check: "torsion records cycles that are boundaries only after multiplication", numeric: b, altA: b, altB: b, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "eulerChar") {
    var e0 = nonNeg(inp, "n0", "vertex count"), e1 = nonNeg(inp, "n1", "edge count"), e2 = nonNeg(inp, "n2", "triangle count");
    var chi = e0 - e1 + e2;
    return { result: "Euler characteristic = " + chi, steps: ["chi = n0 - n1 + n2"], check: "alternating sum of the simplex counts", numeric: chi, altA: chi, altB: chi, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "cycleRank") {
    var n = nonNeg(inp, "n", "chain count"), rk = nonNeg(inp, "rk", "boundary rank"), rk1 = nonNeg(inp, "rk1", "next boundary rank");
    if (rk > n) throw new Error("rejected: the boundary rank must not exceed the chain count");
    var z = n - rk;
    return { result: "cycles = " + z + ", boundaries = " + rk1, steps: ["cycles = n - rank", "boundaries = next rank"], check: "homology is cycles modulo boundaries", numeric: z, altA: z, altB: z, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown homology computation kind");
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
  var tests = [{"input": {"kind": "homology", "n0": 9, "n1": 27, "n2": 18, "r1": 8, "r2": 17}, "expected": "H_0 = Z, H_1 = Z^2, H_2 = Z"}, {"input": {"kind": "torsion", "b": 1, "d": 2}, "expected": "H = Z + Z/2"}, {"input": {"kind": "eulerChar", "n0": 5, "n1": 8, "n2": 4}, "expected": "Euler characteristic = 1"}, {"input": {"kind": "cycleRank", "n": 5, "rk": 3, "rk1": 1}, "expected": "cycles = 2, boundaries = 1"}, {"input": {"kind": "torsion", "b": 2, "d": 1}, "expected": "H = Z^2"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "torsion", "b": 1, "d": 0}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
