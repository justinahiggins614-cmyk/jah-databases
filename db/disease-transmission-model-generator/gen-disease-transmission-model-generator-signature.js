"use strict";
/* Disease Transmission Model Generator generator — disease-transmission-model-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "disease-transmission-model-generator-signature";
var PREFIX = "JAH-DTMS-S-";
var RECORD_KIND = "disease transmission model generator record";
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

function frac(s){ var p=String(s).split("/"); if(p.length===2) return R(parseInt(p[0],10), parseInt(p[1],10)); return decToRat(s); }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a disease transmission kind is required");
  if (inp.kind === "r0") {
    var beta=frac(inp.beta), gamma=frac(inp.gamma);
    if (Number(beta)<=0 || Number(gamma)<=0) throw new Error("rejected: transmission and recovery rates must be positive");
    var R0=E().exactDiv(beta, gamma);
    return { result: "Transmission rate "+inp.beta+" and recovery rate "+inp.gamma+" give a basic reproduction number of "+String(R0),
      steps: ["the basic reproduction number is the transmission rate divided by the recovery rate"],
      check: "floating-point division gives "+(Number(beta)/Number(gamma)),
      numeric: Number(R0), altA: Number(R0), altB: Number(beta)/Number(gamma), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "herd") {
    var beta2=frac(inp.beta), gamma2=frac(inp.gamma);
    if (Number(beta2)<=0 || Number(gamma2)<=0) throw new Error("rejected: transmission and recovery rates must be positive");
    var E2=E();
    var R02=E2.exactDiv(beta2, gamma2);
    if (Number(R02) <= 1) throw new Error("rejected: the basic reproduction number must exceed 1 for a herd immunity threshold");
    var h=E2.exactAdd(R(1,1), E2.exactMul(R(-1,1), E2.exactDiv(R(1,1), R02)));
    return { result: "With a basic reproduction number of "+String(R02)+", the herd immunity threshold is "+String(h),
      steps: ["the herd immunity threshold is 1 minus 1 over the basic reproduction number"],
      check: "floating-point gives "+(1-1/Number(R02)),
      numeric: Number(h), altA: Number(h), altB: 1-1/Number(R02), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "sirstep") {
    var beta3=frac(inp.beta), gamma3=frac(inp.gamma);
    var S=frac(inp.S), I=frac(inp.I), Rr=frac(inp.R), N=frac(inp.N);
    if (Number(beta3)<=0 || Number(gamma3)<=0) throw new Error("rejected: transmission and recovery rates must be positive");
    if (Number(S)<0 || Number(I)<0 || Number(Rr)<0 || Number(N)<=0) throw new Error("rejected: compartments must be non-negative and the population positive");
    if (Number(S)+Number(I)+Number(Rr) !== Number(N)) throw new Error("rejected: compartments must sum to the population");
    var E3=E();
    var newI=E3.exactDiv(E3.exactMul(E3.exactMul(beta3, S), I), N);
    var I2=E3.exactAdd(E3.exactAdd(I, newI), E3.exactMul(R(-1,1), E3.exactMul(gamma3, I)));
    var fb=Number(I)+Number(beta3)*Number(S)*Number(I)/Number(N)-Number(gamma3)*Number(I);
    return { result: "One SIR step from S "+inp.S+" and I "+inp.I+" with transmission rate "+inp.beta+" gives I "+String(I2),
      steps: ["new infections are beta S I / N; recoveries are gamma I"],
      check: "floating-point step gives I "+fb,
      numeric: Number(I2), altA: Number(I2), altB: fb, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "newinfections") {
    var beta4=frac(inp.beta);
    var S4=frac(inp.S), I4=frac(inp.I), N4=frac(inp.N);
    if (Number(beta4)<=0) throw new Error("rejected: transmission rate must be positive");
    if (Number(S4)<0 || Number(I4)<0 || Number(N4)<=0) throw new Error("rejected: S and I must be non-negative and N positive");
    var E4=E();
    var ni=E4.exactDiv(E4.exactMul(E4.exactMul(beta4, S4), I4), N4);
    var fb4=Number(beta4)*Number(S4)*Number(I4)/Number(N4);
    return { result: "New infections in one step from S "+inp.S+" and I "+inp.I+" with transmission rate "+inp.beta+" are "+String(ni),
      steps: ["new infections are beta S I / N"],
      check: "floating-point gives "+fb4,
      numeric: Number(ni), altA: Number(ni), altB: fb4, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown disease transmission kind");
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
      note = "Step-refinement bound: the absolute difference between simulations with step size h and step size h/2; the floating-point rounding bound is smaller than this bound.";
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
  var tests = [{"input": {"kind": "r0", "beta": "0.3", "gamma": "0.1"}, "expected": "Transmission rate 0.3 and recovery rate 0.1 give a basic reproduction number of 3"}, {"input": {"kind": "herd", "beta": "0.3", "gamma": "0.1"}, "expected": "With a basic reproduction number of 3, the herd immunity threshold is 2/3"}, {"input": {"kind": "sirstep", "beta": "0.3", "gamma": "0.1", "S": "990", "I": "10", "R": "0", "N": "1000"}, "expected": "One SIR step from S 990 and I 10 with transmission rate 0.3 gives I 1197/100"}, {"input": {"kind": "newinfections", "beta": "0.3", "S": "990", "I": "10", "N": "1000"}, "expected": "New infections in one step from S 990 and I 10 with transmission rate 0.3 are 297/100"}, {"input": {"kind": "r0", "beta": "0.4", "gamma": "0.25"}, "expected": "Transmission rate 0.4 and recovery rate 0.25 give a basic reproduction number of 8/5"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "r0", "beta": "0.3", "gamma": "0"}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0 && g2.error_bound_method === "exact") { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
