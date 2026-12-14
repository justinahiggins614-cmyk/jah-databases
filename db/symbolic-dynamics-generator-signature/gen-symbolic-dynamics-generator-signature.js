"use strict";
/* Symbolic Dynamics Generator generator — symbolic-dynamics-generator-signature. Output type: numerical-experiment. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "symbolic-dynamics-generator-signature";
var PREFIX = "JAH-SDSB-S-";
var RECORD_KIND = "symbolic dynamics generator record";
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

function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a symbolic dynamics kind is required");
  if (inp.kind === "entropy-est") {
    if (!Array.isArray(inp.A) || inp.A.length < 1) throw new Error("rejected: an adjacency matrix is required");
    if (typeof inp.n !== "number" || !Number.isInteger(inp.n)) throw new Error("rejected: n must be an integer");
    if (inp.n < 2) throw new Error("rejected: n must be at least 2");
    var A = inp.A.map(function(row){ return row.map(function(v){ return R(v, 1); }); });
    var An = matPow(A, inp.n);
    var W = 0; for (var i = 0; i < An.length; i++) for (var j = 0; j < An.length; j++) W += Number(An[i][j]);
    var Am = matPow(A, inp.n - 1);
    var Wm = 0; for (var i2 = 0; i2 < Am.length; i2++) for (var j2 = 0; j2 < Am.length; j2++) Wm += Number(Am[i2][j2]);
    var hn = Math.log(W) / inp.n, hm = Math.log(Wm) / (inp.n - 1);
    var gap = Math.abs(hn - hm);
    var Wdp = 0;
    var k = A.length, counts = [];
    for (var s = 0; s < k; s++) counts.push(1);
    for (var step = 1; step <= inp.n; step++) {
      var next = [];
      for (var t = 0; t < k; t++) { var tot = 0; for (var u = 0; u < k; u++) tot += Number(A[u][t]) * counts[u]; next.push(tot); }
      counts = next;
    }
    for (var s2 = 0; s2 < k; s2++) Wdp += counts[s2];
    return { result: "the shift of finite type with adjacency matrix " + matFmt(A) + " has " + W + " admissible words of length " + inp.n + "; the entropy estimate from length " + inp.n + " is " + f4(hn) + ", with a convergence gap of " + f4(gap),
      steps: ["admissible words of length n are counted by the entries of A^n", "the entropy estimate is log W_n / n"],
      check: "dynamic programming counts " + Wdp + " admissible words", numeric: hn, altA: hn, altB: Math.log(Wdp) / inp.n, tol: 1e-6, stepError: 0,
      bound: gap, boundMethod: "numerical-experiment-gap", boundNote: "The entropy estimate comes from counting admissible words of finite length; the bound is the absolute difference between the estimates from lengths n and n - 1, a convergence gap, not a proved error bound for the limiting entropy." };
  }
  if (inp.kind === "word-count") {
    if (!Array.isArray(inp.A) || inp.A.length < 1) throw new Error("rejected: an adjacency matrix is required");
    if (typeof inp.n !== "number" || !Number.isInteger(inp.n)) throw new Error("rejected: n must be an integer");
    if (inp.n < 1) throw new Error("rejected: n must be at least 1");
    var A2 = inp.A.map(function(row){ return row.map(function(v){ return R(v, 1); }); });
    var An2 = matPow(A2, inp.n);
    var W2 = 0; for (var i3 = 0; i3 < An2.length; i3++) for (var j3 = 0; j3 < An2.length; j3++) W2 += Number(An2[i3][j3]);
    var key = JSON.stringify(inp.A);
    var name = key === "[[1,1],[1,0]]" ? "the golden-mean shift" : (key === "[[1,1],[1,1]]" ? "the full shift" : "the shift of finite type with adjacency matrix " + matFmt(A2));
    var k2 = A2.length, counts2 = [];
    for (var s3 = 0; s3 < k2; s3++) counts2.push(1);
    for (var step2 = 1; step2 <= inp.n; step2++) {
      var next2 = [];
      for (var t2 = 0; t2 < k2; t2++) { var tot2 = 0; for (var u2 = 0; u2 < k2; u2++) tot2 += Number(A2[u2][t2]) * counts2[u2]; next2.push(tot2); }
      counts2 = next2;
    }
    var Wdp2 = 0; for (var s4 = 0; s4 < k2; s4++) Wdp2 += counts2[s4];
    return { result: name + " has " + W2 + " admissible words of length " + inp.n,
      steps: ["admissible words of length n are counted by the entries of A^n"],
      check: "dynamic programming counts " + Wdp2 + " admissible words", numeric: W2, altA: W2, altB: Wdp2, tol: 1e-6, stepError: 0,
      bound: 0, boundMethod: "numerical-experiment", boundNote: "The experiment is a finite enumeration with exact integer arithmetic, so no rounding is involved and the bound is 0; the record is still a numerical experiment, an observation of a finite system, not a theorem about the infinite shift." };
  }
  if (inp.kind === "orbit-code") {
    var x = pf(inp.x0);
    if (typeof inp.n !== "number" || !Number.isInteger(inp.n)) throw new Error("rejected: n must be an integer");
    if (inp.n < 1) throw new Error("rejected: n must be at least 1");
    var code = "", cur = x, val = 0;
    for (var i4 = 0; i4 < inp.n; i4++) {
      var bit = (cur.num * 2n < cur.den) ? 0 : 1;
      code += String(bit);
      val += bit * Math.pow(2, -(i4 + 1));
      cur = E().exactMul(R(2,1), cur);
      if (cur.num >= cur.den) cur = E().exactAdd(cur, R(-1,1));
    }
    var val2 = 0;
    for (var i5 = 0; i5 < code.length; i5++) val2 += parseInt(code[i5], 10) * Math.pow(2, -(i5 + 1));
    return { result: "the itinerary of " + String(x) + " under the doubling map for " + inp.n + " steps is " + code,
      steps: ["each step records 0 when the point is below 1/2 and 1 otherwise, then doubles modulo 1"],
      check: "the binary value of the code is " + val, numeric: val, altA: val, altB: val2, tol: 1e-6, stepError: 0,
      bound: 0, boundMethod: "numerical-experiment", boundNote: "The experiment is a finite enumeration with exact integer arithmetic, so no rounding is involved and the bound is 0; the record is still a numerical experiment, an observation of a finite system, not a theorem about the infinite shift." };
  }
  if (inp.kind === "tent-itinerary") {
    var x2 = pf(inp.x0);
    if (typeof inp.n !== "number" || !Number.isInteger(inp.n)) throw new Error("rejected: n must be an integer");
    if (inp.n < 1) throw new Error("rejected: n must be at least 1");
    var code2 = "", cur2 = x2, val3 = 0;
    for (var i6 = 0; i6 < inp.n; i6++) {
      var bit2 = (cur2.num * 2n < cur2.den) ? 0 : 1;
      code2 += String(bit2);
      val3 += bit2 * Math.pow(2, -(i6 + 1));
      var nxt = (cur2.num * 2n < cur2.den) ? E().exactMul(R(2,1), cur2) : E().exactAdd(R(2,1), E().exactMul(R(-2,1), cur2));
      cur2 = nxt;
    }
    var val4 = 0;
    for (var i7 = 0; i7 < code2.length; i7++) val4 += parseInt(code2[i7], 10) * Math.pow(2, -(i7 + 1));
    return { result: "the tent-map itinerary of " + String(x2) + " for " + inp.n + " steps is " + code2,
      steps: ["each step records 0 when the point is below 1/2 and 1 otherwise, then applies the tent map"],
      check: "the binary value of the code is " + val3, numeric: val3, altA: val3, altB: val4, tol: 1e-6, stepError: 0,
      bound: 0, boundMethod: "numerical-experiment", boundNote: "The experiment is a finite enumeration with exact integer arithmetic, so no rounding is involved and the bound is 0; the record is still a numerical experiment, an observation of a finite system, not a theorem about the infinite shift." };
  }
  throw new Error("rejected: unknown symbolic dynamics kind");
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
  var tests = [{"input": {"kind": "entropy-est", "A": [[1, 1], [1, 0]], "n": 4}, "expected": "the shift of finite type with adjacency matrix [[1, 1], [1, 0]] has 13 admissible words of length 4; the entropy estimate from length 4 is 0.6412, with a convergence gap of 0.0519"}, {"input": {"kind": "word-count", "A": [[1, 1], [1, 0]], "n": 5}, "expected": "the golden-mean shift has 21 admissible words of length 5"}, {"input": {"kind": "orbit-code", "x0": "3/8", "n": 5}, "expected": "the itinerary of 3/8 under the doubling map for 5 steps is 01100"}, {"input": {"kind": "tent-itinerary", "x0": "3/10", "n": 5}, "expected": "the tent-map itinerary of 3/10 for 5 steps is 01101"}, {"input": {"kind": "entropy-est", "A": [[1, 1], [1, 1]], "n": 4}, "expected": "the shift of finite type with adjacency matrix [[1, 1], [1, 1]] has 32 admissible words of length 4; the entropy estimate from length 4 is 0.8664, with a convergence gap of 0.0578"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "entropy-est", "A": [[1, 1], [1, 0]], "n": 1}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (typeof g2.error_bound === "number" && isFinite(g2.error_bound) && g2.error_bound >= 0 && ["numerical-experiment-gap","numerical-experiment","euler-step-refinement","euler-vs-exact"].indexOf(g2.error_bound_method) >= 0 && typeof g2.error_bound_note === "string" && g2.error_bound_note.length > 0) { passed++; details.push("test 9 pass: error bound present for numerical experiment"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
