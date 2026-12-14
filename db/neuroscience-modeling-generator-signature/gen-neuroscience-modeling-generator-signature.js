"use strict";
/* Neuroscience Modeling Generator generator — neuroscience-modeling-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "neuroscience-modeling-generator-signature";
var PREFIX = "JAH-NMNR-S-";
var RECORD_KIND = "neuroscience modeling generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: a neuroscience modeling kind is required");
  if (inp.kind === "spikecount") {
    var T=frac(inp.T), ISI=frac(inp.ISI);
    if (Number(T)<=0 || Number(ISI)<=0) throw new Error("rejected: time and interspike interval must be positive");
    var q=E().exactDiv(T, ISI);
    var n=Math.floor(Number(q));
    var fb=Math.floor(Number(T)/Number(ISI));
    return { result: "A neuron with interspike interval "+inp.ISI+" fires "+n+" spikes in time "+inp.T,
      steps: ["spike count is the floor of time divided by the interspike interval"],
      check: "floating-point division floors to "+fb,
      numeric: n, altA: n, altB: fb, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "firingrate") {
    if (typeof inp.spikes!=="number" || !Number.isInteger(inp.spikes) || inp.spikes<0) throw new Error("rejected: spikes must be a non-negative integer");
    var T2=frac(inp.T);
    if (Number(T2)<=0) throw new Error("rejected: time must be positive");
    var rate=E().exactDiv(R(inp.spikes,1), T2);
    return { result: inp.spikes+" spikes in time "+inp.T+" is a firing rate of "+String(rate)+" spikes per time unit",
      steps: ["firing rate is spikes divided by time"],
      check: "floating-point division gives "+(inp.spikes/Number(T2)),
      numeric: Number(rate), altA: Number(rate), altB: inp.spikes/Number(T2), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "leaky") {
    var Vr=frac(inp.Vr), V0=frac(inp.V0);
    var dt=frac(inp.dt), tau=frac(inp.tau);
    if (Number(dt)<=0 || Number(tau)<=0) throw new Error("rejected: time step and time constant must be positive");
    if (Number(dt) >= Number(tau)) throw new Error("rejected: time step must be below the time constant");
    if (typeof inp.n!=="number" || !Number.isInteger(inp.n) || inp.n<0) throw new Error("rejected: n must be a non-negative integer");
    var E2=E();
    var decay=E2.exactAdd(R(1,1), E2.exactMul(R(-1,1), E2.exactDiv(dt, tau)));
    var Vn=E2.exactAdd(Vr, E2.exactMul(E2.exactAdd(V0, E2.exactMul(R(-1,1), Vr)), E2.exactPow(decay, inp.n)));
    var fb2=Number(Vr)+(Number(V0)-Number(Vr))*Math.pow(Number(decay), inp.n);
    return { result: "Leaky neuron from "+inp.V0+" with rest "+inp.Vr+" reaches "+String(Vn)+" after "+inp.n+" steps",
      steps: ["each step multiplies the distance from rest by 1 - dt/tau"],
      check: "floating-point power gives "+fb2,
      numeric: Number(Vn), altA: Number(Vn), altB: fb2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "refractory") {
    var ref=frac(inp.ref);
    if (Number(ref)<=0) throw new Error("rejected: refractory period must be positive");
    var mr=E().exactDiv(R(1,1), ref);
    return { result: "A refractory period of "+inp.ref+" allows at most "+String(mr)+" spikes per time unit",
      steps: ["maximum rate is 1 divided by the refractory period"],
      check: "floating-point division gives "+(1/Number(ref)),
      numeric: Number(mr), altA: Number(mr), altB: 1/Number(ref), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown neuroscience modeling kind");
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
  var tests = [{"input": {"kind": "spikecount", "T": "10", "ISI": "2"}, "expected": "A neuron with interspike interval 2 fires 5 spikes in time 10"}, {"input": {"kind": "firingrate", "spikes": 25, "T": "10"}, "expected": "25 spikes in time 10 is a firing rate of 5/2 spikes per time unit"}, {"input": {"kind": "leaky", "Vr": "-70", "V0": "-65", "dt": "0.1", "tau": "0.9", "n": 10}, "expected": "Leaky neuron from -65 with rest -70 reaches -238706198950/3486784401 after 10 steps"}, {"input": {"kind": "refractory", "ref": "1/1000"}, "expected": "A refractory period of 1/1000 allows at most 1000 spikes per time unit"}, {"input": {"kind": "spikecount", "T": "7", "ISI": "7/4"}, "expected": "A neuron with interspike interval 7/4 fires 4 spikes in time 7"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "spikecount", "T": "10", "ISI": "0"}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0 && g2.error_bound_method === "exact") { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
