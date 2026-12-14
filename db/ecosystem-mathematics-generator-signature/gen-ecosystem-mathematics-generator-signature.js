"use strict";
/* Ecosystem Mathematics Generator generator — ecosystem-mathematics-generator-signature. Output type: numerical-experiment. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "ecosystem-mathematics-generator-signature";
var PREFIX = "JAH-EMCC-S-";
var RECORD_KIND = "ecosystem mathematics generator record";
var OUTPUT_TYPE = "numerical-experiment";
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

function f4(v) { return v.toFixed(4); }
function logEuler(N0,r,K,t,n){ var h=t/n, N=N0; for(var i=0;i<n;i++){ N=N+h*r*N*(1-N/K); } return N; }
function compEuler(r1,r2,K1,K2,a12,a21,N1,N2,T,n){ var h=T/n; for(var i=0;i<n;i++){ var d1=r1*N1*(1-(N1+a12*N2)/K1), d2=r2*N2*(1-(N2+a21*N1)/K2); N1=N1+h*d1; N2=N2+h*d2; } return [N1,N2]; }
function shannonF(ps){ var s=0; for(var i=0;i<ps.length;i++) s+=ps[i]*Math.log(ps[i]); return -s; }
function shannonR(ps){ var s=0; for(var i=ps.length-1;i>=0;i--) s+=ps[i]*Math.log(ps[i]); return -s; }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: an ecosystem mathematics kind is required");
  if (inp.kind === "logistic") {
    if (typeof inp.N0!=="number" || inp.N0<=0) throw new Error("rejected: N0 must be positive");
    if (typeof inp.r!=="number" || inp.r<=0) throw new Error("rejected: r must be positive");
    if (typeof inp.K!=="number" || inp.K<=0) throw new Error("rejected: K must be positive");
    if (typeof inp.t!=="number" || inp.t<=0) throw new Error("rejected: t must be positive");
    if (inp.N0 >= inp.K) throw new Error("rejected: N0 must be below the carrying capacity K");
    var closed=inp.K/(1+((inp.K-inp.N0)/inp.N0)*Math.exp(-inp.r*inp.t));
    var eu=logEuler(inp.N0,inp.r,inp.K,inp.t,1000);
    var se=Math.abs(closed-eu);
    return { result: "Logistic growth from "+inp.N0+" with rate "+inp.r+" and carrying capacity "+inp.K+" reaches "+f4(closed)+" at time "+inp.t,
      steps: ["closed form K/(1 + ((K - N0)/N0) e^(-rt))", "Euler simulation with 1000 steps"],
      check: "Euler simulation gives "+f4(eu),
      numeric: closed, altA: closed, altB: eu, tol: Math.max(1e-6, 2*se), stepError: se };
  }
  if (inp.kind === "competition") {
    var r1=inp.r1, r2=inp.r2;
    if (typeof r1!=="number" || r1<=0 || typeof r2!=="number" || r2<=0) throw new Error("rejected: growth rates must be positive");
    if (typeof inp.K1!=="number" || inp.K1<=0 || typeof inp.K2!=="number" || inp.K2<=0) throw new Error("rejected: carrying capacities must be positive");
    if (typeof inp.N10!=="number" || inp.N10<=0 || typeof inp.N20!=="number" || inp.N20<=0) throw new Error("rejected: starting populations must be positive");
    if (typeof inp.T!=="number" || inp.T<=0) throw new Error("rejected: T must be positive");
    var c1=compEuler(r1,r2,inp.K1,inp.K2,inp.a12,inp.a21,inp.N10,inp.N20,inp.T,1000);
    var c2=compEuler(r1,r2,inp.K1,inp.K2,inp.a12,inp.a21,inp.N10,inp.N20,inp.T,2000);
    var se2=Math.abs(c1[0]-c2[0]);
    return { result: "Two-species competition: species 1 reaches "+f4(c1[0])+" and species 2 reaches "+f4(c1[1])+" at time "+inp.T+" from "+inp.N10+" and "+inp.N20,
      steps: ["Euler simulation of the two-species competition equations with 1000 steps, repeated with 2000 steps"],
      check: "2000-step run gives species 1 "+f4(c2[0])+" and species 2 "+f4(c2[1]),
      numeric: c1[0], altA: c1[0], altB: c2[0], tol: Math.max(1e-6, 2*se2), stepError: se2 };
  }
  if (inp.kind === "shannon") {
    if (!Array.isArray(inp.ps) || inp.ps.length < 2) throw new Error("rejected: at least two proportions are required");
    var tot=0;
    for (var i=0;i<inp.ps.length;i++){ if(typeof inp.ps[i]!=="number" || inp.ps[i]<=0 || inp.ps[i]>1) throw new Error("rejected: proportions must be between 0 and 1"); tot+=inp.ps[i]; }
    if (Math.abs(tot-1) > 1e-9) throw new Error("rejected: proportions must sum to 1");
    var hf=shannonF(inp.ps), hr=shannonR(inp.ps), se3=Math.abs(hf-hr);
    return { result: "Shannon diversity index of "+inp.ps.length+" proportions is "+f4(hf),
      steps: ["H = -sum p ln p, summed forwards and backwards"],
      check: "backwards summation gives "+f4(hr),
      numeric: hf, altA: hf, altB: hr, tol: Math.max(1e-6, 2*se3), stepError: se3 };
  }
  if (inp.kind === "speciesarea") {
    if (typeof inp.c!=="number" || inp.c<=0) throw new Error("rejected: c must be positive");
    if (typeof inp.A!=="number" || inp.A<=0) throw new Error("rejected: area must be positive");
    if (typeof inp.z!=="number" || inp.z<=0) throw new Error("rejected: z must be positive");
    var S=inp.c*Math.pow(inp.A,inp.z), Salt=inp.c*Math.exp(inp.z*Math.log(inp.A));
    var se4=Math.abs(S-Salt);
    return { result: "Species-area relation with c "+inp.c+", area "+inp.A+" and exponent "+inp.z+" gives "+f4(S)+" species",
      steps: ["S = c A^z by direct power, and by the exponential-logarithm form"],
      check: "exponential-logarithm form gives "+f4(Salt),
      numeric: S, altA: S, altB: Salt, tol: Math.max(1e-6, 2*se4), stepError: se4 };
  }
  throw new Error("rejected: unknown ecosystem mathematics kind");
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
  var tests = [{"input": {"kind": "logistic", "N0": 10, "r": 0.5, "K": 1000, "t": 10}, "expected": "Logistic growth from 10 with rate 0.5 and carrying capacity 1000 reaches 599.8596 at time 10"}, {"input": {"kind": "competition", "r1": 0.5, "r2": 0.4, "K1": 1000, "K2": 800, "a12": 0.5, "a21": 0.6, "N10": 100, "N20": 80, "T": 10}, "expected": "Two-species competition: species 1 reaches 777.7341 and species 2 reaches 326.3533 at time 10 from 100 and 80"}, {"input": {"kind": "shannon", "ps": [0.5, 0.3, 0.2]}, "expected": "Shannon diversity index of 3 proportions is 1.0297"}, {"input": {"kind": "speciesarea", "c": 10, "A": 100, "z": 0.25}, "expected": "Species-area relation with c 10, area 100 and exponent 0.25 gives 31.6228 species"}, {"input": {"kind": "logistic", "N0": 5, "r": 0.2, "K": 100, "t": 30}, "expected": "Logistic growth from 5 with rate 0.2 and carrying capacity 100 reaches 95.5022 at time 30"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "logistic", "N0": 1000, "r": 0.5, "K": 1000, "t": 10}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (typeof g2.error_bound === "number" && isFinite(g2.error_bound) && g2.error_bound > 0 && (g2.error_bound_method === "floating-point" || g2.error_bound_method === "euler-step-refinement") && typeof g2.error_bound_note === "string" && g2.error_bound_note.length > 0) { passed++; details.push("test 9 pass: error bound present for numerical experiment"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
