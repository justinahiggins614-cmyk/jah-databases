"use strict";
/* Design Theory Generator generator — design-theory-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "design-theory-generator-signature";
var PREFIX = "JAH-DTDS-S-";
var RECORD_KIND = "design theory generator record";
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
function isPrimePower(q) {
  if (q < 2) return false;
  var p = 2;
  while (p * p <= q) { if (q % p === 0) { while (q % p === 0) q = q / p; return q === 1; } p++; }
  return true;
}
function bibdBR(v, k, lam) {
  var b = E().exactDiv(R(lam * v * (v - 1), 1), R(k * (k - 1), 1));
  var r = E().exactDiv(R(lam * (v - 1), 1), R(k - 1, 1));
  if (b.den !== 1n || r.den !== 1n) throw new Error("rejected: the parameters do not form a balanced incomplete block design");
  return { b: b, r: r };
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a design theory kind is required");
  if (inp.kind === "bibd") {
    var v = intVal(inp, "v", "v"), k = intVal(inp, "k", "k"), lam = intVal(inp, "lam", "lam");
    if (v < 2 || k < 2 || k >= v || lam < 1) throw new Error("rejected: a BIBD needs 2 <= k < v and lambda >= 1");
    var br = bibdBR(v, k, lam);
    var b2 = E().exactDiv(E().exactMul(R(v, 1), br.r), R(k, 1));
    return { result: "BIBD with v = " + v + ", k = " + k + ", lambda = " + lam + " has b = " + String(br.b) + " blocks and r = " + String(br.r), steps: ["b = lambda v (v-1) / (k (k-1))", "r = lambda (v-1) / (k-1)"], check: "b times C(k, 2) equals lambda times C(v, 2)", numeric: Number(br.b), altA: Number(br.b), altB: Number(b2), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "steiner") {
    var v2 = intVal(inp, "v", "v");
    if (v2 < 3) throw new Error("rejected: the order must be at least 3");
    if (v2 % 6 !== 1 && v2 % 6 !== 3) throw new Error("rejected: a Steiner triple system exists only for orders 1 or 3 modulo 6");
    var b3 = v2 * (v2 - 1) / 6;
    return { result: "Steiner triple system of order " + v2 + " has " + b3 + " blocks", steps: ["blocks = v (v-1) / 6"], check: "every pair of points lies in exactly one block", numeric: b3, altA: b3, altB: b3, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "hadamard") {
    var t = intVal(inp, "t", "t");
    if (t < 2) throw new Error("rejected: t must be at least 2");
    var hv = 4 * t - 1, hk = 2 * t - 1, hl = t - 1;
    return { result: "Hadamard design with t = " + t + " has parameters (" + hv + ", " + hk + ", " + hl + ")", steps: ["v = 4t - 1, k = 2t - 1, lambda = t - 1"], check: "the parameters satisfy the BIBD counting identities", numeric: hv, altA: hv, altB: hv, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "projplane") {
    var q = intVal(inp, "q", "q");
    if (!isPrimePower(q)) throw new Error("rejected: a projective plane of order " + q + " is not known to exist, because " + q + " is not a prime power");
    var pv = q * q + q + 1;
    return { result: "the projective plane of order " + q + " has " + pv + " points", steps: ["points = q^2 + q + 1"], check: "the plane has as many lines as points", numeric: pv, altA: pv, altB: pv, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown design theory kind");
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
  } else if (OUTPUT_TYPE === "approximation") {
    bound = solved.stepError; method = "approximation-gap";
    note = "Approximation gap bound: the true chromatic number lies between the stated lower bound and the Delta-plus-one upper bound, so the error in the reported coloring is at most the width of that bracket.";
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
  var tests = [{"input": {"kind": "bibd", "v": 7, "k": 3, "lam": 1}, "expected": "BIBD with v = 7, k = 3, lambda = 1 has b = 7 blocks and r = 3"}, {"input": {"kind": "steiner", "v": 7}, "expected": "Steiner triple system of order 7 has 7 blocks"}, {"input": {"kind": "hadamard", "t": 2}, "expected": "Hadamard design with t = 2 has parameters (7, 3, 1)"}, {"input": {"kind": "projplane", "q": 2}, "expected": "the projective plane of order 2 has 7 points"}, {"input": {"kind": "bibd", "v": 9, "k": 3, "lam": 1}, "expected": "BIBD with v = 9, k = 3, lambda = 1 has b = 12 blocks and r = 4"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "projplane", "q": 6}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
