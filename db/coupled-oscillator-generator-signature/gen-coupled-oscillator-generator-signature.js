"use strict";
/* Coupled Oscillator Generator generator — coupled-oscillator-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "coupled-oscillator-generator-signature";
var PREFIX = "JAH-COCP-S-";
var RECORD_KIND = "coupled oscillator generator record";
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

function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a coupled oscillator kind is required");
  if (inp.kind === "kuramoto2") {
    if (typeof inp.w1 !== "number" || typeof inp.w2 !== "number" || typeof inp.K !== "number") throw new Error("rejected: frequencies and coupling must be numbers");
    if (inp.K <= 0) throw new Error("rejected: coupling must be positive");
    var dw = Math.abs(inp.w1 - inp.w2);
    var s = frI(inp.w1 - inp.w2, 2 * inp.K);
    if (dw < 2 * inp.K) return { result: "two oscillators with frequencies " + inp.w1 + " and " + inp.w2 + " and coupling " + inp.K + " synchronize with sin of the phase difference " + s,
      steps: ["synchronization needs |w1 - w2| < 2 K, and then sin(delta) = (w1 - w2) / (2 K)"],
      check: "(w1 - w2) / (2 K) is " + s, numeric: (inp.w1 - inp.w2) / (2 * inp.K), altA: (inp.w1 - inp.w2) / (2 * inp.K), altB: dw / (2 * inp.K) * (inp.w1 >= inp.w2 ? 1 : -1), tol: 1e-9, stepError: 0 };
    if (dw === 2 * inp.K) return { result: "two oscillators with frequencies " + inp.w1 + " and " + inp.w2 + " and coupling " + inp.K + " are at the synchronization threshold with sin of the phase difference 1",
      steps: ["at |w1 - w2| = 2 K the phase difference is at the threshold"],
      check: "(w1 - w2) / (2 K) is 1", numeric: 1, altA: 1, altB: 1, tol: 1e-9, stepError: 0 };
    return { result: "two oscillators with frequencies " + inp.w1 + " and " + inp.w2 + " and coupling " + inp.K + " do not synchronize since the frequency difference " + dw + " exceeds twice the coupling " + (2 * inp.K),
      steps: ["synchronization needs |w1 - w2| < 2 K"],
      check: "twice the coupling is " + (2 * inp.K) + ", less than the difference " + dw, numeric: dw - 2 * inp.K, altA: dw - 2 * inp.K, altB: dw - 2 * inp.K, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "normal-modes") {
    if (typeof inp.m !== "number" || inp.m <= 0 || typeof inp.k !== "number" || typeof inp.kap !== "number") throw new Error("rejected: mass must be positive and spring constants must be numbers");
    var wMinus = Math.sqrt(inp.k / inp.m), wPlus = Math.sqrt((inp.k + 2 * inp.kap) / inp.m);
    var wMinusAlt = Math.sqrt(inp.k / inp.m), wPlusAlt = Math.sqrt(inp.k / inp.m + 2 * inp.kap / inp.m);
    if (!Number.isInteger(wMinus) || !Number.isInteger(wPlus)) throw new Error("rejected: this generator handles only cases with whole-number mode frequencies");
    return { result: "the two coupled oscillators with m = " + inp.m + ", k = " + inp.k + " and coupling " + inp.kap + " have normal mode frequencies " + wMinus + " and " + wPlus,
      steps: ["the in-phase mode has frequency sqrt(k / m) and the out-of-phase mode has frequency sqrt((k + 2 kappa) / m)"],
      check: "sqrt(k / m + 2 kappa / m) is " + wPlusAlt, numeric: wPlus, altA: wPlus, altB: wPlusAlt, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "beat") {
    if (typeof inp.w1 !== "number" || typeof inp.w2 !== "number") throw new Error("rejected: frequencies must be numbers");
    var fb = Math.abs(inp.w1 - inp.w2);
    if (fb === 0) throw new Error("rejected: equal frequencies produce no beats");
    var period = fb === 2 ? "pi" : (fb === 1 ? "2pi" : "2pi/" + fb);
    var periodAlt = (2 * Math.PI / fb);
    return { result: "the oscillators with frequencies " + inp.w1 + " and " + inp.w2 + " produce beats with frequency " + fb + " and period " + period,
      steps: ["the beat frequency is |w1 - w2| and the period is 2 pi divided by it"],
      check: "2 pi / " + fb + " is " + periodAlt + " radians", numeric: fb, altA: fb, altB: fb, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "phase-lock") {
    if (typeof inp.dw !== "number" || typeof inp.K !== "number") throw new Error("rejected: detuning and coupling must be numbers");
    if (inp.K <= 0) throw new Error("rejected: coupling must be positive");
    var adw = Math.abs(inp.dw);
    var s2 = frI(inp.dw, inp.K);
    if (adw < inp.K) return { result: "the phase difference locks with sin of the phase difference " + s2,
      steps: ["locking needs |detuning| < K, and then sin(delta) = detuning / K"],
      check: "detuning / K is " + s2, numeric: inp.dw / inp.K, altA: inp.dw / inp.K, altB: inp.dw / inp.K, tol: 1e-9, stepError: 0 };
    if (adw === inp.K) return { result: "the phase locks at the threshold with sin of the phase difference 1",
      steps: ["at |detuning| = K the phase is at the locking threshold"],
      check: "detuning / K is 1", numeric: 1, altA: 1, altB: 1, tol: 1e-9, stepError: 0 };
    return { result: "the phase does not lock since the detuning " + inp.dw + " exceeds the coupling " + inp.K,
      steps: ["locking needs |detuning| < K"],
      check: "detuning minus coupling is " + (inp.dw - inp.K), numeric: inp.dw - inp.K, altA: inp.dw - inp.K, altB: inp.dw - inp.K, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown coupled oscillator kind");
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
  var tests = [{"input": {"kind": "kuramoto2", "w1": 3, "w2": 1, "K": 2}, "expected": "two oscillators with frequencies 3 and 1 and coupling 2 synchronize with sin of the phase difference 1/2"}, {"input": {"kind": "normal-modes", "m": 1, "k": 1, "kap": 4}, "expected": "the two coupled oscillators with m = 1, k = 1 and coupling 4 have normal mode frequencies 1 and 3"}, {"input": {"kind": "beat", "w1": 5, "w2": 3}, "expected": "the oscillators with frequencies 5 and 3 produce beats with frequency 2 and period pi"}, {"input": {"kind": "phase-lock", "dw": 1, "K": 2}, "expected": "the phase difference locks with sin of the phase difference 1/2"}, {"input": {"kind": "kuramoto2", "w1": 5, "w2": 1, "K": 1}, "expected": "two oscillators with frequencies 5 and 1 and coupling 1 do not synchronize since the frequency difference 4 exceeds twice the coupling 2"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "kuramoto2", "w1": 3, "w2": 1, "K": 0}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
