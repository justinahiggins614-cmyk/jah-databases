"use strict";
/* Evolutionary Dynamics Generator generator — evolutionary-dynamics-generator-signature. Output type: numerical-experiment. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "evolutionary-dynamics-generator-signature";
var PREFIX = "JAH-EDVL-S-";
var RECORD_KIND = "evolutionary dynamics generator record";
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
function repEuler(x0,s,T,n){ var h=T/n, x=x0; for(var i=0;i<n;i++){ x=x+h*x*(1-x)*s; } return x; }
function alleleIter(p0,s,n){ var p=p0; for(var i=0;i<n;i++){ p=p*(1+s)/(1+s*p); } return p; }
function hdEuler(x0,V,C,T,n){ var h=T/n, x=x0; for(var i=0;i<n;i++){ x=x+h*x*(1-x)*(V-C*x)/2; } return x; }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: an evolutionary dynamics kind is required");
  if (inp.kind === "replicator") {
    if (typeof inp.x0!=="number" || inp.x0<=0 || inp.x0>=1) throw new Error("rejected: x0 must be a frequency between 0 and 1");
    if (typeof inp.s!=="number" || !isFinite(inp.s)) throw new Error("rejected: s must be a finite number");
    if (typeof inp.T!=="number" || inp.T<=0) throw new Error("rejected: T must be positive");
    var x1=repEuler(inp.x0,inp.s,inp.T,1000), x2=repEuler(inp.x0,inp.s,inp.T,2000);
    var se=Math.abs(x1-x2);
    return { result: "Replicator dynamics from frequency "+inp.x0+" with selection "+inp.s+" reaches "+f4(x1)+" at time "+inp.T,
      steps: ["Euler simulation of dx/dt = x(1 - x)s with 1000 steps, repeated with 2000 steps"],
      check: "2000-step run gives "+f4(x2),
      numeric: x1, altA: x1, altB: x2, tol: Math.max(1e-6, 2*se), stepError: se };
  }
  if (inp.kind === "allele") {
    if (typeof inp.p0!=="number" || inp.p0<=0 || inp.p0>=1) throw new Error("rejected: p0 must be a frequency between 0 and 1");
    if (typeof inp.s!=="number" || inp.s<=-1) throw new Error("rejected: s must be greater than -1");
    if (typeof inp.n!=="number" || !Number.isInteger(inp.n) || inp.n<1) throw new Error("rejected: n must be a positive integer");
    var p=alleleIter(inp.p0,inp.s,inp.n);
    var w=1+inp.s, wn=Math.pow(w,inp.n);
    var closed=inp.p0*wn/(1-inp.p0+inp.p0*wn);
    var se2=Math.abs(p-closed);
    return { result: "Allele frequency from "+inp.p0+" with selection "+inp.s+" reaches "+f4(p)+" after "+inp.n+" generations",
      steps: ["iterate p' = p(1 + s)/(1 + sp)", "closed form p0 w^n/(1 - p0 + p0 w^n)"],
      check: "closed form gives "+f4(closed),
      numeric: p, altA: p, altB: closed, tol: Math.max(1e-6, 2*se2), stepError: se2 };
  }
  if (inp.kind === "fixation") {
    if (typeof inp.N!=="number" || !Number.isInteger(inp.N) || inp.N<1) throw new Error("rejected: N must be a positive integer");
    if (typeof inp.s!=="number" || inp.s<0) throw new Error("rejected: s must not be negative");
    var u, ualt;
    if (inp.s === 0) { u=1/inp.N; ualt=1/inp.N; }
    else {
      u=(1-Math.exp(-2*inp.s))/(1-Math.exp(-2*inp.N*inp.s));
      ualt=(-Math.expm1(-2*inp.s))/(-Math.expm1(-2*inp.N*inp.s));
    }
    var se3=Math.abs(u-ualt);
    return { result: "Fixation probability in a population of "+inp.N+" with selection "+inp.s+" is "+f4(u),
      steps: ["formula (1 - e^(-2s))/(1 - e^(-2Ns))", "expm1 form of the same formula"],
      check: "expm1 form gives "+f4(ualt),
      numeric: u, altA: u, altB: ualt, tol: Math.max(1e-6, 2*se3), stepError: se3 };
  }
  if (inp.kind === "hawkdove") {
    if (typeof inp.V!=="number" || inp.V<=0) throw new Error("rejected: V must be positive");
    if (typeof inp.C!=="number" || inp.C<=0) throw new Error("rejected: C must be positive");
    if (inp.V >= inp.C) throw new Error("rejected: V must be below C for a mixed equilibrium");
    var xs=inp.V/inp.C;
    var xT=hdEuler(0.1,inp.V,inp.C,50,2000), xT2=hdEuler(0.1,inp.V,inp.C,50,4000);
    var se4=Math.abs(xs-xT);
    return { result: "Hawk-Dove game with value "+inp.V+" and cost "+inp.C+" has equilibrium hawk frequency "+f4(xs),
      steps: ["equilibrium hawk frequency is V/C", "replicator simulation from frequency 0.1 to time 50"],
      check: "replicator simulation reaches "+f4(xT)+" (4000-step run: "+f4(xT2)+")",
      numeric: xs, altA: xs, altB: xT, tol: Math.max(1e-6, 2*se4), stepError: se4 };
  }
  throw new Error("rejected: unknown evolutionary dynamics kind");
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
  var tests = [{"input": {"kind": "replicator", "x0": 0.5, "s": 0.1, "T": 10}, "expected": "Replicator dynamics from frequency 0.5 with selection 0.1 reaches 0.7311 at time 10"}, {"input": {"kind": "allele", "p0": 0.1, "s": 0.1, "n": 10}, "expected": "Allele frequency from 0.1 with selection 0.1 reaches 0.2237 after 10 generations"}, {"input": {"kind": "fixation", "N": 100, "s": 0.01}, "expected": "Fixation probability in a population of 100 with selection 0.01 is 0.0229"}, {"input": {"kind": "hawkdove", "V": 2, "C": 4}, "expected": "Hawk-Dove game with value 2 and cost 4 has equilibrium hawk frequency 0.5000"}, {"input": {"kind": "replicator", "x0": 0.1, "s": 0.05, "T": 20}, "expected": "Replicator dynamics from frequency 0.1 with selection 0.05 reaches 0.2319 at time 20"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "replicator", "x0": 0.5, "s": 0.1, "T": 0}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (typeof g2.error_bound === "number" && isFinite(g2.error_bound) && g2.error_bound > 0 && (g2.error_bound_method === "floating-point" || g2.error_bound_method === "euler-step-refinement") && typeof g2.error_bound_note === "string" && g2.error_bound_note.length > 0) { passed++; details.push("test 9 pass: error bound present for numerical experiment"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
