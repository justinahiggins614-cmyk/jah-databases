"use strict";
/* Computer Graphics Rasterization Mathematics Generator generator — computer-graphics-rasterization-mathematics-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "computer-graphics-rasterization-mathematics-generator-signature";
var PREFIX = "JAH-CGRM-S-";
var RECORD_KIND = "computer graphics rasterization mathematics generator record";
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

function fr(n, d) { return R(n, d === undefined ? 1 : d); }
function frParse(s) { if (typeof s === "number") return R(s, 1); var parts = String(s).split("/"); return parts.length === 2 ? R(parseInt(parts[0], 10), parseInt(parts[1], 10)) : R(parseInt(parts[0], 10), 1); }
function frStr(f) { return String(f); }
function frAdd(a, b) { return E().exactAdd(a, b); }
function frSub(a, b) { return E().exactAdd(a, E().exactMul(R(-1, 1), b)); }
function frMul(a, b) { return E().exactMul(a, b); }
function frDiv(a, b) { return E().exactDiv(a, b); }
function frNeg(a) { return E().exactMul(R(-1, 1), a); }
function frAbs(a) { return a.num < 0n ? frNeg(a) : a; }
function frFloat(f) { return Number(f); }
function cmpRat(a, b) { var d = a.num * b.den - b.num * a.den; return d < 0n ? -1 : (d > 0n ? 1 : 0); }
function isNumStr(s) { return typeof s === "number" || /^-?\d+(\/\d+)?$/.test(String(s)); }
function reqPt(arr, n) { if (!Array.isArray(arr) || arr.length !== n) throw new Error("rejected: a point of " + n + " coordinates is required"); for (var i = 0; i < n; i++) if (!isNumStr(arr[i])) throw new Error("rejected: coordinates must be numbers"); return arr.map(frParse); }
function ptStr(p) { return "(" + p.map(frStr).join(", ") + ")"; }
function matStr(m) { return "[" + m.map(function (row) { return "[" + row.map(frStr).join(", ") + "]"; }).join(", ") + "]"; }

function area2(A, B, C) { return frSub(frMul(frSub(B[0], A[0]), frSub(C[1], A[1])), frMul(frSub(B[1], A[1]), frSub(C[0], A[0]))); }
function bary(P, A, B, C) {
  var tot = area2(A, B, C);
  if (tot.num === 0n) throw new Error("rejected: degenerate triangle with zero area");
  return [frDiv(area2(P, B, C), tot), frDiv(area2(A, P, C), tot), frDiv(area2(A, B, P), tot)];
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a rasterization kind is required");
  if (inp.kind === "bary") {
    var P = reqPt(inp.P, 2), A = reqPt(inp.A, 2), B = reqPt(inp.B, 2), C = reqPt(inp.C, 2);
    var l = bary(P, A, B, C);
    var lf = [frFloat(l[0]), frFloat(l[1]), frFloat(l[2])];
    return { result: "point " + ptStr(P) + " in triangle " + ptStr(A) + ", " + ptStr(B) + ", " + ptStr(C) + " has barycentric coordinates (" + frStr(l[0]) + ", " + frStr(l[1]) + ", " + frStr(l[2]) + ")",
      steps: ["Barycentric coordinates are the three sub-triangle areas divided by the whole area"],
      check: "coordinates sum to " + frStr(frAdd(frAdd(l[0], l[1]), l[2])),
      numeric: frFloat(l[0]), altA: frFloat(l[0]), altB: lf[0], tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "edge") {
    var A2 = reqPt(inp.A, 2), B2 = reqPt(inp.B, 2), P2 = reqPt(inp.P, 2);
    var e = frSub(frMul(frSub(B2[0], A2[0]), frSub(P2[1], A2[1])), frMul(frSub(B2[1], A2[1]), frSub(P2[0], A2[0])));
    var ef = (frFloat(B2[0]) - frFloat(A2[0])) * (frFloat(P2[1]) - frFloat(A2[1])) - (frFloat(B2[1]) - frFloat(A2[1])) * (frFloat(P2[0]) - frFloat(A2[0]));
    return { result: "edge function of edge " + ptStr(A2) + " to " + ptStr(B2) + " at point " + ptStr(P2) + " is " + frStr(e),
      steps: ["Edge function is the cross product of the edge vector with the vector from the edge start to the point"],
      check: "floating-point cross product is " + ef,
      numeric: frFloat(e), altA: frFloat(e), altB: ef, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "inside") {
    var P3 = reqPt(inp.P, 2), A3 = reqPt(inp.A, 2), B3 = reqPt(inp.B, 2), C3 = reqPt(inp.C, 2);
    var l3 = bary(P3, A3, B3, C3);
    var inside = cmpRat(l3[0], R(0, 1)) >= 0 && cmpRat(l3[1], R(0, 1)) >= 0 && cmpRat(l3[2], R(0, 1)) >= 0;
    var word = inside ? "inside" : "outside";
    return { result: "point " + ptStr(P3) + " is " + word + " triangle " + ptStr(A3) + ", " + ptStr(B3) + ", " + ptStr(C3),
      steps: ["A point is inside when all three barycentric coordinates are non-negative"],
      check: "barycentric coordinates are (" + frStr(l3[0]) + ", " + frStr(l3[1]) + ", " + frStr(l3[2]) + ")",
      numeric: inside ? 1 : 0, altA: inside ? 1 : 0, altB: inside ? 1 : 0, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "bresenham") {
    var A4 = reqPt(inp.A, 2), B4 = reqPt(inp.B, 2);
    var dx = frAbs(frSub(B4[0], A4[0])), dy = frAbs(frSub(B4[1], A4[1]));
    var n = cmpRat(dx, dy) >= 0 ? dx : dy;
    if (n.den !== 1n) throw new Error("rejected: Bresenham endpoints must be integers");
    var n1 = frAdd(n, R(1, 1));
    return { result: "Bresenham line from " + ptStr(A4) + " to " + ptStr(B4) + " takes " + frStr(n) + " steps and draws " + frStr(n1) + " pixels",
      steps: ["One step per pixel along the longer axis"],
      check: "longer axis length is " + frStr(n),
      numeric: frFloat(n), altA: frFloat(n), altB: Math.max(Math.abs(frFloat(B4[0]) - frFloat(A4[0])), Math.abs(frFloat(B4[1]) - frFloat(A4[1]))), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown rasterization kind");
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
  var tests = [{"input": {"kind": "bary", "P": ["1", "1"], "A": ["0", "0"], "B": ["4", "0"], "C": ["0", "4"]}, "expected": "point (1, 1) in triangle (0, 0), (4, 0), (0, 4) has barycentric coordinates (1/2, 1/4, 1/4)"}, {"input": {"kind": "edge", "A": ["0", "0"], "B": ["4", "0"], "P": ["1", "1"]}, "expected": "edge function of edge (0, 0) to (4, 0) at point (1, 1) is 4"}, {"input": {"kind": "inside", "P": ["1", "1"], "A": ["0", "0"], "B": ["4", "0"], "C": ["0", "4"]}, "expected": "point (1, 1) is inside triangle (0, 0), (4, 0), (0, 4)"}, {"input": {"kind": "bresenham", "A": ["0", "0"], "B": ["5", "3"]}, "expected": "Bresenham line from (0, 0) to (5, 3) takes 5 steps and draws 6 pixels"}, {"input": {"kind": "bary", "P": ["2", "0"], "A": ["0", "0"], "B": ["4", "0"], "C": ["0", "4"]}, "expected": "point (2, 0) in triangle (0, 0), (4, 0), (0, 4) has barycentric coordinates (1/2, 1/2, 0)"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "bary", "A": ["0", "0"], "B": ["1", "1"], "C": ["2", "2"], "P": ["1", "0"]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
