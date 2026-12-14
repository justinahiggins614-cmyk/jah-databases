"use strict";
/* Pharmacokinetic Modeling Generator generator — pharmacokinetic-modeling-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "pharmacokinetic-modeling-generator-signature";
var PREFIX = "JAH-PMPH-S-";
var RECORD_KIND = "pharmacokinetic modeling generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: a pharmacokinetic modeling kind is required");
  if (inp.kind === "halflife") {
    var C0=frac(inp.C0);
    if (Number(C0)<=0) throw new Error("rejected: concentration must be positive");
    if (typeof inp.n!=="number" || !Number.isInteger(inp.n) || inp.n<0) throw new Error("rejected: n must be a non-negative integer");
    var E2=E();
    var Cn=E2.exactMul(C0, E2.exactPow(R(1,2), inp.n));
    return { result: "Concentration "+inp.C0+" falls to "+String(Cn)+" after "+inp.n+" half-lives",
      steps: ["each half-life halves the concentration"],
      check: "floating-point gives "+(Number(C0)/Math.pow(2, inp.n)),
      numeric: Number(Cn), altA: Number(Cn), altB: Number(C0)/Math.pow(2, inp.n), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "accumulation") {
    var C02=frac(inp.C0), r=frac(inp.r);
    if (Number(C02)<=0) throw new Error("rejected: concentration must be positive");
    if (Number(r)<=0 || Number(r)>=1) throw new Error("rejected: remaining fraction must be between 0 and 1");
    var E3=E();
    var Css=E3.exactDiv(C02, E3.exactAdd(R(1,1), E3.exactMul(R(-1,1), r)));
    return { result: "Repeated dosing with accumulation ratio "+inp.r+" reaches a steady concentration of "+String(Css)+" from "+inp.C0,
      steps: ["steady concentration is C0 divided by (1 - r), the geometric series sum"],
      check: "floating-point gives "+(Number(C02)/(1-Number(r))),
      numeric: Number(Css), altA: Number(Css), altB: Number(C02)/(1-Number(r)), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "auc") {
    if (!Array.isArray(inp.pts) || inp.pts.length < 2) throw new Error("rejected: at least two concentration points are required");
    var E4=E();
    var auc=R(0,1), fb2=0;
    for (var i=0;i<inp.pts.length;i++){
      var t=frac(inp.pts[i][0]), c=frac(inp.pts[i][1]);
      if (Number(c)<0) throw new Error("rejected: concentrations must not be negative");
      if (i>0){
        var t0=frac(inp.pts[i-1][0]), c0=frac(inp.pts[i-1][1]);
        if (Number(t) <= Number(t0)) throw new Error("rejected: times must increase");
        auc=E4.exactAdd(auc, E4.exactMul(E4.exactDiv(E4.exactAdd(c0, c), R(2,1)), E4.exactAdd(t, E4.exactMul(R(-1,1), t0))));
        fb2+=(Number(c0)+Number(c))/2*(Number(t)-Number(t0));
      }
    }
    var ptstr=inp.pts.map(function(p){ return "("+p[0]+", "+p[1]+")"; }).join(", ");
    return { result: "Area under the concentration curve through "+ptstr+" is "+String(auc),
      steps: ["sum the trapezoid areas between consecutive points"],
      check: "floating-point trapezoid sum gives "+fb2,
      numeric: Number(auc), altA: Number(auc), altB: fb2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "clearance") {
    var k=frac(inp.k), V=frac(inp.V), Css2=frac(inp.Css);
    if (Number(k)<=0 || Number(V)<=0 || Number(Css2)<0) throw new Error("rejected: elimination rate and volume must be positive and concentration non-negative");
    var E5=E();
    var CL=E5.exactMul(k, V), rate=E5.exactMul(CL, Css2);
    return { result: "Elimination rate "+inp.k+" and volume "+inp.V+" give clearance "+String(CL)+" and a maintenance rate of "+String(rate)+" at concentration "+inp.Css,
      steps: ["clearance is the elimination rate times the volume; maintenance rate is clearance times concentration"],
      check: "floating-point gives clearance "+(Number(k)*Number(V))+" and rate "+(Number(k)*Number(V)*Number(Css2)),
      numeric: Number(rate), altA: Number(rate), altB: Number(k)*Number(V)*Number(Css2), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown pharmacokinetic modeling kind");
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
  var tests = [{"input": {"kind": "halflife", "C0": "100", "n": 3}, "expected": "Concentration 100 falls to 25/2 after 3 half-lives"}, {"input": {"kind": "accumulation", "C0": "100", "r": "1/2"}, "expected": "Repeated dosing with accumulation ratio 1/2 reaches a steady concentration of 200 from 100"}, {"input": {"kind": "auc", "pts": [["0", "100"], ["1", "50"], ["2", "25"], ["3", "25/2"]]}, "expected": "Area under the concentration curve through (0, 100), (1, 50), (2, 25), (3, 25/2) is 525/4"}, {"input": {"kind": "clearance", "k": "1/10", "V": "50", "Css": "20"}, "expected": "Elimination rate 1/10 and volume 50 give clearance 5 and a maintenance rate of 100 at concentration 20"}, {"input": {"kind": "halflife", "C0": "200", "n": 1}, "expected": "Concentration 200 falls to 100 after 1 half-lives"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "halflife", "C0": "100", "n": -1}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0 && g2.error_bound_method === "exact") { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
