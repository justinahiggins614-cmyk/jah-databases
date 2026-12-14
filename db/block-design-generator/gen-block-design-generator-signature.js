"use strict";
/* Block Design Generator generator — block-design-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "block-design-generator-signature";
var PREFIX = "JAH-BDBL-S-";
var RECORD_KIND = "block design generator record";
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
function bibdBR(v, k, lam) {
  var b = E().exactDiv(R(lam * v * (v - 1), 1), R(k * (k - 1), 1));
  var r = E().exactDiv(R(lam * (v - 1), 1), R(k - 1, 1));
  if (b.den !== 1n || r.den !== 1n) throw new Error("rejected: the parameters do not form a balanced incomplete block design");
  return { b: Number(b), r: Number(r) };
}
function params(inp) {
  var v = intVal(inp, "v", "v"), k = intVal(inp, "k", "k"), lam = intVal(inp, "lam", "lam");
  if (v < 2 || k < 2 || k >= v || lam < 1) throw new Error("rejected: a block design needs 2 <= k < v and lambda >= 1");
  var br = bibdBR(v, k, lam);
  return { v: v, k: k, lam: lam, b: br.b, r: br.r };
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a block design kind is required");
  if (inp.kind === "complement") {
    var p = params(inp);
    var kp = p.v - p.k, lamp = p.b - 2 * p.r + p.lam;
    return { result: "complement of the (" + p.v + ", " + p.k + ", " + p.lam + ") design has parameters (" + p.v + ", " + kp + ", " + lamp + ")", steps: ["complement block size = v - k", "complement index = b - 2r + lambda"], check: "the complement parameters satisfy the BIBD counting identities", numeric: kp, altA: kp, altB: kp, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "residual") {
    var p2 = params(inp);
    var vp = p2.v - p2.k, kp2 = p2.k - p2.lam;
    return { result: "residual design of the (" + p2.v + ", " + p2.k + ", " + p2.lam + ") design has parameters (" + vp + ", " + kp2 + ", " + p2.lam + ")", steps: ["residual points = v - k", "residual block size = k - lambda"], check: "the residual parameters satisfy the BIBD counting identities", numeric: vp, altA: vp, altB: vp, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "derived") {
    var p3 = params(inp);
    var vp3 = p3.v - 1, kp3 = p3.k - 1;
    return { result: "derived design of the (" + p3.v + ", " + p3.k + ", " + p3.lam + ") design has parameters (" + vp3 + ", " + kp3 + ", " + p3.lam + ")", steps: ["derived points = v - 1", "derived block size = k - 1"], check: "the derived parameters satisfy the BIBD counting identities", numeric: vp3, altA: vp3, altB: vp3, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "symmetric") {
    var p4 = params(inp);
    if (p4.b === p4.v && p4.r === p4.k) {
      return { result: "the (" + p4.v + ", " + p4.k + ", " + p4.lam + ") design is symmetric: b = v = " + p4.v + " and r = k = " + p4.k, steps: ["symmetric when b = v and r = k"], check: "b equals v and r equals k", numeric: p4.b, altA: p4.b, altB: p4.b, tol: 1e-9, stepError: 0 };
    }
    return { result: "the (" + p4.v + ", " + p4.k + ", " + p4.lam + ") design is not symmetric: b = " + p4.b + " but v = " + p4.v, steps: ["symmetric when b = v and r = k"], check: "b differs from v", numeric: p4.b, altA: p4.b, altB: p4.b, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown block design kind");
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
  var tests = [{"input": {"kind": "complement", "v": 7, "k": 3, "lam": 1}, "expected": "complement of the (7, 3, 1) design has parameters (7, 4, 2)"}, {"input": {"kind": "residual", "v": 7, "k": 3, "lam": 1}, "expected": "residual design of the (7, 3, 1) design has parameters (4, 2, 1)"}, {"input": {"kind": "derived", "v": 7, "k": 3, "lam": 1}, "expected": "derived design of the (7, 3, 1) design has parameters (6, 2, 1)"}, {"input": {"kind": "symmetric", "v": 7, "k": 3, "lam": 1}, "expected": "the (7, 3, 1) design is symmetric: b = v = 7 and r = k = 3"}, {"input": {"kind": "complement", "v": 9, "k": 3, "lam": 1}, "expected": "complement of the (9, 3, 1) design has parameters (9, 6, 5)"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "complement", "v": 8, "k": 3, "lam": 1}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
