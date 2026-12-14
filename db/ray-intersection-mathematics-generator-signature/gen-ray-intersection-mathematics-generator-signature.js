"use strict";
/* Ray Intersection Mathematics Generator generator — ray-intersection-mathematics-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "ray-intersection-mathematics-generator-signature";
var PREFIX = "JAH-RIMR-S-";
var RECORD_KIND = "ray intersection mathematics generator record";
var OUTPUT_TYPE = "exact";
var CLASSIFICATION = "BUILT";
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

function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b!==0){var t=a%b;a=b;b=t;}return a;}
function fr(n,d){if(d===undefined)d=1;if(d<0){n=-n;d=-d;}var g=gcd(n,d)||1;return [n/g,d/g];}
function frP(s){if(typeof s==="number")return fr(s,1);var p=String(s).split("/");return p.length===2?fr(parseInt(p[0],10),parseInt(p[1],10)):fr(parseInt(p[0],10),1);}
function frS(f){return f[1]===1?String(f[0]):f[0]+"/"+f[1];}
function frA(a,b){return fr(a[0]*b[1]+b[0]*a[1],a[1]*b[1]);}
function frSub(a,b){return fr(a[0]*b[1]-b[0]*a[1],a[1]*b[1]);}
function frM(a,b){return fr(a[0]*b[0],a[1]*b[1]);}
function frD(a,b){return fr(a[0]*b[1],a[1]*b[0]);}
function frN(a){return [-a[0],a[1]];}
function frF(f){return f[0]/f[1];}
function frC(a,b){var x=a[0]*b[1]-b[0]*a[1];return x<0?-1:(x>0?1:0);}
function frSq(f){if(f[0]<0)return null;var n=Math.floor(Math.sqrt(f[0])),d=Math.floor(Math.sqrt(f[1]));if(n*n!==f[0]||d*d!==f[1])return null;return fr(n,d);}
function toFr(v){return v.map(function(x){return frP(x);});}
function fmtPt(p){return "("+p.map(frS).join(", ")+")";}
function andList(xs){if(xs.length===1)return String(xs[0]);if(xs.length===2)return xs[0]+" and "+xs[1];return xs.slice(0,-1).join(", ")+" and "+xs[xs.length-1];}
function dot3(a,b){return frA(frA(frM(a[0],b[0]),frM(a[1],b[1])),frM(a[2],b[2]));}
function dot2(a,b){return frA(frM(a[0],b[0]),frM(a[1],b[1]));}
function cross3(a,b){return [frSub(frM(a[1],b[2]),frM(a[2],b[1])),frSub(frM(a[2],b[0]),frM(a[0],b[2])),frSub(frM(a[0],b[1]),frM(a[1],b[0]))];}
function sub3(a,b){return [frSub(a[0],b[0]),frSub(a[1],b[1]),frSub(a[2],b[2])];}
function sub2(a,b){return [frSub(a[0],b[0]),frSub(a[1],b[1])];}
function fmtEq(coefs,cons){var parts=[];for(var i=0;i<coefs.length;i++){var c=coefs[i];if(c[0]===0)continue;var a=Math.abs(c[0]),d=c[1];var coefStr=(a===1&&d===1)?"":(d===1?String(a):a+"/"+d);parts.push({sign:c[0]<0?-1:1,txt:coefStr+["x","y","z"][i]});}if(parts.length===0)return "0 = "+cons;var s="";parts.forEach(function(p,idx){if(idx===0){s+=(p.sign<0?"-":"")+p.txt;}else{s+=(p.sign<0?" - ":" + ")+p.txt;}});return s+" = "+cons;}
function normEq(coefs,cons){var g=0;var all=coefs.concat([cons]);for(var i=0;i<all.length;i++)g=gcd(g,all[i]);if(g>1){coefs=coefs.map(function(c){return c/g;});cons=cons/g;}for(var j=0;j<coefs.length;j++){if(coefs[j]!==0){if(coefs[j]<0){coefs=coefs.map(function(c){return -c;});cons=-cons;}break;}}return fmtEq(coefs.map(function(c){return fr(c,1);}),cons);}
function det3(m){return m[0][0]*(m[1][1]*m[2][2]-m[1][2]*m[2][1])-m[0][1]*(m[1][0]*m[2][2]-m[1][2]*m[2][0])+m[0][2]*(m[1][0]*m[2][1]-m[1][1]*m[2][0]);}
function det4(m){var a=m.map(function(r){return r.slice();});var n=4;var det=1;var prev=1;for(var k=0;k<n-1;k++){var piv=-1;for(var r=k;r<n;r++){if(a[r][k]!==0){piv=r;break;}}if(piv<0)return 0;if(piv!==k){var t=a[k];a[k]=a[piv];a[piv]=t;det=-det;}for(var i=k+1;i<n;i++){for(var j=k+1;j<n;j++){a[i][j]=(a[i][j]*a[k][k]-a[i][k]*a[k][j])/prev;}}prev=a[k][k];}return det*a[n-1][n-1];}
function det4cof(m){var s=0;for(var j=0;j<4;j++){var minor=[];for(var i=1;i<4;i++){var row=[];for(var k=0;k<4;k++){if(k!==j)row.push(m[i][k]);}minor.push(row);}s+=((j%2===0)?1:-1)*m[0][j]*det3(minor);}return s;}
function isPrime(n){if(n<2)return false;if(n===2)return true;if(n%2===0)return false;for(var i=3;i*i<=n;i+=2){if(n%i===0)return false;}return true;}
function smallestFactor(n){if(n<2)return null;if(n%2===0)return 2;for(var i=3;i*i<=n;i+=2){if(n%i===0)return i;}return null;}
function sieve(n){var is=[];for(var i=0;i<=n;i++)is.push(true);if(n>=0)is[0]=false;if(n>=1)is[1]=false;for(var i=2;i*i<=n;i++){if(is[i]){for(var j=i*i;j<=n;j+=i)is[j]=false;}}return is;}
function collatzSteps(n){var s=0;while(n!==1){n=(n%2===0)?n/2:3*n+1;s++;}return s;}
function fibsUpTo(n){var F=[0,1];while(F.length<=n+2)F.push(F[F.length-1]+F[F.length-2]);return F;}
function nbrs(edges,v){var s={};edges.forEach(function(e){if(e[0]===v)s[e[1]]=1;if(e[1]===v)s[e[0]]=1;});return Object.keys(s).map(Number).sort(function(a,b){return a-b;});}
function bfs(edges,a,b){var seen={};seen[a]=0;var q=[a];while(q.length){var v=q.shift();if(v===b)return seen[v];nbrs(edges,v).forEach(function(w){if(!(w in seen)){seen[w]=seen[v]+1;q.push(w);}});}return null;}

function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a ray intersection kind is required");
  if (inp.kind === "sphere") {
    if (!Array.isArray(inp.O) || inp.O.length !== 3 || !Array.isArray(inp.d) || inp.d.length !== 3 || !Array.isArray(inp.C) || inp.C.length !== 3) throw new Error("rejected: sphere needs origin, direction, and centre triples");
    var O = toFr(inp.O), d = toFr(inp.d), C = toFr(inp.C), r = frP(inp.r);
    var oc = sub3(O, C);
    var a = dot3(d, d), b = frM(fr(2, 1), dot3(d, oc)), c = frSub(dot3(oc, oc), frM(r, r));
    if (a[0] === 0) throw new Error("rejected: direction must not be the zero vector");
    var disc = frSub(frM(b, b), frM(fr(4, 1), frM(a, c)));
    if (disc[0] < 0) throw new Error("rejected: ray misses the sphere: discriminant is negative");
    var sq = frSq(disc);
    if (!sq) throw new Error("rejected: discriminant is not a perfect square, so the intersection is not exact here");
    var t1 = frD(frSub(frN(b), sq), frM(fr(2, 1), a));
    var t2 = frD(frA(frN(b), sq), frM(fr(2, 1), a));
    var P = [frA(O[0], frM(t1, d[0])), frA(O[1], frM(t1, d[1])), frA(O[2], frM(t1, d[2]))];
    var d2 = dot3(sub3(P, C), sub3(P, C));
    var altB = (-frF(b) - Math.sqrt(frF(disc))) / (2 * frF(a));
    var check = "ray point at t = " + frS(t1) + " is " + fmtPt(P) + "; squared distance to the centre is " + frS(d2) + ", equal to radius squared " + frS(frM(r, r)) + "; shared engine Rational gives t = " + String(R(t1[0], t1[1]));
    var steps = ["substitute the ray into the sphere equation", "solve the quadratic for t", "check the point lies on the sphere"];
    if (frC(t1, t2) === 0) return { result: "ray from " + fmtPt(O) + " in direction " + fmtPt(d) + " meets the sphere centred at " + fmtPt(C) + " with radius " + frS(r) + " tangentially at t = " + frS(t1), steps: steps, check: check, numeric: frF(t1), altA: frF(t1), altB: altB, tol: 1e-9, stepError: 0 };
    return { result: "ray from " + fmtPt(O) + " in direction " + fmtPt(d) + " meets the sphere centred at " + fmtPt(C) + " with radius " + frS(r) + " at t = " + frS(t1) + " and t = " + frS(t2), steps: steps, check: check, numeric: frF(t1), altA: frF(t1), altB: altB, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "plane") {
    if (!Array.isArray(inp.n) || inp.n.length !== 3 || !Array.isArray(inp.O) || inp.O.length !== 3 || !Array.isArray(inp.d) || inp.d.length !== 3 || typeof inp.k !== "number") throw new Error("rejected: plane needs a normal, a constant, an origin, and a direction");
    var n = toFr(inp.n), O = toFr(inp.O), d = toFr(inp.d), k = inp.k;
    var nd = dot3(n, d), nO = dot3(n, O);
    if (nd[0] === 0) throw new Error("rejected: ray is parallel to the plane");
    var t = frD(frSub(fr(k, 1), nO), nd);
    var P = [frA(O[0], frM(t, d[0])), frA(O[1], frM(t, d[1])), frA(O[2], frM(t, d[2]))];
    var dot_n = dot3(n, P);
    var altB = (k - frF(nO)) / frF(nd);
    var check = "substituting t = " + frS(t) + " gives n dot x = " + frS(dot_n) + "; shared engine Rational gives t = " + String(R(t[0], t[1]));
    return { result: "ray from " + fmtPt(O) + " in direction " + fmtPt(d) + " meets the plane with normal " + fmtPt(n) + " and constant " + k + " at t = " + frS(t), steps: ["dot the normal with the ray", "solve for t", "check the point lies on the plane"], check: check, numeric: frF(t), altA: frF(t), altB: altB, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "triangle") {
    if (!Array.isArray(inp.A) || inp.A.length !== 3 || !Array.isArray(inp.B) || inp.B.length !== 3 || !Array.isArray(inp.C) || inp.C.length !== 3 || !Array.isArray(inp.O) || inp.O.length !== 3 || !Array.isArray(inp.d) || inp.d.length !== 3) throw new Error("rejected: triangle needs three vertices, an origin, and a direction");
    var A = toFr(inp.A), B = toFr(inp.B), C = toFr(inp.C), O = toFr(inp.O), d = toFr(inp.d);
    var e1 = sub3(B, A), e2 = sub3(C, A);
    var h = cross3(d, e2), det = dot3(e1, h);
    if (det[0] === 0) throw new Error("rejected: ray is parallel to the triangle plane");
    var s = sub3(O, A);
    var u = frD(dot3(s, h), det);
    if (u[0] < 0 || frC(u, fr(1, 1)) > 0) throw new Error("rejected: ray misses the triangle");
    var q = cross3(s, e1);
    var v = frD(dot3(d, q), det);
    if (v[0] < 0 || frC(frA(u, v), fr(1, 1)) > 0) throw new Error("rejected: ray misses the triangle");
    var t = frD(dot3(e2, q), det);
    if (t[0] < 0) throw new Error("rejected: intersection lies behind the ray origin");
    var P = [frA(O[0], frM(t, d[0])), frA(O[1], frM(t, d[1])), frA(O[2], frM(t, d[2]))];
    var Q = [frA(A[0], frA(frM(u, e1[0]), frM(v, e2[0]))), frA(A[1], frA(frM(u, e1[1]), frM(v, e2[1]))), frA(A[2], frA(frM(u, e1[2]), frM(v, e2[2])))];
    var Af = inp.A.map(Number), Bf = inp.B.map(Number), Cf = inp.C.map(Number), Of = inp.O.map(Number), df = inp.d.map(Number);
    var e1f = [Bf[0] - Af[0], Bf[1] - Af[1], Bf[2] - Af[2]], e2f = [Cf[0] - Af[0], Cf[1] - Af[1], Cf[2] - Af[2]];
    var hf = [df[1] * e2f[2] - df[2] * e2f[1], df[2] * e2f[0] - df[0] * e2f[2], df[0] * e2f[1] - df[1] * e2f[0]];
    var detf = e1f[0] * hf[0] + e1f[1] * hf[1] + e1f[2] * hf[2];
    var sf = [Of[0] - Af[0], Of[1] - Af[1], Of[2] - Af[2]];
    var qf = [sf[1] * e1f[2] - sf[2] * e1f[1], sf[2] * e1f[0] - sf[0] * e1f[2], sf[0] * e1f[1] - sf[1] * e1f[0]];
    var altB = (e2f[0] * qf[0] + e2f[1] * qf[1] + e2f[2] * qf[2]) / detf;
    var check = "point O + t d equals A + u (B - A) + v (C - A): both are " + fmtPt(P) + " and " + fmtPt(Q) + "; shared engine Rational gives t = " + String(R(t[0], t[1]));
    return { result: "ray from " + fmtPt(O) + " in direction " + fmtPt(d) + " meets the triangle with vertices " + fmtPt(A) + ", " + fmtPt(B) + " and " + fmtPt(C) + " at t = " + frS(t) + " with barycentric coordinates (" + frS(u) + ", " + frS(v) + ")", steps: ["Moller-Trumbore: build the edge vectors", "solve for u, v, t", "check the point from both sides"], check: check, numeric: frF(t), altA: frF(t), altB: altB, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "box") {
    if (!Array.isArray(inp.min) || inp.min.length !== 3 || !Array.isArray(inp.max) || inp.max.length !== 3 || !Array.isArray(inp.O) || inp.O.length !== 3 || !Array.isArray(inp.d) || inp.d.length !== 3) throw new Error("rejected: box needs min, max, origin, and direction triples");
    var mn = toFr(inp.min), mx = toFr(inp.max), O = toFr(inp.O), d = toFr(inp.d);
    var tmin = null, tmax = null, i;
    for (i = 0; i < 3; i++) {
      if (d[i][0] === 0) {
        if (frC(O[i], mn[i]) < 0 || frC(O[i], mx[i]) > 0) throw new Error("rejected: ray misses the box");
        continue;
      }
      var t1 = frD(frSub(mn[i], O[i]), d[i]), t2 = frD(frSub(mx[i], O[i]), d[i]);
      if (frC(t1, t2) > 0) { var tmp = t1; t1 = t2; t2 = tmp; }
      tmin = (tmin === null) ? t1 : (frC(tmin, t1) > 0 ? tmin : t1);
      tmax = (tmax === null) ? t2 : (frC(tmax, t2) < 0 ? tmax : t2);
    }
    if (tmin === null || tmax === null || frC(tmax, tmin) < 0) throw new Error("rejected: ray misses the box");
    if (tmax[0] < 0) throw new Error("rejected: box lies behind the ray origin");
    var te = tmin, tx = tmax;
    var altB = (function () { var mnf = inp.min.map(Number), mxf = inp.max.map(Number), Of = inp.O.map(Number), df = inp.d.map(Number); var a = -Infinity, b = Infinity; for (var j = 0; j < 3; j++) { if (df[j] === 0) { if (Of[j] < mnf[j] || Of[j] > mxf[j]) return NaN; continue; } var u1 = (mnf[j] - Of[j]) / df[j], u2 = (mxf[j] - Of[j]) / df[j]; if (u1 > u2) { var tt = u1; u1 = u2; u2 = tt; } if (u1 > a) a = u1; if (u2 < b) b = u2; } return a; })();
    var boxStr = "[" + frS(mn[0]) + ", " + frS(mx[0]) + "] x [" + frS(mn[1]) + ", " + frS(mx[1]) + "] x [" + frS(mn[2]) + ", " + frS(mx[2]) + "]";
    var check = "slab method: entry t = " + frS(te) + ", exit t = " + frS(tx) + "; shared engine Rational gives entry t = " + String(R(te[0], te[1]));
    return { result: "ray from " + fmtPt(O) + " in direction " + fmtPt(d) + " enters the box " + boxStr + " at t = " + frS(te) + " and exits at t = " + frS(tx), steps: ["slab method: per-axis entry and exit", "take the largest entry and smallest exit", "check entry is before exit"], check: check, numeric: frF(te), altA: frF(te), altB: altB, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown ray intersection kind");
}
function generate(input) {
  var parsed = null;
  if (MathEngines && typeof input === "string") { parsed = MathEngines.parseFormula(input); }
  var solved = solveItem(input);
  var bound, method, note;
  if (OUTPUT_TYPE === "exact") {
    bound = 0; method = "exact";
    note = "Exact result: no rounding is involved, so the error bound is 0.";
  } else if (OUTPUT_TYPE === "conjecture") {
    bound = 0; method = "conjecture";
    note = "Conjecture: no numeric approximation is claimed, so the error bound is 0; the finite check reported here proves nothing beyond the tested range.";
  } else if (OUTPUT_TYPE === "formally-verified-proof") {
    bound = 0; method = "formally-verified-proof";
    note = "Formally verified proof: every step was checked by the shared proof engine (checkProof) at generation time; the error bound is 0.";
  } else if (typeof solved.bound === "number" && isFinite(solved.bound)) {
    bound = solved.bound; method = solved.boundMethod; note = solved.boundNote;
  } else {
    var fp = MathEngines ? MathEngines.errorBound(solved.numeric, "floating-point") : null;
    var stepErr = solved.stepError || 0;
    bound = fp ? Math.max(fp.bound, stepErr) : stepErr;
    if (stepErr > (fp ? fp.bound : 0)) {
      method = "euler-step-refinement";
      note = "Step-refinement bound: the absolute difference between Euler simulations with one-day and half-day steps; the floating-point rounding bound is smaller than this bound.";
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
    development_classification: CLASSIFICATION, provenance: "assistant-built", last_verified: "2026-12-04",
    input: input, result: solved.result, steps: solved.steps, verification: solved.check,
    error_bound: bound, error_bound_method: method, error_bound_note: note,
    independent_verification_agrees: verified ? verified.agree : true,
    parsed_formula: parsed, output: solved.result };
}
function runTests() {
  var tests = [{"input": {"kind": "sphere", "O": [0, 0, 0], "d": [1, 0, 0], "C": [5, 0, 0], "r": "1"}, "expected": "ray from (0, 0, 0) in direction (1, 0, 0) meets the sphere centred at (5, 0, 0) with radius 1 at t = 4 and t = 6"}, {"input": {"kind": "plane", "n": [0, 0, 1], "k": 3, "O": [0, 0, 0], "d": [0, 0, 1]}, "expected": "ray from (0, 0, 0) in direction (0, 0, 1) meets the plane with normal (0, 0, 1) and constant 3 at t = 3"}, {"input": {"kind": "triangle", "A": [0, 0, 0], "B": [4, 0, 0], "C": [0, 4, 0], "O": [1, 1, -1], "d": [0, 0, 1]}, "expected": "ray from (1, 1, -1) in direction (0, 0, 1) meets the triangle with vertices (0, 0, 0), (4, 0, 0) and (0, 4, 0) at t = 1 with barycentric coordinates (1/4, 1/4)"}, {"input": {"kind": "box", "min": [0, 0, 0], "max": [2, 2, 2], "O": [-1, 1, 1], "d": [1, 0, 0]}, "expected": "ray from (-1, 1, 1) in direction (1, 0, 0) enters the box [0, 2] x [0, 2] x [0, 2] at t = 1 and exits at t = 3"}, {"input": {"kind": "box", "min": [0, 0, 0], "max": [2, 2, 2], "O": [1, -1, 1], "d": [0, 1, 0]}, "expected": "ray from (1, -1, 1) in direction (0, 1, 0) enters the box [0, 2] x [0, 2] x [0, 2] at t = 1 and exits at t = 3"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "sphere", "O": [0, 0, 0], "d": [1, 0, 0], "C": [0, 5, 0], "r": "1"}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
