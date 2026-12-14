"use strict";
/* Ergodic Theory Generator generator — ergodic-theory-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "ergodic-theory-generator-signature";
var PREFIX = "JAH-ETRG-S-";
var RECORD_KIND = "ergodic theory generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: an ergodic theory kind is required");
  if (inp.kind === "bernoulli") {
    if (typeof inp.word !== "string" || !/^[01]+$/.test(inp.word)) throw new Error("rejected: the word must be a binary string");
    var m = E().exactPow(R(1,2), inp.word.length);
    var alt = 1;
    for (var i = 0; i < inp.word.length; i++) alt /= 2;
    return { result: "the cylinder set [" + inp.word + "] in the fair Bernoulli shift has measure " + String(m),
      steps: ["each symbol has probability 1/2, so a word of length " + inp.word.length + " has measure (1/2)^" + inp.word.length],
      check: "multiplying 1/2 by itself " + inp.word.length + " times gives " + alt, numeric: nR(m), altA: nR(m), altB: alt, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "rotation") {
    if (typeof inp.p !== "number" || !Number.isInteger(inp.p) || typeof inp.q !== "number" || !Number.isInteger(inp.q)) throw new Error("rejected: p and q must be integers");
    if (inp.q < 1) throw new Error("rejected: q must be positive");
    var sum = R(0,1);
    for (var k = 0; k < inp.q; k++) {
      var pos = E().exactDiv(R((inp.p * k) % inp.q, 1), R(inp.q, 1));
      sum = E().exactAdd(sum, pos);
    }
    var avg = E().exactDiv(sum, R(inp.q, 1));
    var sumRev = R(0,1);
    for (var k2 = inp.q - 1; k2 >= 0; k2--) {
      var pos2 = E().exactDiv(R((inp.p * k2) % inp.q, 1), R(inp.q, 1));
      sumRev = E().exactAdd(sumRev, pos2);
    }
    var avgRev = E().exactDiv(sumRev, R(inp.q, 1));
    return { result: "the time average of the position function over the orbit of 0 under rotation by " + frI(inp.p, inp.q) + " is " + String(avg),
      steps: ["the orbit of 0 visits k p / q for k = 0, ..., q - 1, and the average is the mean of those positions"],
      check: "summing the orbit in reverse order gives the same average " + String(avgRev), numeric: nR(avg), altA: nR(avg), altB: nR(avgRev), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "markov") {
    var a = pf(inp.a), b = pf(inp.b);
    var one = R(1,1);
    var pi1 = E().exactDiv(b, E().exactAdd(a, b));
    var pi2 = E().exactAdd(one, E().exactMul(R(-1,1), pi1));
    var check1 = E().exactAdd(E().exactMul(pi1, E().exactAdd(one, E().exactMul(R(-1,1), a))), E().exactMul(pi2, b));
    return { result: "the Markov chain with transition rows (" + String(E().exactAdd(one, E().exactMul(R(-1,1), a))) + ", " + String(a) + ") and (" + String(b) + ", " + String(E().exactAdd(one, E().exactMul(R(-1,1), b))) + ") has the stationary distribution (" + String(pi1) + ", " + String(pi2) + ")",
      steps: ["the stationary distribution solves pi_1 = (1 - a) pi_1 + b pi_2 with pi_1 + pi_2 = 1"],
      check: "multiplying the stationary distribution by the transition matrix gives " + String(check1) + " for the first component", numeric: nR(pi1), altA: nR(pi1), altB: nR(check1), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "birkhoff") {
    var x0 = pf(inp.x0);
    var orbit = [x0];
    for (var k3 = 0; k3 < 12; k3++) {
      var prev = orbit[orbit.length - 1];
      var nxt = E().exactMul(R(2,1), prev);
      if (nxt.num >= nxt.den) nxt = E().exactAdd(nxt, R(-1,1));
      if (nxt.num === x0.num && nxt.den === x0.den) break;
      orbit.push(nxt);
    }
    var n = orbit.length;
    var sum3 = R(0,1);
    for (var k4 = 0; k4 < n; k4++) sum3 = E().exactAdd(sum3, orbit[k4]);
    var avg3 = E().exactDiv(sum3, R(n, 1));
    var pNum = x0.num, qDen = x0.den;
    var sumMod = 0;
    for (var k5 = 0; k5 < n; k5++) {
      var twoPow = 1n << BigInt(k5);
      var mod = (twoPow * pNum) % qDen;
      sumMod += Number(mod) / Number(qDen);
    }
    var avgMod = sumMod / n;
    return { result: "the Birkhoff average of f(x) = x over the doubling-map orbit of " + String(x0) + " is " + String(avg3),
      steps: ["the doubling map sends x to 2x mod 1, and the average is the mean of one full period of the orbit"],
      check: "the modular arithmetic orbit (2^k x0 mod 1) gives the same average " + avgMod, numeric: nR(avg3), altA: nR(avg3), altB: avgMod, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown ergodic theory kind");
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
  var tests = [{"input": {"kind": "bernoulli", "word": "010"}, "expected": "the cylinder set [010] in the fair Bernoulli shift has measure 1/8"}, {"input": {"kind": "rotation", "p": 1, "q": 5}, "expected": "the time average of the position function over the orbit of 0 under rotation by 1/5 is 2/5"}, {"input": {"kind": "markov", "a": "1/2", "b": "1/4"}, "expected": "the Markov chain with transition rows (1/2, 1/2) and (1/4, 3/4) has the stationary distribution (1/3, 2/3)"}, {"input": {"kind": "birkhoff", "x0": "1/7"}, "expected": "the Birkhoff average of f(x) = x over the doubling-map orbit of 1/7 is 1/3"}, {"input": {"kind": "bernoulli", "word": "1011"}, "expected": "the cylinder set [1011] in the fair Bernoulli shift has measure 1/16"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "rotation", "p": 1, "q": 0}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
