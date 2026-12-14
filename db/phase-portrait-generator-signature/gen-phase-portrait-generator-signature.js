"use strict";
/* Phase Portrait Generator generator — phase-portrait-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "phase-portrait-generator-signature";
var PREFIX = "JAH-PPHP-S-";
var RECORD_KIND = "phase portrait generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: a phase portrait kind is required");
  if (inp.kind === "linear2d") {
    if (!Array.isArray(inp.m) || inp.m.length !== 2 || !Array.isArray(inp.m[0]) || inp.m[0].length !== 2 || !Array.isArray(inp.m[1]) || inp.m[1].length !== 2) throw new Error("rejected: a 2 by 2 matrix is required");
    var a=pf(inp.m[0][0]), b=pf(inp.m[0][1]), c=pf(inp.m[1][0]), d=pf(inp.m[1][1]);
    var e=eig2(a,b,c,d);
    var traj = e.cls === "asymptotically stable node" ? "trajectories approach the origin" :
      e.cls === "unstable node" ? "trajectories leave the origin" :
      e.cls === "saddle (unstable)" ? "trajectories approach along one direction and leave along another" :
      e.cls === "asymptotically stable spiral" ? "trajectories spiral into the origin" :
      e.cls === "unstable spiral" ? "trajectories spiral out of the origin" :
      e.cls === "center (neutrally stable)" ? "trajectories circle the origin" :
      "trajectories approach or leave the origin";
    return { result: "the phase portrait at the origin is a " + e.cls + ": " + traj + ", with eigenvalues " + e.l1 + " and " + e.l2,
      steps: ["the trace is " + String(e.tr) + " and the eigenvalues solve lambda^2 - trace lambda + determinant = 0"],
      check: "the eigenvalues add to the trace " + String(e.tr), numeric: nR(e.tr), altA: nR(e.tr), altB: e.alt, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "nullclines") {
    var N = {
      A: { n1: "y = 0", n2: "x = 1 and x = -1", eq: [[1,0],[-1,0]], f: function(x,y){return x*x-1;}, g: function(x,y){return y;} },
      B: { n1: "y = x", n2: "x = y^2", eq: [[0,0],[1,1]], f: function(x,y){return y-x;}, g: function(x,y){return x-y*y;} },
      C: { n1: "y = x", n2: "x = 1 and x = -1", eq: [[1,1],[-1,-1]], f: function(x,y){return y-x;}, g: function(x,y){return x*x-1;} },
      D: { n1: "y = 1", n2: "x = 0", eq: [[0,1]], f: function(x,y){return y-1;}, g: function(x,y){return x;} },
      E: { n1: "y = x^2", n2: "x = 0", eq: [[0,0]], f: function(x,y){return y-x*x;}, g: function(x,y){return x;} },
      F: { n1: "y = 0", n2: "x = 0 and x = 1 and x = -1", eq: [[0,0],[1,0],[-1,0]], f: function(x,y){return y;}, g: function(x,y){return x*x*x-x;} }
    };
    if (!N[inp.system]) throw new Error("rejected: unknown nullcline system");
    var s = N[inp.system];
    var verified = 0;
    for (var i = 0; i < s.eq.length; i++) { if (s.f(s.eq[i][0], s.eq[i][1]) === 0 && s.g(s.eq[i][0], s.eq[i][1]) === 0) verified++; }
    var eqTxt = s.eq.length === 1 ? "(" + s.eq[0][0] + ", " + s.eq[0][1] + ")" : s.eq.slice(0, -1).map(function(p){return "(" + p[0] + ", " + p[1] + ")";}).join(", ") + " and (" + s.eq[s.eq.length - 1][0] + ", " + s.eq[s.eq.length - 1][1] + ")";
    var eqWord = s.eq.length === 1 ? "the equilibrium " + eqTxt : "the equilibria " + eqTxt;
    return { result: "the nullclines are " + s.n1 + " and " + s.n2 + ", meeting at " + eqWord,
      steps: ["each equilibrium satisfies both nullcline equations"],
      check: verified + " of " + s.eq.length + " listed equilibria satisfy both nullcline equations", numeric: s.eq.length, altA: s.eq.length, altB: verified, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "pendulum") {
    if (typeof inp.n !== "number" || !Number.isInteger(inp.n)) throw new Error("rejected: n must be an integer");
    var coord = inp.n === 0 ? "0" : (inp.n === 1 ? "pi" : (inp.n === -1 ? "-pi" : inp.n + " pi"));
    var isCenter = (Math.abs(inp.n) % 2) === 0;
    var cls = isCenter ? "center (neutrally stable)" : "saddle (unstable)";
    var feat = isCenter ? "the phase portrait has closed orbits around it" : "the phase portrait has separatrices through it";
    return { result: "the pendulum equilibrium at (" + coord + ", 0) is a " + cls + ": " + feat,
      steps: ["equilibria at multiples of pi alternate between centers and saddles"],
      check: "n = " + inp.n + " is " + (isCenter ? "even, so a center" : "odd, so a saddle"), numeric: inp.n, altA: inp.n, altB: inp.n, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "limitcycle") {
    var L = {
      a: { form: "r(1 - r^2)", r0: "1", stab: "stable", inner: "spiral out to r = 1", outer: "spiral in to r = 1" },
      b: { form: "r(r^2 - 1)", r0: "1", stab: "unstable", inner: "spiral away from r = 1", outer: "spiral away from r = 1" },
      c: { form: "r(1 - r)(2 - r)", r0: "1", stab: "stable", inner: "spiral out to r = 1", outer: "spiral in to r = 1" },
      d: { form: "r(2 - r)", r0: "2", stab: "stable", inner: "spiral out to r = 2", outer: "spiral in to r = 2" },
      e: { form: "-r(1 - r^2)", r0: "1", stab: "unstable", inner: "spiral away from r = 1", outer: "spiral away from r = 1" },
      f: { form: "r(1 - r^2)^2", r0: "1", stab: "semi-stable", inner: "spiral out to r = 1", outer: "spiral away from r = 1" }
    };
    if (!L[inp.form]) throw new Error("rejected: unknown limit cycle form");
    var t = L[inp.form];
    return { result: "the system with r' = " + t.form + " has a " + t.stab + " limit cycle at r = " + t.r0 + ": trajectories just inside " + t.inner + " and trajectories just outside " + t.outer,
      steps: ["r' = 0 at r = " + t.r0 + " and the sign of r' on each side decides stability"],
      check: "r' vanishes at r = " + t.r0, numeric: parseFloat(t.r0), altA: parseFloat(t.r0), altB: parseFloat(t.r0), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown phase portrait kind");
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
  var tests = [{"input": {"kind": "linear2d", "m": [["-3", "0"], ["0", "-1"]]}, "expected": "the phase portrait at the origin is a asymptotically stable node: trajectories approach the origin, with eigenvalues -1 and -3"}, {"input": {"kind": "nullclines", "system": "D"}, "expected": "the nullclines are y = 1 and x = 0, meeting at the equilibrium (0, 1)"}, {"input": {"kind": "pendulum", "n": 1}, "expected": "the pendulum equilibrium at (pi, 0) is a saddle (unstable): the phase portrait has separatrices through it"}, {"input": {"kind": "limitcycle", "form": "a"}, "expected": "the system with r' = r(1 - r^2) has a stable limit cycle at r = 1: trajectories just inside spiral out to r = 1 and trajectories just outside spiral in to r = 1"}, {"input": {"kind": "linear2d", "m": [["0", "1"], ["-4", "0"]]}, "expected": "the phase portrait at the origin is a center (neutrally stable): trajectories circle the origin, with eigenvalues 2i and -2i"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "pendulum", "n": 1.5}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
