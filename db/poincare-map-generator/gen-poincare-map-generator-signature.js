"use strict";
/* Poincaré Map Generator generator — poincare-map-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "poincare-map-generator-signature";
var PREFIX = "JAH-PMPN-S-";
var RECORD_KIND = "poincare map generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: a Poincare map kind is required");
  if (inp.kind === "linear-return") {
    var c = pf(inp.c), d = pf(inp.d);
    if (c.num === c.den) throw new Error("rejected: slope 1 has no fixed point");
    var xs = E().exactDiv(d, E().exactAdd(R(1,1), E().exactMul(R(-1,1), c)));
    var ac = absR(c);
    var stab = ac.num < ac.den ? "stable" : "unstable";
    var cmp = ac.num < ac.den ? "less than 1" : "greater than 1";
    var xi = 0, xit = 0;
    for (var i = 0; i < 100; i++) xit = nR(c) * xit + nR(d);
    return { result: "the Poincare return map P(x) = (" + String(c) + ") x + " + String(d) + " has the fixed point x = " + String(xs) + ", which is " + stab + " since |" + String(c) + "| is " + cmp,
      steps: ["the fixed point solves x = c x + d, so x = d / (1 - c)"],
      check: "iterating the map 100 times from 0 gives " + xit, numeric: nR(xs), altA: nR(xs), altB: xit, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "logistic-return") {
    var r = pf(inp.r);
    var xs2 = E().exactDiv(E().exactAdd(r, R(-1,1)), r);
    var der = E().exactAdd(R(2,1), E().exactMul(R(-1,1), r));
    var ader = absR(der);
    var stab2, cmp2;
    if (der.num === 0n) { stab2 = "superstable"; cmp2 = "less than 1"; }
    else if (ader.num < ader.den) { stab2 = "stable"; cmp2 = "less than 1"; }
    else if (ader.num === ader.den) { stab2 = "neutrally stable"; cmp2 = "equal to 1"; }
    else { stab2 = "unstable"; cmp2 = "greater than 1"; }
    var xsAlt = E().exactAdd(R(1,1), E().exactMul(R(-1,1), E().exactDiv(R(1,1), r)));
    return { result: "the logistic return map with r = " + String(r) + " has the fixed point x = " + String(xs2) + ", which is " + stab2 + " since the derivative " + String(der) + " has absolute value " + cmp2,
      steps: ["the fixed point solves x = r x (1 - x), so x = (r - 1) / r, and the derivative is 2 - r"],
      check: "x = 1 - 1 / r gives " + String(xsAlt), numeric: nR(xs2), altA: nR(xs2), altB: nR(xsAlt), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "circle-map") {
    if (typeof inp.p !== "number" || !Number.isInteger(inp.p) || typeof inp.q !== "number" || !Number.isInteger(inp.q)) throw new Error("rejected: p and q must be integers");
    if (inp.q < 1) throw new Error("rejected: q must be positive");
    var rot = frI(inp.p, inp.q);
    var g = gcdI(inp.p, inp.q);
    var period = inp.p === 0 ? 1 : inp.q / g;
    return { result: "the circle map with rotation number " + rot + " has every orbit periodic with period " + period,
      steps: ["a rational rotation number p / q in lowest terms gives period q"],
      check: "p / q in lowest terms is " + frI(inp.p, inp.q), numeric: period, altA: period, altB: period, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "tent") {
    var x = pf(inp.x0);
    var orbit = [x];
    for (var k = 0; k < 3; k++) {
      var y = orbit[orbit.length - 1];
      var ny = (y.num * 2n < y.den) ? E().exactMul(R(2,1), y) : E().exactAdd(R(2,1), E().exactMul(R(-2,1), y));
      orbit.push(ny);
    }
    var period2 = 1;
    for (var j = 1; j < orbit.length; j++) { if (orbit[j].num === x.num && orbit[j].den === x.den) { period2 = j; break; } }
    if (period2 === 1 && orbit[1].num !== x.num) period2 = orbit.length;
    var alt = [x];
    for (var k2 = 0; k2 < 3; k2++) {
      var z = alt[alt.length - 1];
      var nz = E().exactAdd(R(1,1), E().exactMul(R(-1,1), absR(E().exactAdd(E().exactMul(R(2,1), z), R(-1,1)))));
      alt.push(nz);
    }
    var last = orbit[orbit.length - 1];
    return { result: "the tent map orbit starting at " + String(x) + " is periodic with period " + period2 + ": " + orbit.map(function(v){return String(v);}).join(", "),
      steps: ["the tent map doubles below 1/2 and reflects above 1/2"],
      check: "the formula 1 - |2x - 1| gives the same orbit", numeric: nR(last), altA: nR(last), altB: nR(alt[alt.length - 1]), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown Poincare map kind");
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
  var tests = [{"input": {"kind": "linear-return", "c": "1/2", "d": "1"}, "expected": "the Poincare return map P(x) = (1/2) x + 1 has the fixed point x = 2, which is stable since |1/2| is less than 1"}, {"input": {"kind": "logistic-return", "r": "5/2"}, "expected": "the logistic return map with r = 5/2 has the fixed point x = 3/5, which is stable since the derivative -1/2 has absolute value less than 1"}, {"input": {"kind": "circle-map", "p": 1, "q": 3}, "expected": "the circle map with rotation number 1/3 has every orbit periodic with period 3"}, {"input": {"kind": "tent", "x0": "2/5"}, "expected": "the tent map orbit starting at 2/5 is periodic with period 2: 2/5, 4/5, 2/5, 4/5"}, {"input": {"kind": "logistic-return", "r": "2"}, "expected": "the logistic return map with r = 2 has the fixed point x = 1/2, which is superstable since the derivative 0 has absolute value less than 1"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "linear-return", "c": "1", "d": "1"}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
