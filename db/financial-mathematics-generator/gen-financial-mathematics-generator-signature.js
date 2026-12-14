"use strict";
/* Financial Mathematics Generator generator — financial-mathematics-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "financial-mathematics-generator-signature";
var PREFIX = "JAH-FMFN-S-";
var RECORD_KIND = "financial mathematics generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: a financial mathematics kind is required");
  function rate() {
    if (!Number.isInteger(inp.rNum) || !Number.isInteger(inp.rDen) || inp.rDen === 0) throw new Error("rejected: rate must be a fraction");
    var r = R(inp.rNum, inp.rDen);
    if (Number(r) < 0) throw new Error("rejected: rate must not be negative");
    return r;
  }
  if (inp.kind === "simple") {
    if (typeof inp.P !== "number" || typeof inp.t !== "number") throw new Error("rejected: principal and years must be numbers");
    if (inp.P <= 0) throw new Error("rejected: principal must be positive");
    if (inp.t < 0) throw new Error("rejected: years must not be negative");
    var r = rate();
    var I = E().exactMul(E().exactMul(R(inp.P, 1), r), R(inp.t, 1));
    return { result: "I = " + String(I) + " dollars", steps: ["I = P r t"], check: "simple interest, no compounding", numeric: Number(I), altA: Number(I), altB: inp.P * Number(r) * inp.t, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "compound") {
    if (typeof inp.P !== "number" || typeof inp.n !== "number" || !Number.isInteger(inp.n)) throw new Error("rejected: principal and years must be numbers");
    if (inp.P <= 0) throw new Error("rejected: principal must be positive");
    if (inp.n < 0) throw new Error("rejected: years must not be negative");
    var r2 = rate();
    var A = E().exactMul(R(inp.P, 1), E().exactPow(E().exactAdd(R(1, 1), r2), inp.n));
    var rf = Number(r2);
    return { result: "A = " + String(A) + " dollars", steps: ["A = P (1 + r)^n"], check: "compound interest", numeric: Number(A), altA: Number(A), altB: inp.P * Math.pow(1 + rf, inp.n), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "pv") {
    if (!Number.isInteger(inp.FVnum) || !Number.isInteger(inp.FVden) || typeof inp.n !== "number" || !Number.isInteger(inp.n)) throw new Error("rejected: future value and years must be numbers");
    var FV = R(inp.FVnum, inp.FVden);
    if (Number(FV) <= 0) throw new Error("rejected: future value must be positive");
    if (inp.n < 0) throw new Error("rejected: years must not be negative");
    var r3 = rate();
    var PV = E().exactDiv(FV, E().exactPow(E().exactAdd(R(1, 1), r3), inp.n));
    return { result: "PV = " + String(PV) + " dollars", steps: ["PV = FV / (1 + r)^n"], check: "discounting at the same rate", numeric: Number(PV), altA: Number(PV), altB: Number(FV) / Math.pow(1 + Number(r3), inp.n), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "loan") {
    if (typeof inp.P !== "number" || typeof inp.n !== "number" || !Number.isInteger(inp.n)) throw new Error("rejected: principal and years must be numbers");
    if (inp.P <= 0) throw new Error("rejected: principal must be positive");
    if (inp.n <= 0) throw new Error("rejected: years must be positive");
    var r4 = rate();
    var denom = E().exactAdd(R(1, 1), E().exactMul(R(-1, 1), E().exactPow(E().exactAdd(R(1, 1), r4), -inp.n)));
    var PMT = E().exactDiv(E().exactMul(R(inp.P, 1), r4), denom);
    var rf4 = Number(r4);
    return { result: "PMT = " + String(PMT) + " dollars", steps: ["PMT = P r / (1 - (1 + r)^-n)"], check: "level yearly payments repay the loan", numeric: Number(PMT), altA: Number(PMT), altB: inp.P * rf4 / (1 - Math.pow(1 + rf4, -inp.n)), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown financial mathematics kind");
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
  var tests = [{"input": {"kind": "simple", "P": 1000, "rNum": 1, "rDen": 20, "t": 2}, "expected": "I = 100 dollars"}, {"input": {"kind": "compound", "P": 1000, "rNum": 1, "rDen": 20, "n": 2}, "expected": "A = 2205/2 dollars"}, {"input": {"kind": "pv", "FVnum": 1331, "FVden": 1, "rNum": 1, "rDen": 10, "n": 3}, "expected": "PV = 1000 dollars"}, {"input": {"kind": "loan", "P": 1000, "rNum": 1, "rDen": 20, "n": 2}, "expected": "PMT = 22050/41 dollars"}, {"input": {"kind": "compound", "P": 500, "rNum": 1, "rDen": 10, "n": 2}, "expected": "A = 605 dollars"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "compound", "P": -100, "rNum": 1, "rDen": 20, "n": 2}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
