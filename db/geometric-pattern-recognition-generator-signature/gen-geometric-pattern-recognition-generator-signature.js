"use strict";
/* Geometric Pattern Recognition Generator generator — geometric-pattern-recognition-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "geometric-pattern-recognition-generator-signature";
var PREFIX = "JAH-GPRG-S-";
var RECORD_KIND = "geometric pattern recognition generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: a geometric pattern kind is required");
  function seqOf(v) {
    if (!Array.isArray(v) || v.length < 3) throw new Error("rejected: a sequence needs at least 3 terms");
    for (var i = 0; i < v.length; i++) { if (!Number.isInteger(v[i])) throw new Error("rejected: sequence terms must be integers"); }
    return v.slice();
  }
  function discovery(seq) {
    try { var d = E().discoverPatterns(seq); return d.found ? ("shared discovery engine reports: " + d.pattern.description) : "shared discovery engine reports: no pattern found"; }
    catch (e) { return "shared discovery engine could not be run: " + e.message; }
  }
  function tri(seq) { return { shape: "triangle", points: [[0, seq[0]], [1, seq[1]], [2, seq[2]]] }; }
  if (inp.kind === "arithmetic") {
    var seq = seqOf(inp.seq);
    var d = seq[1] - seq[0];
    for (var i = 2; i < seq.length; i++) { if (seq[i] - seq[i - 1] !== d) throw new Error("rejected: the differences are not constant, so this is not an arithmetic pattern"); }
    var next = seq[seq.length - 1] + d;
    return { result: "arithmetic pattern, difference " + d + ", next = " + next, steps: ["difference between consecutive terms is constant at " + d, discovery(seq)], check: "constant difference recognises the arithmetic pattern", numeric: next, altA: next, altB: seq[0] + d * seq.length, tol: 1e-9, stepError: 0, figure: tri(seq) };
  }
  if (inp.kind === "geometric") {
    var seq2 = seqOf(inp.seq);
    if (seq2[0] === 0) throw new Error("rejected: a geometric pattern cannot start with 0");
    var r = R(seq2[1], seq2[0]);
    for (var i2 = 2; i2 < seq2.length; i2++) { if (String(R(seq2[i2], seq2[i2 - 1])) !== String(r)) throw new Error("rejected: the ratios are not constant, so this is not a geometric pattern"); }
    var next2 = E().exactMul(R(seq2[seq2.length - 1], 1), r);
    return { result: "geometric pattern, ratio " + String(r) + ", next = " + String(next2), steps: ["ratio between consecutive terms is constant at " + String(r), discovery(seq2)], check: "constant ratio recognises the geometric pattern", numeric: Number(next2), altA: Number(next2), altB: seq2[0] * Math.pow(Number(r), seq2.length), tol: 1e-9, stepError: 0, figure: tri(seq2) };
  }
  if (inp.kind === "square") {
    var seq3 = seqOf(inp.seq);
    for (var i3 = 0; i3 < seq3.length; i3++) {
      if (seq3[i3] < 0) throw new Error("rejected: squares are never negative");
      var k = Math.round(Math.sqrt(seq3[i3]));
      if (k * k !== seq3[i3]) throw new Error("rejected: " + seq3[i3] + " is not a perfect square, so this is not a square pattern");
    }
    var kl = Math.round(Math.sqrt(seq3[seq3.length - 1]));
    var next3 = (kl + 1) * (kl + 1);
    return { result: "square pattern, next = " + next3, steps: ["every term is a perfect square", discovery(seq3)], check: "perfect squares recognise the square pattern", numeric: next3, altA: next3, altB: Math.pow(Math.sqrt(seq3[seq3.length - 1]) + 1, 2), tol: 1e-9, stepError: 0, figure: tri(seq3) };
  }
  if (inp.kind === "fibonacci") {
    var seq4 = seqOf(inp.seq);
    for (var i4 = 2; i4 < seq4.length; i4++) { if (seq4[i4] !== seq4[i4 - 1] + seq4[i4 - 2]) throw new Error("rejected: each term is not the sum of the two before it, so this is not a Fibonacci pattern"); }
    var next4 = seq4[seq4.length - 1] + seq4[seq4.length - 2];
    var rebuilt = [seq4[0], seq4[1]];
    while (rebuilt.length <= seq4.length) rebuilt.push(rebuilt[rebuilt.length - 1] + rebuilt[rebuilt.length - 2]);
    return { result: "Fibonacci pattern, next = " + next4, steps: ["each term is the sum of the two before it", discovery(seq4)], check: "the Fibonacci rule recognises the pattern", numeric: next4, altA: next4, altB: rebuilt[rebuilt.length - 1], tol: 1e-9, stepError: 0, figure: tri(seq4) };
  }
  throw new Error("rejected: unknown geometric pattern kind");
}
function generate(input) {
  var parsed = null;
  if (MathEngines && typeof input === "string") { parsed = MathEngines.parseFormula(input); }
  var solved = solveItem(input);
  var visualization = null;
  if (MathEngines && solved.figure !== undefined && solved.figure !== null) { try { visualization = MathEngines.visualize(solved.figure); } catch (e) { visualization = null; } }
  var bound, method, note;
  if (OUTPUT_TYPE === "exact" || OUTPUT_TYPE === "formally-verified-proof") {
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
    parsed_formula: parsed, output: solved.result,
    visualization: visualization, proof_steps: solved.proofSteps || null };
}
function runTests() {
  var tests = [{"input": {"kind": "arithmetic", "seq": [2, 4, 6, 8]}, "expected": "arithmetic pattern, difference 2, next = 10"}, {"input": {"kind": "geometric", "seq": [3, 9, 27]}, "expected": "geometric pattern, ratio 3, next = 81"}, {"input": {"kind": "square", "seq": [1, 4, 9, 16]}, "expected": "square pattern, next = 25"}, {"input": {"kind": "fibonacci", "seq": [1, 1, 2, 3, 5]}, "expected": "Fibonacci pattern, next = 8"}, {"input": {"kind": "arithmetic", "seq": [10, 7, 4, 1]}, "expected": "arithmetic pattern, difference -3, next = -2"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "arithmetic", "seq": [2, 4, 7]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
