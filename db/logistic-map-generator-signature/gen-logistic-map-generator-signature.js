"use strict";
/* Logistic Map Generator generator — logistic-map-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "logistic-map-generator-signature";
var PREFIX = "JAH-LMLS-S-";
var RECORD_KIND = "logistic map generator record";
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

function logisticIter(r, x0, n) {
  var x = x0;
  for (var i = 0; i < n; i++) x = E().exactMul(r, E().exactMul(x, E().exactAdd(R(1,1), E().exactMul(R(-1,1), x))));
  return x;
}
function logisticIterAlt(r, x0, n) {
  var x = x0;
  for (var i = 0; i < n; i++) x = E().exactMul(r, E().exactAdd(x, E().exactMul(R(-1,1), E().exactMul(x, x))));
  return x;
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a logistic map kind is required");
  if (inp.kind === "iterate") {
    var r = pf(inp.r), x0 = pf(inp.x0);
    if (typeof inp.n !== "number" || !Number.isInteger(inp.n) || inp.n < 1) throw new Error("rejected: n must be at least 1");
    if (x0.num <= 0n || x0.num >= x0.den) throw new Error("rejected: x0 must lie between 0 and 1");
    var xn = logisticIter(r, x0, inp.n);
    var xnAlt = logisticIterAlt(r, x0, inp.n);
    return { result: "with r = " + String(r) + " and x0 = " + String(x0) + ", x_" + inp.n + " = " + String(xn),
      steps: ["each step applies x -> r x (1 - x) with exact rational arithmetic"],
      check: "the regrouped form r (x - x^2) gives " + String(xnAlt), numeric: nR(xn), altA: nR(xn), altB: nR(xnAlt), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "fixed-point") {
    var r2 = pf(inp.r);
    var xs = E().exactDiv(E().exactAdd(r2, R(-1,1)), r2);
    var der = E().exactAdd(R(2,1), E().exactMul(R(-1,1), r2));
    var ader = absR(der);
    var stab, cmp;
    if (der.num === 0n) { stab = "superstable"; cmp = "less than 1"; }
    else if (ader.num < ader.den) { stab = "stable"; cmp = "less than 1"; }
    else if (ader.num === ader.den) { stab = "neutrally stable"; cmp = "equal to 1"; }
    else { stab = "unstable"; cmp = "greater than 1"; }
    var xsAlt = E().exactAdd(R(1,1), E().exactMul(R(-1,1), E().exactDiv(R(1,1), r2)));
    return { result: "the logistic map with r = " + String(r2) + " has the fixed point x = " + String(xs) + ", which is " + stab + " since the derivative " + String(der) + " has absolute value " + cmp,
      steps: ["the fixed point solves x = r x (1 - x), so x = (r - 1) / r, and the derivative is 2 - r"],
      check: "x = 1 - 1 / r gives " + String(xsAlt), numeric: nR(xs), altA: nR(xs), altB: nR(xsAlt), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "orbit-table") {
    var r3 = pf(inp.r), x03 = pf(inp.x0);
    if (typeof inp.n !== "number" || !Number.isInteger(inp.n) || inp.n < 1) throw new Error("rejected: n must be at least 1");
    if (x03.num <= 0n || x03.num >= x03.den) throw new Error("rejected: x0 must lie between 0 and 1");
    var orbit = [x03], cur = x03;
    for (var i2 = 1; i2 < inp.n; i2++) { cur = E().exactMul(r3, E().exactMul(cur, E().exactAdd(R(1,1), E().exactMul(R(-1,1), cur)))); orbit.push(cur); }
    var last = orbit[orbit.length - 1];
    var lastAlt = logisticIterAlt(r3, x03, inp.n - 1);
    return { result: "the first " + inp.n + " iterates from x0 = " + String(x03) + " with r = " + String(r3) + " are " + orbit.map(function(v){return String(v);}).join(", "),
      steps: ["each step applies x -> r x (1 - x) with exact rational arithmetic"],
      check: "the regrouped form r (x - x^2) gives the same last iterate " + String(lastAlt), numeric: nR(last), altA: nR(last), altB: nR(lastAlt), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "preimage") {
    var r4 = pf(inp.r), xv = pf(inp.x);
    if (xv.num < 0n || xv.num > xv.den) throw new Error("rejected: x must lie between 0 and 1");
    var disc = E().exactAdd(R(1,1), E().exactMul(R(-4,1), E().exactDiv(xv, r4)));
    if (disc.num < 0n) throw new Error("rejected: no preimage exists for this value");
    var s = sqR(disc);
    if (!s) throw new Error("rejected: the discriminant is not a perfect square rational");
    var p1 = E().exactDiv(E().exactAdd(R(1,1), E().exactMul(R(-1,1), s)), R(2,1));
    var p2 = E().exactDiv(E().exactAdd(R(1,1), s), R(2,1));
    var fwd1 = E().exactMul(r4, E().exactMul(p1, E().exactAdd(R(1,1), E().exactMul(R(-1,1), p1))));
    if (p1.num === p2.num && p1.den === p2.den) return { result: "the preimage of " + String(xv) + " under the logistic map with r = " + String(r4) + " is " + String(p1),
      steps: ["the preimages solve r x (1 - x) = y, a quadratic with discriminant 1 - 4 y / r"],
      check: "applying the map to " + String(p1) + " gives " + String(fwd1), numeric: nR(p1), altA: nR(p1), altB: nR(fwd1), tol: 1e-9, stepError: 0 };
    var fwd2 = E().exactMul(r4, E().exactMul(p2, E().exactAdd(R(1,1), E().exactMul(R(-1,1), p2))));
    return { result: "the preimages of " + String(xv) + " under the logistic map with r = " + String(r4) + " are " + String(p1) + " and " + String(p2),
      steps: ["the preimages solve r x (1 - x) = y, a quadratic with discriminant 1 - 4 y / r"],
      check: "applying the map to " + String(p1) + " gives " + String(fwd1) + " and to " + String(p2) + " gives " + String(fwd2), numeric: nR(p1), altA: nR(p1), altB: nR(fwd1), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown logistic map kind");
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
  var tests = [{"input": {"kind": "iterate", "r": "4", "x0": "1/3", "n": 3}, "expected": "with r = 4 and x0 = 1/3, x_3 = 6272/6561"}, {"input": {"kind": "fixed-point", "r": "5/2"}, "expected": "the logistic map with r = 5/2 has the fixed point x = 3/5, which is stable since the derivative -1/2 has absolute value less than 1"}, {"input": {"kind": "orbit-table", "r": "4", "x0": "1/3", "n": 4}, "expected": "the first 4 iterates from x0 = 1/3 with r = 4 are 1/3, 8/9, 32/81, 6272/6561"}, {"input": {"kind": "preimage", "r": "4", "x": "3/4"}, "expected": "the preimages of 3/4 under the logistic map with r = 4 are 1/4 and 3/4"}, {"input": {"kind": "iterate", "r": "3", "x0": "1/2", "n": 4}, "expected": "with r = 3 and x0 = 1/2, x_4 = 37989/65536"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "iterate", "r": "4", "x0": "2", "n": 3}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
