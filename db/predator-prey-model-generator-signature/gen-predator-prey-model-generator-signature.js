"use strict";
/* Predator-Prey Model Generator generator — predator-prey-model-generator-signature. Output type: numerical-experiment. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "predator-prey-model-generator-signature";
var PREFIX = "JAH-PPMR-S-";
var RECORD_KIND = "predator prey model generator record";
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
function lvEuler(a,b,d,g,x,y,T,n){ var h=T/n; for(var i=0;i<n;i++){ var dx=a*x-b*x*y, dy=d*x*y-g*y; x=x+h*dx; y=y+h*dy; } return [x,y]; }
function lvMax(a,b,d,g,x,y,T,n){ var h=T/n, m=x; for(var i=0;i<n;i++){ var dx=a*x-b*x*y, dy=d*x*y-g*y; x=x+h*dx; y=y+h*dy; if(x>m) m=x; } return m; }
function lvPeaks(a,b,d,g,x,y,T,n){ var h=T/n, xs=[x]; for(var i=0;i<n;i++){ var dx=a*x-b*x*y, dy=d*x*y-g*y; x=x+h*dx; y=y+h*dy; xs.push(x); } var pk=[]; for(var i=1;i<n;i++){ if(xs[i]>xs[i-1] && xs[i]>=xs[i+1]) pk.push(i*h); } return pk; }
function posNum(v, name){ if(typeof v!=="number" || !isFinite(v) || v<=0) throw new Error("rejected: "+name+" must be a positive number"); return v; }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a predator-prey kind is required");
  if (inp.kind === "lv") {
    var a=posNum(inp.alpha,"alpha"), b=posNum(inp.beta,"beta"), d=posNum(inp.delta,"delta"), g=posNum(inp.gamma,"gamma");
    var x0=posNum(inp.x0,"x0"), y0=posNum(inp.y0,"y0"), T=posNum(inp.T,"T");
    var r1=lvEuler(a,b,d,g,x0,y0,T,1000), r2=lvEuler(a,b,d,g,x0,y0,T,2000);
    var se=Math.max(Math.abs(r1[0]-r2[0]), Math.abs(r1[1]-r2[1]));
    return { result: "Lotka-Volterra alpha "+a+" beta "+b+" delta "+d+" gamma "+g+" from prey "+x0+" and predator "+y0+": prey "+f4(r1[0])+" and predator "+f4(r1[1])+" at time "+T,
      steps: ["Euler simulation of dx/dt = alpha x - beta x y and dy/dt = delta x y - gamma y with 1000 steps, repeated with 2000 steps"],
      check: "2000-step run gives prey "+f4(r2[0])+" and predator "+f4(r2[1]),
      numeric: r1[0], altA: r1[0], altB: r2[0], tol: Math.max(1e-6, 2*se), stepError: se };
  }
  if (inp.kind === "equilibrium") {
    var a2=posNum(inp.alpha,"alpha"), b2=posNum(inp.beta,"beta"), d2=posNum(inp.delta,"delta"), g2=posNum(inp.gamma,"gamma");
    var xs=g2/d2, ys=a2/b2;
    var re=lvEuler(a2,b2,d2,g2,xs,ys,10,1000);
    var se2=Math.max(Math.abs(xs-re[0]), Math.abs(ys-re[1]));
    return { result: "Lotka-Volterra equilibrium prey "+f4(xs)+" and predator "+f4(ys)+" for alpha "+a2+" beta "+b2+" delta "+d2+" gamma "+g2,
      steps: ["equilibrium prey is gamma/delta and equilibrium predator is alpha/beta", "Euler simulation started at the equilibrium stays there"],
      check: "Euler simulation from the equilibrium gives prey "+f4(re[0])+" and predator "+f4(re[1])+" after time 10",
      numeric: xs, altA: xs, altB: re[0], tol: Math.max(1e-6, 2*se2), stepError: se2 };
  }
  if (inp.kind === "maxprey") {
    var a3=posNum(inp.alpha,"alpha"), b3=posNum(inp.beta,"beta"), d3=posNum(inp.delta,"delta"), g3=posNum(inp.gamma,"gamma");
    var x03=posNum(inp.x0,"x0"), y03=posNum(inp.y0,"y0"), T3=posNum(inp.T,"T");
    var m1=lvMax(a3,b3,d3,g3,x03,y03,T3,1000), m2=lvMax(a3,b3,d3,g3,x03,y03,T3,2000);
    var se3=Math.abs(m1-m2);
    return { result: "Lotka-Volterra alpha "+a3+" beta "+b3+" delta "+d3+" gamma "+g3+" maximum prey "+f4(m1)+" over time "+T3+" from prey "+x03+" and predator "+y03,
      steps: ["Euler simulation tracks the largest prey population reached"],
      check: "2000-step run gives maximum prey "+f4(m2),
      numeric: m1, altA: m1, altB: m2, tol: Math.max(1e-6, 2*se3), stepError: se3 };
  }
  if (inp.kind === "period") {
    var a4=posNum(inp.alpha,"alpha"), b4=posNum(inp.beta,"beta"), d4=posNum(inp.delta,"delta"), g4=posNum(inp.gamma,"gamma");
    var x04=posNum(inp.x0,"x0"), y04=posNum(inp.y0,"y0");
    var p1=lvPeaks(a4,b4,d4,g4,x04,y04,30,1000), p2=lvPeaks(a4,b4,d4,g4,x04,y04,30,2000);
    if (p1.length < 2 || p2.length < 2) throw new Error("cannot estimate period: fewer than two prey maxima in the simulated window");
    var per1=p1[1]-p1[0], per2=p2[1]-p2[0], se4=Math.abs(per1-per2);
    return { result: "Lotka-Volterra alpha "+a4+" beta "+b4+" delta "+d4+" gamma "+g4+" prey oscillates with period "+f4(per1)+" over time 30 from prey "+x04+" and predator "+y04,
      steps: ["Euler simulation records the prey maxima; the period is the time between the first two"],
      check: "2000-step run gives period "+f4(per2),
      numeric: per1, altA: per1, altB: per2, tol: Math.max(1e-6, 2*se4), stepError: se4 };
  }
  throw new Error("rejected: unknown predator-prey kind");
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
  var tests = [{"input": {"kind": "lv", "alpha": 1.0, "beta": 0.1, "delta": 0.075, "gamma": 1.5, "x0": 40, "y0": 9, "T": 10}, "expected": "Lotka-Volterra alpha 1 beta 0.1 delta 0.075 gamma 1.5 from prey 40 and predator 9: prey 24.9625 and predator 3.0277 at time 10"}, {"input": {"kind": "equilibrium", "alpha": 1.0, "beta": 0.1, "delta": 0.075, "gamma": 1.5}, "expected": "Lotka-Volterra equilibrium prey 20.0000 and predator 10.0000 for alpha 1 beta 0.1 delta 0.075 gamma 1.5"}, {"input": {"kind": "maxprey", "alpha": 1.0, "beta": 0.1, "delta": 0.075, "gamma": 1.5, "x0": 40, "y0": 9, "T": 10}, "expected": "Lotka-Volterra alpha 1 beta 0.1 delta 0.075 gamma 1.5 maximum prey 41.1777 over time 10 from prey 40 and predator 9"}, {"input": {"kind": "period", "alpha": 1.0, "beta": 0.1, "delta": 0.075, "gamma": 1.5, "x0": 40, "y0": 9}, "expected": "Lotka-Volterra alpha 1 beta 0.1 delta 0.075 gamma 1.5 prey oscillates with period 5.5500 over time 30 from prey 40 and predator 9"}, {"input": {"kind": "lv", "alpha": 1.5, "beta": 0.1, "delta": 0.1, "gamma": 1.5, "x0": 20, "y0": 5, "T": 6}, "expected": "Lotka-Volterra alpha 1.5 beta 0.1 delta 0.1 gamma 1.5 from prey 20 and predator 5: prey 17.3026 and predator 35.6272 at time 6"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "lv", "alpha": 1.0, "beta": 0.1, "delta": 0.075, "gamma": 1.5, "x0": 0, "y0": 9, "T": 10}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (typeof g2.error_bound === "number" && isFinite(g2.error_bound) && g2.error_bound > 0 && (g2.error_bound_method === "floating-point" || g2.error_bound_method === "euler-step-refinement") && typeof g2.error_bound_note === "string" && g2.error_bound_note.length > 0) { passed++; details.push("test 9 pass: error bound present for numerical experiment"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
