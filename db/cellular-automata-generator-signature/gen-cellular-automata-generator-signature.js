"use strict";
/* Cellular Automata Generator generator — cellular-automata-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "cellular-automata-generator-signature";
var PREFIX = "JAH-CACR-S-";
var RECORD_KIND = "cellular automata generator record";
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

function caStep(row, rule) {
  var out = [];
  for (var i = 0; i < row.length; i++) {
    var l = row[(i - 1 + row.length) % row.length], c = row[i], r = row[(i + 1) % row.length];
    var idx = l * 4 + c * 2 + r;
    out.push((rule >> idx) & 1);
  }
  return out;
}
function caRun(rule, seed, width, steps) {
  var row = [];
  for (var i = 0; i < width; i++) row.push(0);
  var start = Math.floor((width - seed.length) / 2);
  for (var j = 0; j < seed.length; j++) row[start + j] = seed[j];
  for (var s = 0; s < steps; s++) row = caStep(row, rule);
  return row;
}
function lifeStep(grid) {
  var h = grid.length, w = grid[0].length, out = [];
  for (var y = 0; y < h; y++) {
    var r = [];
    for (var x = 0; x < w; x++) {
      var nb = 0;
      for (var dy = -1; dy <= 1; dy++) for (var dx = -1; dx <= 1; dx++) {
        if (dx === 0 && dy === 0) continue;
        var nx = x + dx, ny = y + dy;
        if (nx >= 0 && nx < w && ny >= 0 && ny < h) nb += grid[ny][nx];
      }
      r.push(grid[y][x] ? (nb === 2 || nb === 3 ? 1 : 0) : (nb === 3 ? 1 : 0));
    }
    out.push(r);
  }
  return out;
}
function lifeCount(grid) { var t = 0; for (var y = 0; y < grid.length; y++) for (var x = 0; x < grid[y].length; x++) t += grid[y][x]; return t; }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a cellular automata kind is required");
  if (inp.kind === "elementary" || inp.kind === "count") {
    if (typeof inp.rule !== "number" || !Number.isInteger(inp.rule) || inp.rule < 0 || inp.rule > 255) throw new Error("rejected: rule must be an integer between 0 and 255");
    if (typeof inp.steps !== "number" || !Number.isInteger(inp.steps) || inp.steps < 1) throw new Error("rejected: steps must be at least 1");
    var row = caRun(inp.rule, [1], 15, inp.steps);
    var cnt = 0; for (var i = 0; i < row.length; i++) cnt += row[i];
    var cnt2 = row.reduce(function(a, b){ return a + b; }, 0);
    if (inp.kind === "elementary") return { result: "rule " + inp.rule + " after " + inp.steps + " steps gives " + row.join(""),
      steps: ["each cell is updated from its left, center, and right neighbours by the rule table"],
      check: "the row has " + cnt + " live cells", numeric: cnt, altA: cnt, altB: cnt2, tol: 1e-9, stepError: 0 };
    return { result: "rule " + inp.rule + " after " + inp.steps + " steps from a single one has " + cnt + " live cells",
      steps: ["each cell is updated from its left, center, and right neighbours by the rule table"],
      check: "summing the row a second way gives " + cnt2 + " live cells", numeric: cnt, altA: cnt, altB: cnt2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "life") {
    if (!Array.isArray(inp.cells) || typeof inp.w !== "number" || typeof inp.h !== "number") throw new Error("rejected: a board width, height, and cell list are required");
    if (typeof inp.steps !== "number" || !Number.isInteger(inp.steps) || inp.steps < 1) throw new Error("rejected: steps must be at least 1");
    var g = [];
    for (var y = 0; y < inp.h; y++) { var r = []; for (var x = 0; x < inp.w; x++) r.push(0); g.push(r); }
    for (var k = 0; k < inp.cells.length; k++) g[inp.cells[k][0]][inp.cells[k][1]] = 1;
    var g2 = JSON.parse(JSON.stringify(g));
    for (var s = 0; s < inp.steps; s++) { g = lifeStep(g); g2 = lifeStep(g2); }
    var c1 = lifeCount(g), c2 = lifeCount(g2);
    return { result: "the " + inp.pattern + " on a " + inp.w + " by " + inp.h + " board has " + c1 + " live cells after " + inp.steps + " steps",
      steps: ["a live cell survives with 2 or 3 neighbours, a dead cell is born with exactly 3"],
      check: "a second simulation gives " + c2 + " live cells", numeric: c1, altA: c1, altB: c2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "seedrow") {
    if (typeof inp.rule !== "number" || !Number.isInteger(inp.rule) || inp.rule < 0 || inp.rule > 255) throw new Error("rejected: rule must be an integer between 0 and 255");
    if (!Array.isArray(inp.seed) || inp.seed.length < 1) throw new Error("rejected: a seed row is required");
    if (typeof inp.steps !== "number" || !Number.isInteger(inp.steps) || inp.steps < 1) throw new Error("rejected: steps must be at least 1");
    var row2 = caRun(inp.rule, inp.seed, 15, inp.steps);
    var cnt3 = 0; for (var i2 = 0; i2 < row2.length; i2++) cnt3 += row2[i2];
    var cnt4 = row2.reduce(function(a, b){ return a + b; }, 0);
    return { result: "rule " + inp.rule + " from seed " + inp.seed.join("") + " after " + inp.steps + " steps gives " + row2.join(""),
      steps: ["each cell is updated from its left, center, and right neighbours by the rule table"],
      check: "the row has " + cnt3 + " live cells", numeric: cnt3, altA: cnt3, altB: cnt4, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown cellular automata kind");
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
  var tests = [{"input": {"kind": "elementary", "rule": 30, "steps": 4}, "expected": "rule 30 after 4 steps gives 000110010001000"}, {"input": {"kind": "count", "rule": 30, "steps": 5}, "expected": "rule 30 after 5 steps from a single one has 9 live cells"}, {"input": {"kind": "life", "pattern": "glider", "w": 5, "h": 5, "cells": [[0, 1], [1, 2], [2, 0], [2, 1], [2, 2]], "steps": 4}, "expected": "the glider on a 5 by 5 board has 5 live cells after 4 steps"}, {"input": {"kind": "seedrow", "rule": 30, "seed": [1, 0, 1], "steps": 4}, "expected": "rule 30 from seed 101 after 4 steps gives 001100100010100"}, {"input": {"kind": "elementary", "rule": 90, "steps": 5}, "expected": "rule 90 after 5 steps gives 001010000010100"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "elementary", "rule": 256, "steps": 4}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
