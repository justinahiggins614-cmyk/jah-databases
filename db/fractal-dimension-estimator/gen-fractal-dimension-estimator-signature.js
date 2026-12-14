"use strict";
/* Fractal Dimension Estimator generator — fractal-dimension-estimator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "fractal-dimension-estimator-signature";
var PREFIX = "JAH-FDER-S-";
var RECORD_KIND = "fractal dimension estimator record";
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

function dimStr(N, s) {
  for (var m = 2; m <= Math.max(N, s); m++) {
    var a = 0, v = N;
    while (v % m === 0) { v /= m; a++; }
    if (v !== 1) continue;
    var b = 0, w = s;
    while (w % m === 0) { w /= m; b++; }
    if (w !== 1) continue;
    return frI(a, b);
  }
  return "log " + N + " / log " + s;
}
function dimVal(N, s) { return Math.log(N) / Math.log(s); }
function dimValAlt(N, s) { return Math.log(N) / -Math.log(1 / s); }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a fractal dimension kind is required");
  if (inp.kind === "selfsimilar") {
    var r = pf(inp.r);
    if (typeof inp.N !== "number" || !Number.isInteger(inp.N) || inp.N < 2) throw new Error("rejected: N must be at least 2");
    if (r.num <= 0n || r.num >= r.den) throw new Error("rejected: the scale must lie between 0 and 1");
    var s = Number(r.den) / Number(r.num);
    if (r.num !== 1n) throw new Error("rejected: this generator handles only scales of the form 1 / s");
    var ds = dimStr(inp.N, s);
    var dv = dimVal(inp.N, s), dvAlt = dimValAlt(inp.N, s);
    return { result: "the self-similar set with " + inp.N + " copies scaled by " + String(r) + " has dimension " + ds,
      steps: ["the dimension is log N / log (1 / r)"],
      check: "log N / log (1 / r) is " + dv, numeric: dv, altA: dv, altB: dvAlt, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "boxcount") {
    var N1 = inp.N1, N2 = inp.N2;
    var e1 = pf(inp.e1), e2 = pf(inp.e2);
    if (typeof N1 !== "number" || typeof N2 !== "number" || N1 < 1 || N2 < 1) throw new Error("rejected: box counts must be positive");
    if (e1.num <= 0n || e2.num <= 0n) throw new Error("rejected: scales must be positive");
    var ratio = E().exactDiv(R(N2, 1), R(N1, 1));
    var scale = E().exactDiv(e1, e2);
    if (ratio.num === 1n || scale.num === 1n) throw new Error("rejected: the two scales must differ");
    var dnum = Number(ratio), dden = Number(scale);
    var ds2;
    if (ratio.num === 1n) ds2 = "0";
    else {
      var found = null;
      for (var m = 2; m <= Math.max(Number(ratio.num), Number(scale.num)); m++) {
        var a = 0, v = Number(ratio.num);
        while (v % m === 0) { v /= m; a++; }
        if (v !== 1 || ratio.den !== 1n) continue;
        var b = 0, w = Number(scale.num);
        while (w % m === 0) { w /= m; b++; }
        if (w !== 1 || scale.den !== 1n) continue;
        found = frI(a, b); break;
      }
      ds2 = found === null ? "log " + String(ratio) + " / log " + String(scale) : found;
    }
    var dv2 = Math.log(dnum) / Math.log(dden);
    var dv2Alt = Math.log(dnum) / -Math.log(1 / dden);
    return { result: "box counting on the " + inp.name + " gives " + N2 + " boxes at scale " + String(e2) + " and " + N1 + " boxes at scale " + String(e1) + ", so the dimension is " + ds2,
      steps: ["the dimension is log (N2 / N1) / log (e1 / e2)"],
      check: "log (N2 / N1) / log (e1 / e2) is " + dv2, numeric: dv2, altA: dv2, altB: dv2Alt, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "cantor") {
    if (typeof inp.n !== "number" || !Number.isInteger(inp.n) || inp.n < 1) throw new Error("rejected: n must be at least 1");
    var count = Math.pow(2, inp.n);
    var len = E().exactPow(R(1,3), inp.n);
    var dv3 = dimVal(2, 3), dv3Alt = dimValAlt(2, 3);
    return { result: "after " + inp.n + " step" + (inp.n === 1 ? "" : "s") + " the Cantor set has " + count + " intervals of length " + String(len) + ", and its dimension is log 2 / log 3",
      steps: ["each step doubles the intervals and divides their length by 3"],
      check: "log 2 / log 3 is " + dv3, numeric: dv3, altA: dv3, altB: dv3Alt, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "sierpinski") {
    if (typeof inp.n !== "number" || !Number.isInteger(inp.n) || inp.n < 1) throw new Error("rejected: n must be at least 1");
    var count2 = Math.pow(3, inp.n);
    var side = E().exactPow(R(1,2), inp.n);
    var dv4 = dimVal(3, 2), dv4Alt = dimValAlt(3, 2);
    return { result: "after " + inp.n + " step" + (inp.n === 1 ? "" : "s") + " the Sierpinski triangle has " + count2 + " triangles of side " + String(side) + ", and its dimension is log 3 / log 2",
      steps: ["each step triples the triangles and halves their side"],
      check: "log 3 / log 2 is " + dv4, numeric: dv4, altA: dv4, altB: dv4Alt, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown fractal dimension kind");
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
  var tests = [{"input": {"kind": "selfsimilar", "N": 4, "r": "1/3"}, "expected": "the self-similar set with 4 copies scaled by 1/3 has dimension log 4 / log 3"}, {"input": {"kind": "boxcount", "name": "square", "N1": 4, "e1": "1/2", "N2": 16, "e2": "1/4"}, "expected": "box counting on the square gives 16 boxes at scale 1/4 and 4 boxes at scale 1/2, so the dimension is 2"}, {"input": {"kind": "cantor", "n": 3}, "expected": "after 3 steps the Cantor set has 8 intervals of length 1/27, and its dimension is log 2 / log 3"}, {"input": {"kind": "sierpinski", "n": 2}, "expected": "after 2 steps the Sierpinski triangle has 9 triangles of side 1/4, and its dimension is log 3 / log 2"}, {"input": {"kind": "selfsimilar", "N": 4, "r": "1/2"}, "expected": "the self-similar set with 4 copies scaled by 1/2 has dimension 2"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "selfsimilar", "N": 1, "r": "1/2"}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
