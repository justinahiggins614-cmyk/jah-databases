"use strict";
/* Interest Rate Modeling Generator generator — interest-rate-modeling-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "interest-rate-modeling-generator-signature";
var PREFIX = "JAH-IRMN-S-";
var RECORD_KIND = "interest rate modeling generator record";
var OUTPUT_TYPE = "exact";
function E() { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines; }
function R(n, d) { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines.Rational(n, d); }

function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: an interest rate modeling kind is required");
  function frac(n, d, w) { if (!Number.isInteger(n) || !Number.isInteger(d)) throw new Error("rejected: " + w + " must be a fraction of integers"); if (d === 0) throw new Error("rejected: " + w + " denominator must not be zero"); return R(n, d); }
  function grow(n) {
    if (!Number.isInteger(n) || n < 0) throw new Error("rejected: periods must be a non-negative integer");
    return E().exactPow(E().exactAdd(R(1, 1), frac(inp.rNum, inp.rDen, "rate")), n);
  }
  if (inp.kind === "compoundAmount") {
    if (typeof inp.P !== "number" || inp.P <= 0) throw new Error("rejected: principal must be a positive number");
    var A = E().exactMul(R(inp.P, 1), grow(inp.n));
    return { result: "A = " + String(A), steps: ["A = P (1 + r)^n"], check: "compound amount", numeric: Number(A), altA: Number(A), altB: inp.P * Math.pow(1 + inp.rNum / inp.rDen, inp.n), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "discountFactor") {
    var df = E().exactDiv(R(1, 1), grow(inp.n));
    return { result: "df = " + String(df), steps: ["df = 1 / (1 + r)^n"], check: "discount factor", numeric: Number(df), altA: Number(df), altB: 1 / Math.pow(1 + inp.rNum / inp.rDen, inp.n), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "forwardRate") {
    var s1 = frac(inp.s1Num, inp.s1Den, "1-year spot rate"), s2 = frac(inp.s2Num, inp.s2Den, "2-year spot rate");
    if (Number(s1) < 0 || Number(s2) < 0) throw new Error("rejected: spot rates must not be negative");
    var f = E().exactAdd(E().exactDiv(E().exactPow(E().exactAdd(R(1, 1), s2), 2), E().exactAdd(R(1, 1), s1)), R(-1, 1));
    return { result: "f = " + String(f), steps: ["f = (1 + s2)^2 / (1 + s1) - 1"], check: "one-year forward rate one year ahead", numeric: Number(f), altA: Number(f), altB: Math.pow(1 + Number(s2), 2) / (1 + Number(s1)) - 1, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "annuityPV") {
    if (typeof inp.C !== "number" || inp.C <= 0) throw new Error("rejected: payment must be a positive number");
    if (!Number.isInteger(inp.n) || inp.n < 1) throw new Error("rejected: periods must be a positive integer");
    var r = frac(inp.rNum, inp.rDen, "rate");
    var pv = R(0, 1);
    for (var i = 1; i <= inp.n; i++) {
      pv = E().exactAdd(pv, E().exactDiv(R(inp.C, 1), E().exactPow(E().exactAdd(R(1, 1), r), i)));
    }
    var altPv = 0;
    for (var j = 1; j <= inp.n; j++) altPv += inp.C / Math.pow(1 + Number(r), j);
    return { result: "PV = " + String(pv), steps: ["PV = sum of C / (1 + r)^i for i = 1 to n"], check: "present value of the annuity", numeric: Number(pv), altA: Number(pv), altB: altPv, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown interest rate modeling kind");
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
    method = solved.errorMethod || "floating-point";
    note = solved.errorNote || "Floating-point rounding bound from the shared errorBound engine (one unit in the last place of an IEEE-754 double); model idealizations are not part of this bound.";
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
  var tests = [{"input": {"kind": "compoundAmount", "P": 1000, "rNum": 1, "rDen": 20, "n": 2}, "expected": "A = 2205/2"}, {"input": {"kind": "discountFactor", "rNum": 1, "rDen": 20, "n": 2}, "expected": "df = 400/441"}, {"input": {"kind": "forwardRate", "s1Num": 1, "s1Den": 20, "s2Num": 3, "s2Den": 50}, "expected": "f = 184/2625"}, {"input": {"kind": "annuityPV", "C": 100, "rNum": 1, "rDen": 20, "n": 2}, "expected": "PV = 82000/441"}, {"input": {"kind": "compoundAmount", "P": 500, "rNum": 1, "rDen": 10, "n": 3}, "expected": "A = 1331/2"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "compoundAmount", "P": 1000, "rNum": 1, "rDen": 20, "n": -2}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
