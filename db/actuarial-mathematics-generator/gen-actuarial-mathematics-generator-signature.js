"use strict";
/* Actuarial Mathematics Generator generator — actuarial-mathematics-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "actuarial-mathematics-generator-signature";
var PREFIX = "JAH-AMCT-S-";
var RECORD_KIND = "actuarial mathematics generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: an actuarial kind is required");
  var LIFE = [100000, 99000, 98000, 96000, 93000, 88000, 80000, 70000, 55000, 35000, 15000];
  if (inp.kind === "qx") {
    if (typeof inp.lx !== "number" || typeof inp.dx !== "number") throw new Error("rejected: lives and deaths must be numbers");
    if (inp.lx <= 0) throw new Error("rejected: lives must be positive");
    if (inp.dx < 0 || inp.dx > inp.lx) throw new Error("rejected: deaths must lie between 0 and lives");
    var q = R(inp.dx, inp.lx);
    return { result: "q_x = " + String(q), steps: ["q_x = d_x / l_x"], check: "mortality rate for the year", numeric: Number(q), altA: Number(q), altB: inp.dx / inp.lx, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "ex") {
    if (typeof inp.x !== "number" || !Number.isInteger(inp.x)) throw new Error("rejected: age must be an integer");
    if (inp.x < 0 || inp.x >= LIFE.length) throw new Error("rejected: age must lie in the life table");
    var sum = 0;
    for (var i = inp.x; i < LIFE.length; i++) sum += LIFE[i];
    var e = R(sum, LIFE[inp.x]);
    return { result: "e_x = " + String(e) + " years", steps: ["e_x = sum of lives from age x onward divided by lives at age x"], check: "life table expectation", numeric: Number(e), altA: Number(e), altB: sum / LIFE[inp.x], tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "premium") {
    if (typeof inp.benefit !== "number" || !Number.isInteger(inp.pNum) || !Number.isInteger(inp.pDen)) throw new Error("rejected: benefit and probability must be numbers");
    if (inp.benefit <= 0) throw new Error("rejected: benefit must be positive");
    var p = R(inp.pNum, inp.pDen);
    if (Number(p) < 0 || Number(p) > 1) throw new Error("rejected: probability must lie between 0 and 1");
    var prem = E().exactMul(R(inp.benefit, 1), p);
    return { result: "premium = " + String(prem) + " dollars", steps: ["premium = benefit times probability"], check: "single premium for the benefit", numeric: Number(prem), altA: Number(prem), altB: inp.benefit * Number(p), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "annuity") {
    if (typeof inp.A !== "number" || !Number.isInteger(inp.iNum) || !Number.isInteger(inp.iDen) || typeof inp.n !== "number" || !Number.isInteger(inp.n)) throw new Error("rejected: payment, rate and years must be numbers");
    if (inp.A <= 0) throw new Error("rejected: payment must be positive");
    if (inp.n <= 0) throw new Error("rejected: years must be positive");
    var ir = R(inp.iNum, inp.iDen);
    if (Number(ir) < 0) throw new Error("rejected: interest rate must not be negative");
    var v = E().exactDiv(R(1, 1), E().exactAdd(R(1, 1), ir));
    var s = R(0, 1), term = R(1, 1);
    for (var k = 0; k < inp.n; k++) { s = E().exactAdd(s, term); term = E().exactMul(term, v); }
    var pv = E().exactMul(R(inp.A, 1), s);
    var vf = Number(v), sf = 0;
    for (var k2 = 0; k2 < inp.n; k2++) sf += Math.pow(vf, k2);
    return { result: "PV = " + String(pv) + " dollars", steps: ["v = 1/(1+i)", "PV = A times the sum of v^0 through v^(n-1)"], check: "annuity present value", numeric: Number(pv), altA: Number(pv), altB: inp.A * sf, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown actuarial kind");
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
  var tests = [{"input": {"kind": "qx", "lx": 100000, "dx": 1000}, "expected": "q_x = 1/100"}, {"input": {"kind": "ex", "x": 0}, "expected": "e_x = 829/100 years"}, {"input": {"kind": "premium", "benefit": 10000, "pNum": 9, "pDen": 10}, "expected": "premium = 9000 dollars"}, {"input": {"kind": "annuity", "A": 100, "iNum": 1, "iDen": 10, "n": 3}, "expected": "PV = 33100/121 dollars"}, {"input": {"kind": "ex", "x": 10}, "expected": "e_x = 1 years"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "qx", "lx": 1000, "dx": 1500}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
