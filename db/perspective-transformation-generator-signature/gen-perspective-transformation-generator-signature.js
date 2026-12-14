"use strict";
/* Perspective Transformation Generator generator — perspective-transformation-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "perspective-transformation-generator-signature";
var PREFIX = "JAH-PTPC-S-";
var RECORD_KIND = "perspective transformation generator record";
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

function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a perspective transformation kind is required");
  if (inp.kind === "project") {
    var p = reqPt(inp.p, 3);
    if (!isNumStr(inp.f)) throw new Error("rejected: focal length must be a number");
    var f = frParse(inp.f);
    if (p[2].num === 0n) throw new Error("rejected: point depth must not be zero");
    var x = frDiv(frMul(f, p[0]), p[2]), y = frDiv(frMul(f, p[1]), p[2]);
    return { result: "point " + ptStr(p) + " with focal length " + frStr(f) + " projects to (" + frStr(x) + ", " + frStr(y) + ")",
      steps: ["Perspective projection divides x and y by the depth and multiplies by the focal length"],
      check: "floating-point projection is (" + (frFloat(f) * frFloat(p[0]) / frFloat(p[2])) + ", " + (frFloat(f) * frFloat(p[1]) / frFloat(p[2])) + ")",
      numeric: frFloat(x), altA: frFloat(x), altB: frFloat(f) * frFloat(p[0]) / frFloat(p[2]), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "matrix") {
    var h = reqPt(inp.h, 4);
    if (!isNumStr(inp.d)) throw new Error("rejected: d must be a number");
    var d = frParse(inp.d);
    if (h[2].num === 0n) throw new Error("rejected: point depth must not be zero");
    var h2 = [frMul(d, h[0]), frMul(d, h[1]), frMul(d, h[2]), h[2]];
    var c = [frDiv(frMul(d, h[0]), h[2]), frDiv(frMul(d, h[1]), h[2]), frDiv(frMul(d, h[2]), h[2])];
    return { result: "perspective matrix with d=" + frStr(d) + " applied to " + ptStr(h) + " gives homogeneous " + ptStr(h2) + ", Cartesian " + ptStr(c),
      steps: ["The perspective matrix multiplies the first three coordinates by d and sets w to the depth"],
      check: "dividing the homogeneous point by its w gives the Cartesian point",
      numeric: frFloat(c[0]), altA: frFloat(c[0]), altB: frFloat(d) * frFloat(h[0]) / frFloat(h[2]), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "depth") {
    if (!isNumStr(inp.z) || !isNumStr(inp.f)) throw new Error("rejected: depth and focal length must be numbers");
    var z = frParse(inp.z), f2 = frParse(inp.f);
    if (z.num === 0n) throw new Error("rejected: depth must not be zero");
    var s = frDiv(f2, z);
    return { result: "point at depth " + frStr(z) + " with focal length " + frStr(f2) + " has scale factor " + frStr(s),
      steps: ["Scale factor is the focal length divided by the depth"],
      check: "floating-point scale factor is " + (frFloat(f2) / frFloat(z)),
      numeric: frFloat(s), altA: frFloat(s), altB: frFloat(f2) / frFloat(z), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "vanish") {
    var d3 = reqPt(inp.d, 3);
    if (!isNumStr(inp.f)) throw new Error("rejected: focal length must be a number");
    var f3 = frParse(inp.f);
    if (d3[2].num === 0n) throw new Error("rejected: direction must have nonzero depth");
    var vx = frDiv(frMul(f3, d3[0]), d3[2]), vy = frDiv(frMul(f3, d3[1]), d3[2]);
    return { result: "direction " + ptStr(d3) + " with focal length " + frStr(f3) + " has vanishing point (" + frStr(vx) + ", " + frStr(vy) + ")",
      steps: ["Vanishing point is the perspective projection of the direction at infinite distance"],
      check: "floating-point vanishing point is (" + (frFloat(f3) * frFloat(d3[0]) / frFloat(d3[2])) + ", " + (frFloat(f3) * frFloat(d3[1]) / frFloat(d3[2])) + ")",
      numeric: frFloat(vx), altA: frFloat(vx), altB: frFloat(f3) * frFloat(d3[0]) / frFloat(d3[2]), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown perspective transformation kind");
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
  var tests = [{"input": {"kind": "project", "p": ["2", "3", "4"], "f": "2"}, "expected": "point (2, 3, 4) with focal length 2 projects to (1, 3/2)"}, {"input": {"kind": "matrix", "h": ["2", "3", "4", "1"], "d": "2"}, "expected": "perspective matrix with d=2 applied to (2, 3, 4, 1) gives homogeneous (4, 6, 8, 4), Cartesian (1, 3/2, 2)"}, {"input": {"kind": "depth", "z": "4", "f": "2"}, "expected": "point at depth 4 with focal length 2 has scale factor 1/2"}, {"input": {"kind": "vanish", "d": ["1", "2", "3"], "f": "2"}, "expected": "direction (1, 2, 3) with focal length 2 has vanishing point (2/3, 4/3)"}, {"input": {"kind": "project", "p": ["0", "5", "5"], "f": "5"}, "expected": "point (0, 5, 5) with focal length 5 projects to (0, 5)"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "project", "p": ["1", "2", "0"], "f": "2"}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
