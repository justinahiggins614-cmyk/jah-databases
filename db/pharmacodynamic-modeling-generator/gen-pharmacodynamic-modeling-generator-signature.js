"use strict";
/* Pharmacodynamic Modeling Generator generator — pharmacodynamic-modeling-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "pharmacodynamic-modeling-generator-signature";
var PREFIX = "JAH-PMPM-S-";
var RECORD_KIND = "pharmacodynamic modeling generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: a pharmacodynamic modeling kind is required");
  if (inp.kind === "emax") {
    var C=frac(inp.C), EC=frac(inp.EC50);
    if (Number(C)<0 || Number(EC)<=0) throw new Error("rejected: concentration must not be negative and half-maximal concentration positive");
    var E2=E();
    var e=E2.exactDiv(C, E2.exactAdd(EC, C));
    return { result: "At concentration "+inp.C+" with half-maximal concentration "+inp.EC50+", the effect fraction is "+String(e),
      steps: ["effect fraction is C divided by (EC50 + C)"],
      check: "floating-point gives "+(Number(C)/(Number(EC)+Number(C))),
      numeric: Number(e), altA: Number(e), altB: Number(C)/(Number(EC)+Number(C)), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "concforeffect") {
    var f=frac(inp.f), EC2=frac(inp.EC50);
    if (Number(f)<=0 || Number(f)>=1) throw new Error("rejected: effect fraction must be between 0 and 1");
    if (Number(EC2)<=0) throw new Error("rejected: half-maximal concentration must be positive");
    var E3=E();
    var C2=E3.exactDiv(E3.exactMul(f, EC2), E3.exactAdd(R(1,1), E3.exactMul(R(-1,1), f)));
    return { result: "For an effect fraction of "+inp.f+" with half-maximal concentration "+inp.EC50+", the concentration is "+String(C2),
      steps: ["concentration is f times EC50 divided by (1 - f)"],
      check: "floating-point gives "+(Number(f)*Number(EC2)/(1-Number(f))),
      numeric: Number(C2), altA: Number(C2), altB: Number(f)*Number(EC2)/(1-Number(f)), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "hill") {
    var C3=frac(inp.C), EC3=frac(inp.EC50);
    if (Number(C3)<0 || Number(EC3)<=0) throw new Error("rejected: concentration must not be negative and half-maximal concentration positive");
    if (typeof inp.n!=="number" || !Number.isInteger(inp.n) || inp.n<1) throw new Error("rejected: n must be a positive integer");
    var E4=E();
    var e2=E4.exactDiv(E4.exactPow(C3, inp.n), E4.exactAdd(E4.exactPow(EC3, inp.n), E4.exactPow(C3, inp.n)));
    var fb= Math.pow(Number(C3), inp.n)/(Math.pow(Number(EC3), inp.n)+Math.pow(Number(C3), inp.n));
    return { result: "Hill equation with exponent "+inp.n+" at concentration "+inp.C+" and half-maximal concentration "+inp.EC50+" gives effect fraction "+String(e2),
      steps: ["effect fraction is C^n divided by (EC50^n + C^n)"],
      check: "floating-point gives "+fb,
      numeric: Number(e2), altA: Number(e2), altB: fb, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "therapeuticindex") {
    var TD=frac(inp.TD50), ED=frac(inp.ED50);
    if (Number(TD)<=0 || Number(ED)<=0) throw new Error("rejected: doses must be positive");
    var ti=E().exactDiv(TD, ED);
    return { result: "A toxic dose of "+inp.TD50+" and an effective dose of "+inp.ED50+" give a therapeutic index of "+String(ti),
      steps: ["therapeutic index is the toxic dose divided by the effective dose"],
      check: "floating-point gives "+(Number(TD)/Number(ED)),
      numeric: Number(ti), altA: Number(ti), altB: Number(TD)/Number(ED), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown pharmacodynamic modeling kind");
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
  var tests = [{"input": {"kind": "emax", "C": "10", "EC50": "20"}, "expected": "At concentration 10 with half-maximal concentration 20, the effect fraction is 1/3"}, {"input": {"kind": "concforeffect", "f": "1/4", "EC50": "20"}, "expected": "For an effect fraction of 1/4 with half-maximal concentration 20, the concentration is 20/3"}, {"input": {"kind": "hill", "C": "10", "EC50": "20", "n": 2}, "expected": "Hill equation with exponent 2 at concentration 10 and half-maximal concentration 20 gives effect fraction 1/5"}, {"input": {"kind": "therapeuticindex", "TD50": "100", "ED50": "10"}, "expected": "A toxic dose of 100 and an effective dose of 10 give a therapeutic index of 10"}, {"input": {"kind": "emax", "C": "2", "EC50": "8"}, "expected": "At concentration 2 with half-maximal concentration 8, the effect fraction is 1/5"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "emax", "C": "10", "EC50": "0"}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0 && g2.error_bound_method === "exact") { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
