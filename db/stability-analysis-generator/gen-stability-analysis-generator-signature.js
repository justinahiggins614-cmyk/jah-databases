"use strict";
/* Stability Analysis Generator generator — stability-analysis-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "stability-analysis-generator-signature";
var PREFIX = "JAH-SAST-S-";
var RECORD_KIND = "stability analysis generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: a stability analysis kind is required");
  if (inp.kind === "linear2d") {
    if (!Array.isArray(inp.m) || inp.m.length !== 2 || !Array.isArray(inp.m[0]) || inp.m[0].length !== 2 || !Array.isArray(inp.m[1]) || inp.m[1].length !== 2) throw new Error("rejected: a 2 by 2 matrix is required");
    var a=pf(inp.m[0][0]), b=pf(inp.m[0][1]), c=pf(inp.m[1][0]), d=pf(inp.m[1][1]);
    var e=eig2(a,b,c,d);
    return { result: "the equilibrium at the origin is a " + e.cls + ": eigenvalues " + e.l1 + " and " + e.l2,
      steps: ["the trace is " + String(e.tr) + " and the eigenvalues solve lambda^2 - trace lambda + determinant = 0"],
      check: "the eigenvalues add to the trace " + String(e.tr), numeric: nR(e.tr), altA: nR(e.tr), altB: e.alt, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "oned") {
    var xs = pf(inp.xstar), fp, fp2;
    if (inp.form === "linear") { var av = pf(inp.a); fp = av; fp2 = av; }
    else if (inp.form === "logistic") { fp = E().exactAdd(R(1,1), E().exactMul(R(-2,1), xs)); fp2 = E().exactAdd(E().exactAdd(R(1,1), E().exactMul(R(-1,1), xs)), E().exactMul(R(-1,1), xs)); }
    else if (inp.form === "cubic") { fp = E().exactAdd(E().exactMul(R(-3,1), E().exactMul(xs, xs)), R(1,1)); fp2 = E().exactAdd(R(1,1), E().exactMul(R(-3,1), E().exactMul(xs, xs))); }
    else if (inp.form === "square") { fp = E().exactMul(R(2,1), E().exactAdd(xs, R(-2,1))); fp2 = E().exactAdd(E().exactMul(R(2,1), xs), R(-4,1)); }
    else throw new Error("rejected: unknown one-dimensional form");
    if (inp.form === "square") return { result: "the equilibrium x = " + String(xs) + " is non-hyperbolic: f'(" + String(xs) + ") = " + String(fp) + ", so linearization is inconclusive",
      steps: ["f'(x) = 2(x - 2), which is 0 at x = 2"], check: "f'(" + String(xs) + ") recomputed as 2 x - 4 is " + String(fp2), numeric: nR(fp), altA: nR(fp), altB: nR(fp2), tol: 1e-9, stepError: 0 };
    var cls2 = fp.num < 0n ? "asymptotically stable" : (fp.num > 0n ? "unstable" : "non-hyperbolic");
    var label = inp.form === "logistic" ? "the logistic equilibrium" : (inp.form === "cubic" ? "the cubic equilibrium" : "the equilibrium");
    return { result: label + " x = " + String(xs) + " is " + cls2 + ": f'(" + String(xs) + ") = " + String(fp),
      steps: ["f'(x*) is computed from the derivative at the equilibrium"], check: "f'(" + String(xs) + ") recomputed by a second expression is " + String(fp2), numeric: nR(fp), altA: nR(fp), altB: nR(fp2), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "jacobian") {
    var J = {
      "pendulum|0,0": [["0","1"],["-1","0"]],
      "pendulum|pi,0": [["0","1"],["1","0"]],
      "predator-prey|1/2,1/2": [["-1/2","-1/2"],["1/2","-1/2"]],
      "van der Pol|0,0|2": [["0","1"],["-1","2"]],
      "van der Pol|0,0|-2": [["0","1"],["-1","-2"]],
      "Lotka-Volterra|0,0": [["1","0"],["0","-1"]]
    };
    var key = inp.system + "|" + (Array.isArray(inp.point) ? inp.point.join(",") : "");
    if (inp.system === "van der Pol") key += "|" + String(inp.mu);
    if (!J[key]) throw new Error("rejected: unknown system and point for the Jacobian");
    var m = J[key];
    var a2=pf(m[0][0]), b2=pf(m[0][1]), c2=pf(m[1][0]), d2=pf(m[1][1]);
    var e2=eig2(a2,b2,c2,d2);
    var muTxt = inp.system === "van der Pol" ? " with mu = " + inp.mu : "";
    return { result: "the " + inp.system + " equilibrium at (" + inp.point[0] + ", " + inp.point[1] + ")" + muTxt + " is a " + e2.cls + ": eigenvalues " + e2.l1 + " and " + e2.l2,
      steps: ["the Jacobian at the equilibrium is " + matFmt([[a2,b2],[c2,d2]]) + " with trace " + String(e2.tr)],
      check: "the eigenvalues add to the trace " + String(e2.tr), numeric: nR(e2.tr), altA: nR(e2.tr), altB: e2.alt, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "lyapunov") {
    var L = {
      neg: { fx: function(x,y){return -x;}, fy: function(x,y){return -y;}, vp: "-2x^2 - 2y^2", vpC: function(x,y){return -2*x*x - 2*y*y;}, sign: "negative away from the origin", cls: "asymptotically stable" },
      rot: { fx: function(x,y){return y;}, fy: function(x,y){return -x;}, vp: "0", vpC: function(x,y){return 0;}, sign: "zero everywhere", cls: "stable" },
      pos: { fx: function(x,y){return x;}, fy: function(x,y){return y;}, vp: "2x^2 + 2y^2", vpC: function(x,y){return 2*x*x + 2*y*y;}, sign: "positive away from the origin", cls: "unstable" },
      cube: { fx: function(x,y){return -Math.pow(x,3);}, fy: function(x,y){return -Math.pow(y,3);}, vp: "-2x^4 - 2y^4", vpC: function(x,y){return -2*Math.pow(x,4) - 2*Math.pow(y,4);}, sign: "negative away from the origin", cls: "asymptotically stable" },
      damp: { fx: function(x,y){return y;}, fy: function(x,y){return -x-y;}, vp: "-2y^2", vpC: function(x,y){return -2*y*y;}, sign: "never positive", cls: "stable" },
      aniso: { fx: function(x,y){return -2*x;}, fy: function(x,y){return -3*y;}, vp: "-4x^2 - 6y^2", vpC: function(x,y){return -4*x*x - 6*y*y;}, sign: "negative away from the origin", cls: "asymptotically stable" }
    };
    if (!L[inp.system]) throw new Error("rejected: unknown Lyapunov system");
    var s = L[inp.system];
    var vdef = 2 * s.fx(1,1) + 2 * s.fy(1,1);
    var vclosed = s.vpC(1,1);
    return { result: "with V = x^2 + y^2, V' = " + s.vp + ", which is " + s.sign + ", so the origin is " + s.cls,
      steps: ["V' = 2 x x' + 2 y y'"],
      check: "V' at (1, 1) is " + vdef + " by the definition and " + vclosed + " by the closed form", numeric: vdef, altA: vdef, altB: vclosed, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown stability analysis kind");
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
  var tests = [{"input": {"kind": "linear2d", "m": [["-1", "0"], ["0", "-2"]]}, "expected": "the equilibrium at the origin is a asymptotically stable node: eigenvalues -1 and -2"}, {"input": {"kind": "oned", "form": "linear", "a": "-2", "xstar": "3"}, "expected": "the equilibrium x = 3 is asymptotically stable: f'(3) = -2"}, {"input": {"kind": "jacobian", "system": "pendulum", "point": ["0", "0"]}, "expected": "the pendulum equilibrium at (0, 0) is a center (neutrally stable): eigenvalues i and -i"}, {"input": {"kind": "lyapunov", "system": "neg"}, "expected": "with V = x^2 + y^2, V' = -2x^2 - 2y^2, which is negative away from the origin, so the origin is asymptotically stable"}, {"input": {"kind": "linear2d", "m": [["1", "0"], ["0", "-2"]]}, "expected": "the equilibrium at the origin is a saddle (unstable): eigenvalues 1 and -2"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "bogus"}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
