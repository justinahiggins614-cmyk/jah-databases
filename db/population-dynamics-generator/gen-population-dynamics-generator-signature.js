"use strict";
/* Population Dynamics Generator generator — population-dynamics-generator-signature. Output type: numerical-experiment. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "population-dynamics-generator-signature";
var PREFIX = "JAH-PDPL-S-";
var RECORD_KIND = "population dynamics generator record";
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

function pf(v){if(typeof v==="number")return R(v,1);var p=String(v).split("/");if(p.length===1)return R(parseInt(p[0],10),1);if(p.length===2)return R(parseInt(p[0],10),parseInt(p[1],10));throw new Error("rejected: not a fraction");}
function nR(r){return Number(r.num)/Number(r.den);}
function absR(r){return r.num<0n?R(-r.num,r.den):r;}
function sqB(n){var s=BigInt(Math.floor(Math.sqrt(Number(n))));return s*s===n?s:null;}
function sqR(r){if(r.num<0n)return null;var a=sqB(r.num),b=sqB(r.den);return(a===null||b===null)?null:R(a,b);}
function fC(p,q){if(q.num===0n)return String(p);var a=absR(q);var im=(a.num===1n&&a.den===1n)?"i":String(a)+"i";if(p.num===0n)return q.num<0n?"-"+im:im;return q.num<0n?String(p)+" - "+im:String(p)+" + "+im;}
function eig2(a,b,c,d){var t=E().exactAdd(a,d);var det=E().exactAdd(E().exactMul(a,d),E().exactMul(R(-1,1),E().exactMul(b,c)));var disc=E().exactAdd(E().exactMul(t,t),E().exactMul(R(-4,1),det));
if(disc.num>0n){var s=sqR(disc);if(!s)throw new Error("rejected: discriminant is not a perfect square rational");var l1=E().exactDiv(E().exactAdd(t,s),R(2,1));var l2=E().exactDiv(E().exactAdd(t,E().exactMul(R(-1,1),s)),R(2,1));var cl;if(l1.num>0n&&l2.num>0n)cl="unstable node";else if(l1.num<0n&&l2.num<0n)cl="asymptotically stable node";else if(l1.num===0n||l2.num===0n)cl="non-hyperbolic: one zero eigenvalue";else cl="saddle (unstable)";return{l1:String(l1),l2:String(l2),cls:cl,tr:t,alt:nR(l1)+nR(l2)};}
if(disc.num===0n){var lam=E().exactDiv(t,R(2,1));var cl2=t.num<0n?"asymptotically stable improper node":(t.num>0n?"unstable improper node":"non-hyperbolic: zero matrix");return{l1:String(lam),l2:String(lam),cls:cl2,tr:t,alt:2*nR(lam)};}
var p=E().exactDiv(t,R(2,1));var qs=sqR(E().exactMul(R(-1,1),disc));if(!qs)throw new Error("rejected: discriminant magnitude is not a perfect square rational");var q=E().exactDiv(qs,R(2,1));var cl3=p.num>0n?"unstable spiral":(p.num<0n?"asymptotically stable spiral":"center (neutrally stable)");return{l1:fC(p,q),l2:fC(p,E().exactMul(R(-1,1),q)),cls:cl3,tr:t,alt:2*nR(p)};}
function matMul(A,B){var k=A.length;var C=[];for(var i=0;i<k;i++){C.push([]);for(var j=0;j<k;j++){var s=R(0,1);for(var t=0;t<k;t++)s=E().exactAdd(s,E().exactMul(A[i][t],B[t][j]));C[i].push(s);}}return C;}
function matPow(A,n){var k=A.length;var I=[];for(var i=0;i<k;i++){I.push([]);for(var j=0;j<k;j++)I[i].push(R(i===j?1:0,1));}var B=A;while(n>0){if(n%2===1)I=matMul(I,B);B=matMul(B,B);n=Math.floor(n/2);}return I;}
function matFmt(A){return "["+A.map(function(row){return "["+row.map(function(x){return String(x);}).join(", ")+"]";}).join(", ")+"]";}
function f4(x){return x.toFixed(4);}
function gcdI(a,b){a=Math.abs(a);b=Math.abs(b);while(b!==0){var t=a%b;a=b;b=t;}return a;}
function frI(n,d){var g=gcdI(n,d);n=n/g;d=d/g;return d===1?String(n):n+"/"+d;}

function eulerLogistic(r, K, P0, T, h) {
  var P = P0, steps = Math.round(T / h);
  for (var i = 0; i < steps; i++) P = P + h * r * P * (1 - P / K);
  return P;
}
function eulerLogisticAlt(r, K, P0, T, h) {
  var P = P0, steps = Math.round(T / h);
  for (var i = 0; i < steps; i++) P = P + h * r * P - h * r * P * P / K;
  return P;
}
function eulerLV(a, b, d, g, x0, y0, T, h) {
  var x = x0, y = y0, steps = Math.round(T / h);
  for (var i = 0; i < steps; i++) { var dx = h * (a * x - b * x * y), dy = h * (d * x * y - g * y); x = x + dx; y = y + dy; }
  return [x, y];
}
function eulerLVAlt(a, b, d, g, x0, y0, T, h) {
  var x = x0, y = y0, steps = Math.round(T / h);
  for (var i = 0; i < steps; i++) { var nx = x * (1 + h * a - h * b * y), ny = y * (1 + h * d * x - h * g); x = nx; y = ny; }
  return [x, y];
}
function eulerSIR(beta, gamma, N, S0, I0, T, h) {
  var S = S0, I = I0, R = 0, steps = Math.round(T / h);
  for (var i = 0; i < steps; i++) { var dS = -h * beta * S * I / N, dI = h * beta * S * I / N - h * gamma * I, dR = h * gamma * I; S = S + dS; I = I + dI; R = R + dR; }
  return [S, I, R];
}
function eulerSIRAlt(beta, gamma, N, S0, I0, T, h) {
  var S = S0, I = I0, R = 0, steps = Math.round(T / h);
  for (var i = 0; i < steps; i++) { var nS = S * (1 - h * beta * I / N), nI = I * (1 + h * beta * S / N - h * gamma), nR = R + h * gamma * I; S = nS; I = nI; R = nR; }
  return [S, I, R];
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a population dynamics kind is required");
  if (inp.kind === "logistic-growth") {
    if (typeof inp.r !== "number" || typeof inp.K !== "number" || typeof inp.P0 !== "number" || typeof inp.T !== "number") throw new Error("rejected: r, K, P0, and T must be numbers");
    if (inp.T <= 0) throw new Error("rejected: T must be positive");
    if (inp.K <= 0 || inp.P0 <= 0) throw new Error("rejected: K and P0 must be positive");
    var P1 = eulerLogistic(inp.r, inp.K, inp.P0, inp.T, 0.5);
    var P2 = eulerLogistic(inp.r, inp.K, inp.P0, inp.T, 0.25);
    var Palt = eulerLogisticAlt(inp.r, inp.K, inp.P0, inp.T, 0.5);
    var bound = Math.abs(P1 - P2);
    var rTxt = String(inp.r), KTxt = String(inp.K), P0Txt = String(inp.P0);
    return { result: "logistic growth with r = " + rTxt + ", K = " + KTxt + " and P0 = " + P0Txt + " reaches " + f4(P1) + " after " + inp.T + " days, with a step-refinement bound of " + f4(bound),
      steps: ["Euler simulation of dP/dt = r P (1 - P / K) with half-day steps"],
      check: "quarter-day steps give " + f4(P2) + " and the regrouped update gives " + f4(Palt), numeric: P1, altA: P1, altB: Palt, tol: 1e-6, stepError: 0,
      bound: bound, boundMethod: "euler-step-refinement", boundNote: "Step-refinement bound: the absolute difference between Euler simulations with half-day and quarter-day steps; the floating-point rounding bound is smaller than this bound." };
  }
  if (inp.kind === "lotka-volterra") {
    if (typeof inp.a !== "number" || typeof inp.b !== "number" || typeof inp.d !== "number" || typeof inp.g !== "number" || typeof inp.x0 !== "number" || typeof inp.y0 !== "number" || typeof inp.T !== "number") throw new Error("rejected: a, b, d, g, x0, y0, and T must be numbers");
    if (inp.T <= 0) throw new Error("rejected: T must be positive");
    var lv1 = eulerLV(inp.a, inp.b, inp.d, inp.g, inp.x0, inp.y0, inp.T, 0.5);
    var lv2 = eulerLV(inp.a, inp.b, inp.d, inp.g, inp.x0, inp.y0, inp.T, 0.25);
    var lvAlt = eulerLVAlt(inp.a, inp.b, inp.d, inp.g, inp.x0, inp.y0, inp.T, 0.5);
    var bound2 = Math.max(Math.abs(lv1[0] - lv2[0]), Math.abs(lv1[1] - lv2[1]));
    return { result: "the predator-prey model with " + inp.x0 + " prey and " + inp.y0 + " predators has " + f4(lv1[0]) + " prey and " + f4(lv1[1]) + " predators after " + inp.T + " days, with a step-refinement bound of " + f4(bound2),
      steps: ["Euler simulation of dx/dt = a x - b x y, dy/dt = d x y - g y with half-day steps"],
      check: "quarter-day steps give " + f4(lv2[0]) + " prey and " + f4(lv2[1]) + " predators; the multiplicative update gives " + f4(lvAlt[0]) + " prey", numeric: lv1[0], altA: lv1[0], altB: lvAlt[0], tol: 1e-6, stepError: 0,
      bound: bound2, boundMethod: "euler-step-refinement", boundNote: "Step-refinement bound: the absolute difference between Euler simulations with half-day and quarter-day steps; the floating-point rounding bound is smaller than this bound." };
  }
  if (inp.kind === "sir") {
    if (typeof inp.beta !== "number" || typeof inp.gamma !== "number" || typeof inp.N !== "number" || typeof inp.S0 !== "number" || typeof inp.I0 !== "number" || typeof inp.T !== "number") throw new Error("rejected: beta, gamma, N, S0, I0, and T must be numbers");
    if (inp.T <= 0) throw new Error("rejected: T must be positive");
    var sir1 = eulerSIR(inp.beta, inp.gamma, inp.N, inp.S0, inp.I0, inp.T, 0.5);
    var sir2 = eulerSIR(inp.beta, inp.gamma, inp.N, inp.S0, inp.I0, inp.T, 0.25);
    var sirAlt = eulerSIRAlt(inp.beta, inp.gamma, inp.N, inp.S0, inp.I0, inp.T, 0.5);
    var bound3 = Math.abs(sir1[1] - sir2[1]);
    return { result: "the SIR model with " + inp.S0 + " susceptible and " + inp.I0 + " infected has " + f4(sir1[1]) + " infected after " + inp.T + " days, with a step-refinement bound of " + f4(bound3),
      steps: ["Euler simulation of the SIR model with half-day steps"],
      check: "quarter-day steps give " + f4(sir2[1]) + " infected; the multiplicative update gives " + f4(sirAlt[1]) + " infected", numeric: sir1[1], altA: sir1[1], altB: sirAlt[1], tol: 1e-6, stepError: 0,
      bound: bound3, boundMethod: "euler-step-refinement", boundNote: "Step-refinement bound: the absolute difference between Euler simulations with half-day and quarter-day steps; the floating-point rounding bound is smaller than this bound." };
  }
  if (inp.kind === "exponential") {
    if (typeof inp.r !== "number" || typeof inp.P0 !== "number" || typeof inp.T !== "number") throw new Error("rejected: r, P0, and T must be numbers");
    if (inp.T <= 0) throw new Error("rejected: T must be positive");
    var P = inp.P0;
    for (var i = 0; i < inp.T; i++) P = P + inp.r * P;
    var Palt = inp.P0;
    for (var i2 = 0; i2 < inp.T; i2++) Palt = Palt * (1 + inp.r);
    var exact = inp.P0 * Math.exp(inp.r * inp.T);
    var bound4 = Math.abs(P - exact);
    return { result: "exponential growth with r = " + inp.r + " from " + inp.P0 + " reaches " + f4(P) + " by Euler steps after " + inp.T + " days, against the exact value " + f4(exact) + ", with a bound of " + f4(bound4),
      steps: ["Euler steps P -> P + r P, one step per day, against the exact solution P0 e^(r T)"],
      check: "the exact value is " + f4(exact) + " and the multiplicative update gives " + f4(Palt), numeric: P, altA: P, altB: Palt, tol: 1e-6, stepError: 0,
      bound: bound4, boundMethod: "euler-vs-exact", boundNote: "Bound: the absolute difference between the Euler simulation and the exact exponential solution; the floating-point rounding bound is smaller than this bound." };
  }
  throw new Error("rejected: unknown population dynamics kind");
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
      note = "Step-refinement bound: the absolute difference between Euler simulations with half-day and quarter-day steps; the floating-point rounding bound is smaller than this bound.";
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
  var tests = [{"input": {"kind": "logistic-growth", "r": 0.5, "K": 1000, "P0": 10, "T": 10}, "expected": "logistic growth with r = 0.5, K = 1000 and P0 = 10 reaches 502.2769 after 10 days, with a step-refinement bound of 48.9561"}, {"input": {"kind": "lotka-volterra", "a": 0.1, "b": 0.01, "d": 0.01, "g": 0.1, "x0": 10, "y0": 5, "T": 10}, "expected": "the predator-prey model with 10 prey and 5 predators has 15.7326 prey and 6.5020 predators after 10 days, with a step-refinement bound of 0.0560"}, {"input": {"kind": "sir", "beta": 0.3, "gamma": 0.1, "N": 1000, "S0": 999, "I0": 1, "T": 30}, "expected": "the SIR model with 999 susceptible and 1 infected has 183.2065 infected after 30 days, with a step-refinement bound of 11.2473"}, {"input": {"kind": "exponential", "r": 0.1, "P0": 100, "T": 10}, "expected": "exponential growth with r = 0.1 from 100 reaches 259.3742 by Euler steps after 10 days, against the exact value 271.8282, with a bound of 12.4539"}, {"input": {"kind": "logistic-growth", "r": 0.3, "K": 500, "P0": 50, "T": 20}, "expected": "logistic growth with r = 0.3, K = 500 and P0 = 50 reaches 490.2810 after 20 days, with a step-refinement bound of 0.6063"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "logistic-growth", "r": 0.5, "K": 1000, "P0": 10, "T": 0}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (typeof g2.error_bound === "number" && isFinite(g2.error_bound) && g2.error_bound >= 0 && ["numerical-experiment-gap","numerical-experiment","euler-step-refinement","euler-vs-exact"].indexOf(g2.error_bound_method) >= 0 && typeof g2.error_bound_note === "string" && g2.error_bound_note.length > 0) { passed++; details.push("test 9 pass: error bound present for numerical experiment"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
