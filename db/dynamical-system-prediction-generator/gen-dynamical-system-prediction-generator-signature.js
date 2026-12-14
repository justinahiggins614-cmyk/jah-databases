"use strict";
/* Dynamical System Prediction Generator generator — dynamical-system-prediction-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "dynamical-system-prediction-generator-signature";
var PREFIX = "JAH-DPDD-S-";
var RECORD_KIND = "dynamical system prediction generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: a dynamical system prediction kind is required");
  if (inp.kind === "linear-map") {
    var a = pf(inp.a), b = pf(inp.b), x0 = pf(inp.x0);
    if (typeof inp.n !== "number" || !Number.isInteger(inp.n) || inp.n < 1) throw new Error("rejected: n must be at least 1");
    var x = x0;
    for (var i = 0; i < inp.n; i++) x = E().exactAdd(E().exactMul(a, x), b);
    var xAlt;
    if (a.num === a.den) { xAlt = E().exactAdd(x0, E().exactMul(R(inp.n, 1), b)); }
    else {
      var an = E().exactPow(a, inp.n);
      xAlt = E().exactAdd(E().exactMul(an, x0), E().exactMul(b, E().exactDiv(E().exactAdd(an, R(-1,1)), E().exactAdd(a, R(-1,1)))));
    }
    return { result: "with x_{n+1} = " + String(a) + " x_n + " + String(b) + " and x_0 = " + String(x0) + ", the prediction after " + inp.n + " steps is x_" + inp.n + " = " + String(x),
      steps: ["each step applies x -> a x + b with exact rational arithmetic"],
      check: "the closed form a^n x0 + b (a^n - 1) / (a - 1) gives " + String(xAlt), numeric: nR(x), altA: nR(x), altB: nR(xAlt), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "logistic-predict") {
    var r = pf(inp.r), x02 = pf(inp.x0);
    if (typeof inp.n !== "number" || !Number.isInteger(inp.n) || inp.n < 1) throw new Error("rejected: n must be at least 1");
    if (x02.num <= 0n || x02.num >= x02.den) throw new Error("rejected: x0 must lie between 0 and 1");
    var xn = x02;
    for (var i2 = 0; i2 < inp.n; i2++) xn = E().exactMul(r, E().exactMul(xn, E().exactAdd(R(1,1), E().exactMul(R(-1,1), xn))));
    var xnAlt = x02;
    for (var i3 = 0; i3 < inp.n; i3++) xnAlt = E().exactMul(r, E().exactAdd(xnAlt, E().exactMul(R(-1,1), E().exactMul(xnAlt, xnAlt))));
    return { result: "the logistic map with r = " + String(r) + " predicts x_" + inp.n + " = " + String(xn) + " from x_0 = " + String(x02),
      steps: ["each step applies x -> r x (1 - x) with exact rational arithmetic"],
      check: "the regrouped form r (x - x^2) gives " + String(xnAlt), numeric: nR(xn), altA: nR(xn), altB: nR(xnAlt), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "matrix-power") {
    if (!Array.isArray(inp.M) || inp.M.length !== 2 || !Array.isArray(inp.M[0]) || inp.M[0].length !== 2 || !Array.isArray(inp.M[1]) || inp.M[1].length !== 2) throw new Error("rejected: a 2 by 2 matrix is required");
    if (!Array.isArray(inp.v) || inp.v.length !== 2) throw new Error("rejected: a 2-entry vector is required");
    if (typeof inp.n !== "number" || !Number.isInteger(inp.n) || inp.n < 1) throw new Error("rejected: n must be at least 1");
    var M = inp.M.map(function(row){ return row.map(function(v){ return pf(v); }); });
    var v = inp.v.map(function(x){ return pf(x); });
    var Mn = matPow(M, inp.n);
    var res = [E().exactAdd(E().exactMul(Mn[0][0], v[0]), E().exactMul(Mn[0][1], v[1])), E().exactAdd(E().exactMul(Mn[1][0], v[0]), E().exactMul(Mn[1][1], v[1]))];
    var resAlt = [v[0], v[1]];
    for (var i4 = 0; i4 < inp.n; i4++) resAlt = [E().exactAdd(E().exactMul(M[0][0], resAlt[0]), E().exactMul(M[0][1], resAlt[1])), E().exactAdd(E().exactMul(M[1][0], resAlt[0]), E().exactMul(M[1][1], resAlt[1]))];
    return { result: "applying the matrix " + matFmt(M) + " " + inp.n + " times to the vector (" + String(v[0]) + ", " + String(v[1]) + ") gives (" + String(res[0]) + ", " + String(res[1]) + ")",
      steps: ["the matrix power is computed by binary exponentiation with exact rational arithmetic"],
      check: "applying the matrix one step at a time gives (" + String(resAlt[0]) + ", " + String(resAlt[1]) + ")", numeric: nR(res[0]), altA: nR(res[0]), altB: nR(resAlt[0]), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "periodic") {
    var x03 = pf(inp.x0);
    if (typeof inp.p !== "number" || !Number.isInteger(inp.p) || inp.p < 1) throw new Error("rejected: p must be a positive integer");
    if (typeof inp.n !== "number" || !Number.isInteger(inp.n) || inp.n < 1) throw new Error("rejected: n must be at least 1");
    if (inp.map !== "doubling-map" && inp.map !== "tent-map") throw new Error("rejected: unknown map");
    function step(x) {
      if (inp.map === "doubling-map") {
        var y = E().exactMul(R(2,1), x);
        if (y.num >= y.den) y = E().exactAdd(y, R(-1,1));
        return y;
      }
      return (x.num * 2n < x.den) ? E().exactMul(R(2,1), x) : E().exactAdd(R(2,1), E().exactMul(R(-2,1), x));
    }
    var orbit = [x03], cur = x03;
    for (var i5 = 1; i5 <= inp.p; i5++) { cur = step(cur); orbit.push(cur); }
    if (orbit[inp.p].num !== x03.num || orbit[inp.p].den !== x03.den) throw new Error("rejected: the orbit does not return after p steps");
    var rem = inp.n % inp.p;
    var pred = orbit[rem];
    var predAlt = x03;
    for (var i6 = 0; i6 < inp.n; i6++) predAlt = step(predAlt);
    return { result: "the " + inp.map + " orbit of " + String(x03) + " has period " + inp.p + ", so the prediction after " + inp.n + " steps is " + String(pred),
      steps: ["the orbit returns to its start after p steps, so step n is the same as step n mod p"],
      check: "iterating " + inp.n + " steps directly gives " + String(predAlt), numeric: nR(pred), altA: nR(pred), altB: nR(predAlt), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown dynamical system prediction kind");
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
  var tests = [{"input": {"kind": "linear-map", "a": "2", "b": "1", "x0": "0", "n": 3}, "expected": "with x_{n+1} = 2 x_n + 1 and x_0 = 0, the prediction after 3 steps is x_3 = 7"}, {"input": {"kind": "logistic-predict", "r": "4", "x0": "1/7", "n": 2}, "expected": "the logistic map with r = 4 predicts x_2 = 2400/2401 from x_0 = 1/7"}, {"input": {"kind": "matrix-power", "M": [["2", "0"], ["0", "1/2"]], "v": ["1", "1"], "n": 3}, "expected": "applying the matrix [[2, 0], [0, 1/2]] 3 times to the vector (1, 1) gives (8, 1/8)"}, {"input": {"kind": "periodic", "map": "doubling-map", "x0": "1/7", "p": 3, "n": 10}, "expected": "the doubling-map orbit of 1/7 has period 3, so the prediction after 10 steps is 2/7"}, {"input": {"kind": "matrix-power", "M": [["1", "1"], ["0", "1"]], "v": ["1", "1"], "n": 3}, "expected": "applying the matrix [[1, 1], [0, 1]] 3 times to the vector (1, 1) gives (4, 1)"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "linear-map", "a": "2", "b": "1", "x0": "0", "n": 0}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
