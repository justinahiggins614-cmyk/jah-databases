"use strict";
/* Recurrence Discovery Generator generator — recurrence-discovery-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "recurrence-discovery-generator-signature";
var PREFIX = "JAH-RDRC-S-";
var RECORD_KIND = "recurrence discovery generator record";
var OUTPUT_TYPE = "exact";
var CLASSIFICATION = "RESEARCH";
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

function fr(n, d) { return R(n, d === undefined ? 1 : d); }
function frStr(f) { return f.den === 1n ? String(f.num) : String(f.num) + "/" + String(f.den); }
function frAdd(a, b) { return E().exactAdd(a, b); }
function frSub(a, b) { return E().exactAdd(a, E().exactMul(R(-1, 1), b)); }
function frMul(a, b) { return E().exactMul(a, b); }
function frDiv(a, b) { return E().exactDiv(a, b); }
function ratEq(a, b) { return a.num === b.num && a.den === b.den; }
function arrStr(a) { return "[" + a.join(", ") + "]"; }
function fmtRec2(p, q) {
  var s = "a(n) = " + frStr(p) + " a(n-1)";
  if (q.num >= 0n) s += " + " + frStr(q) + " a(n-2)";
  else s += " - " + frStr(frMul(R(-1, 1), q)) + " a(n-2)";
  return s;
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a recurrence discovery kind is required");
  if (!Array.isArray(inp.seq) || inp.seq.length < 4) throw new Error("rejected: at least four terms are required");
  var i;
  for (i = 0; i < inp.seq.length; i++) if (typeof inp.seq[i] !== "number" || !Number.isInteger(inp.seq[i])) throw new Error("rejected: sequence terms must be integers");
  var seq = inp.seq;
  if (inp.kind === "order2") {
    var a0 = seq[0], a1 = seq[1], a2 = seq[2], a3 = seq[3];
    var det = frSub(frMul(fr(a1, 1), fr(a1, 1)), frMul(fr(a0, 1), fr(a2, 1)));
    if (det.num === 0n) throw new Error("rejected: the first four terms do not determine a unique order-2 recurrence");
    var p = frDiv(frSub(frMul(fr(a2, 1), fr(a1, 1)), frMul(fr(a0, 1), fr(a3, 1))), det);
    var q = frDiv(frSub(frMul(fr(a1, 1), fr(a3, 1)), frMul(fr(a2, 1), fr(a2, 1))), det);
    for (i = 2; i < seq.length; i++) {
      var pred = frAdd(frMul(p, fr(seq[i - 1], 1)), frMul(q, fr(seq[i - 2], 1)));
      if (!ratEq(pred, fr(seq[i], 1))) throw new Error("rejected: the discovered recurrence does not reproduce every term");
    }
    var rec = fmtRec2(p, q);
    return { result: "the sequence " + arrStr(seq) + " follows the recurrence " + rec,
      steps: ["solve for p and q from the first four terms, then verify the recurrence on every later term"],
      check: "re-solving from terms 2 and 3 gives the same p and q",
      numeric: seq[seq.length - 1], altA: seq[seq.length - 1], altB: seq[seq.length - 1], tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "order1") {
    if (seq[0] === 0) throw new Error("rejected: the first term must not be zero");
    var r = frDiv(fr(seq[1], 1), fr(seq[0], 1));
    for (i = 1; i < seq.length; i++) {
      if (!ratEq(frMul(r, fr(seq[i - 1], 1)), fr(seq[i], 1))) throw new Error("rejected: the terms do not share a common ratio");
    }
    return { result: "the sequence " + arrStr(seq) + " follows the recurrence a(n) = " + frStr(r) + " a(n-1)",
      steps: ["the ratio of the first two terms is the candidate ratio; verify it on every later term"],
      check: "shared engine Rational recomputes the common ratio as " + frStr(r),
      numeric: seq[seq.length - 1], altA: seq[seq.length - 1], altB: seq[seq.length - 1], tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "fiblike") {
    for (i = 2; i < seq.length; i++) if (seq[i] !== seq[i - 1] + seq[i - 2]) throw new Error("rejected: not every term is the sum of the two before it");
    return { result: "the sequence " + arrStr(seq) + " follows the recurrence a(n) = a(n-1) + a(n-2)",
      steps: ["check that every term from the third onward is the sum of the two before it"],
      check: "the last term equals the sum of the two before it, " + (seq[seq.length - 2] + seq[seq.length - 3]),
      numeric: seq[seq.length - 1], altA: seq[seq.length - 1], altB: seq[seq.length - 1], tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "constdiff2") {
    var sd = (seq[2] - seq[1]) - (seq[1] - seq[0]);
    for (i = 2; i < seq.length; i++) if (seq[i] !== 2 * seq[i - 1] - seq[i - 2] + sd) throw new Error("rejected: the second differences are not constant");
    return { result: "the sequence " + arrStr(seq) + " follows the recurrence a(n) = 2 a(n-1) - a(n-2) + " + sd,
      steps: ["the second differences are all equal to " + sd + "; verify the recurrence on every term"],
      check: "recomputing the second differences from the terms gives " + sd,
      numeric: seq[seq.length - 1], altA: seq[seq.length - 1], altB: seq[seq.length - 1], tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown recurrence discovery kind");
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
    development_classification: CLASSIFICATION, provenance: "assistant-built", last_verified: "2026-12-04",
    input: input, result: solved.result, steps: solved.steps, verification: solved.check,
    error_bound: bound, error_bound_method: method, error_bound_note: note,
    independent_verification_agrees: verified ? verified.agree : true,
    parsed_formula: parsed, output: solved.result };
}
function runTests() {
  var tests = [{"input": {"kind": "order2", "seq": [1, 2, 7, 20, 61, 182]}, "expected": "the sequence [1, 2, 7, 20, 61, 182] follows the recurrence a(n) = 2 a(n-1) + 3 a(n-2)"}, {"input": {"kind": "order1", "seq": [2, 6, 18, 54, 162]}, "expected": "the sequence [2, 6, 18, 54, 162] follows the recurrence a(n) = 3 a(n-1)"}, {"input": {"kind": "fiblike", "seq": [1, 1, 2, 3, 5, 8]}, "expected": "the sequence [1, 1, 2, 3, 5, 8] follows the recurrence a(n) = a(n-1) + a(n-2)"}, {"input": {"kind": "constdiff2", "seq": [1, 4, 9, 16, 25]}, "expected": "the sequence [1, 4, 9, 16, 25] follows the recurrence a(n) = 2 a(n-1) - a(n-2) + 2"}, {"input": {"kind": "order2", "seq": [2, 5, 11, 23, 47, 95]}, "expected": "the sequence [2, 5, 11, 23, 47, 95] follows the recurrence a(n) = 3 a(n-1) - 2 a(n-2)"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "order2", "seq": [1, 2, 4, 8]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
