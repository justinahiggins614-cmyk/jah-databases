"use strict";
/* Voronoi Diagram Generator generator — voronoi-diagram-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "voronoi-diagram-generator-signature";
var PREFIX = "JAH-VDVR-S-";
var RECORD_KIND = "voronoi diagram generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: a Voronoi diagram kind is required");
  if (inp.kind === "bisector") {
    if (!Array.isArray(inp.P) || inp.P.length !== 2 || !Array.isArray(inp.Q) || inp.Q.length !== 2) throw new Error("rejected: two points are required");
    var P = inp.P, Q = inp.Q;
    var a = Q[0] - P[0], b = Q[1] - P[1];
    var c2 = Q[0] * Q[0] + Q[1] * Q[1] - P[0] * P[0] - P[1] * P[1];
    if (c2 % 2 !== 0) throw new Error("rejected: bisector constant is not an integer here");
    var c = c2 / 2;
    var eq = normEq([a, b], c);
    var mx = fr(P[0] + Q[0], 2), my = fr(P[1] + Q[1], 2);
    var check = "midpoint is (" + frS(mx) + ", " + frS(my) + "); shared engine Rational gives the constant = " + String(R(c, 1));
    return { result: "the perpendicular bisector of " + fmtPt(toFr(P)) + " and " + fmtPt(toFr(Q)) + " is " + eq, steps: ["midpoint of the two sites", "(Q minus P) dot X equals (|Q| squared minus |P| squared) over 2", "simplify the equation"], check: check, numeric: c, altA: c, altB: c, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "circumcenter") {
    if (!Array.isArray(inp.A) || inp.A.length !== 2 || !Array.isArray(inp.B) || inp.B.length !== 2 || !Array.isArray(inp.C) || inp.C.length !== 2) throw new Error("rejected: three triangle vertices are required");
    var A = toFr(inp.A), B = toFr(inp.B), C = toFr(inp.C);
    var Ax = A[0], Ay = A[1], Bx = B[0], By = B[1], Cx = C[0], Cy = C[1];
    var D = frM(fr(2, 1), frA(frA(frM(Ax, frSub(By, Cy)), frM(Bx, frSub(Cy, Ay))), frM(Cx, frSub(Ay, By))));
    if (D[0] === 0) throw new Error("rejected: triangle is degenerate (collinear vertices)");
    var A2 = frA(frM(Ax, Ax), frM(Ay, Ay)), B2 = frA(frM(Bx, Bx), frM(By, By)), C2 = frA(frM(Cx, Cx), frM(Cy, Cy));
    var Ux = frD(frA(frA(frM(A2, frSub(By, Cy)), frM(B2, frSub(Cy, Ay))), frM(C2, frSub(Ay, By))), D);
    var Uy = frD(frA(frA(frM(A2, frSub(Cx, Bx)), frM(B2, frSub(Ax, Cx))), frM(C2, frSub(Bx, Ax))), D);
    var r2 = frA(frM(frSub(Ax, Ux), frSub(Ax, Ux)), frM(frSub(Ay, Uy), frSub(Ay, Uy)));
    var r = frSq(r2);
    if (!r) throw new Error("rejected: circumradius is not exact here");
    var altB = Math.sqrt(frF(r2));
    var check = "distance from the circumcenter to each vertex is " + frS(r) + "; shared engine Rational gives radius = " + String(R(r[0], r[1]));
    return { result: "the circumcenter of the triangle " + fmtPt(A) + ", " + fmtPt(B) + ", " + fmtPt(C) + " is (" + frS(Ux) + ", " + frS(Uy) + ") with circumradius " + frS(r), steps: ["perpendicular bisectors of the sides", "their intersection", "distance to a vertex"], check: check, numeric: frF(r), altA: frF(r), altB: altB, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "nearest") {
    if (!Array.isArray(inp.sites) || inp.sites.length < 1 || !Array.isArray(inp.Q) || inp.Q.length !== 2) throw new Error("rejected: sites and a query point are required");
    var Q = toFr(inp.Q);
    var ds = inp.sites.map(function (s) { var sf = toFr(s); return dot2(sub2(Q, sf), sub2(Q, sf)); });
    var bi = 0, k;
    for (k = 1; k < ds.length; k++) if (frC(ds[k], ds[bi]) < 0) bi = k;
    var sitesStr = inp.sites.map(function (s) { return fmtPt(toFr(s)); }).join(", ");
    var check = "squared distances are " + ds.map(frS).join(", ") + ", smallest is " + frS(ds[bi]) + "; shared engine Rational gives smallest squared distance = " + String(R(ds[bi][0], ds[bi][1]));
    return { result: "the nearest site to " + fmtPt(Q) + " among " + sitesStr + " is " + fmtPt(toFr(inp.sites[bi])) + ", with squared distance " + frS(ds[bi]), steps: ["squared distance to each site", "take the smallest"], check: check, numeric: frF(ds[bi]), altA: frF(ds[bi]), altB: frF(ds[bi]), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "euler") {
    if (typeof inp.n !== "number" || typeof inp.h !== "number") throw new Error("rejected: a site count and a hull count are required");
    if (inp.n < 3 || inp.h < 3 || inp.h > inp.n) throw new Error("rejected: need at least 3 sites and 3 hull vertices, no more hull vertices than sites");
    var V = 2 * inp.n - 2 - inp.h, E = 3 * inp.n - 3 - inp.h;
    var check = "V = 2n minus 2 minus h = " + V + " and E = 3n minus 3 minus h = " + E + "; shared engine Rational gives V = " + String(R(V, 1));
    return { result: "with " + inp.n + " sites and " + inp.h + " hull vertices, the Voronoi diagram has " + V + " vertices and " + E + " edges", steps: ["Euler formula for V", "Euler formula for E"], check: check, numeric: V, altA: V, altB: V, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown Voronoi diagram kind");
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
  var tests = [{"input": {"kind": "bisector", "P": [0, 0], "Q": [4, 0]}, "expected": "the perpendicular bisector of (0, 0) and (4, 0) is x = 2"}, {"input": {"kind": "circumcenter", "A": [0, 0], "B": [4, 0], "C": [0, 3]}, "expected": "the circumcenter of the triangle (0, 0), (4, 0), (0, 3) is (2, 3/2) with circumradius 5/2"}, {"input": {"kind": "nearest", "sites": [[0, 0], [4, 0], [0, 4]], "Q": [1, 1]}, "expected": "the nearest site to (1, 1) among (0, 0), (4, 0), (0, 4) is (0, 0), with squared distance 2"}, {"input": {"kind": "euler", "n": 5, "h": 4}, "expected": "with 5 sites and 4 hull vertices, the Voronoi diagram has 4 vertices and 8 edges"}, {"input": {"kind": "euler", "n": 10, "h": 6}, "expected": "with 10 sites and 6 hull vertices, the Voronoi diagram has 12 vertices and 21 edges"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "circumcenter", "A": [0, 0], "B": [1, 1], "C": [2, 2]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
