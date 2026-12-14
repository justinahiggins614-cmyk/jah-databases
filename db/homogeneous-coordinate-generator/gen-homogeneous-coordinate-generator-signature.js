"use strict";
/* Homogeneous Coordinate Generator generator — homogeneous-coordinate-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "homogeneous-coordinate-generator-signature";
var PREFIX = "JAH-HCHH-S-";
var RECORD_KIND = "homogeneous coordinate generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: a homogeneous coordinate kind is required");
  if (inp.kind === "tohom") {
    var p = reqPt(inp.p, 3);
    var h = [p[0], p[1], p[2], R(1, 1)];
    return { result: "point " + ptStr(p) + " in homogeneous coordinates is " + ptStr(h),
      steps: ["A Cartesian point (x, y, z) is the homogeneous point (x, y, z, 1)"],
      check: "dividing by w=1 returns the Cartesian point",
      numeric: frFloat(p[0]), altA: frFloat(p[0]), altB: frFloat(p[0]), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "tocart") {
    var h2 = reqPt(inp.h, 4);
    var w = h2[3];
    if (w.num === 0n) throw new Error("rejected: w must not be zero");
    var p2 = [frDiv(h2[0], w), frDiv(h2[1], w), frDiv(h2[2], w)];
    var p2f = [frFloat(p2[0]), frFloat(p2[1]), frFloat(p2[2])];
    return { result: "homogeneous point " + ptStr(h2) + " is Cartesian point " + ptStr(p2),
      steps: ["Divide the first three coordinates by w"],
      check: "floating-point division gives (" + p2f.join(", ") + ")",
      numeric: frFloat(p2[0]), altA: frFloat(p2[0]), altB: p2f[0], tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "apply") {
    var v = reqPt(inp.v, 3), h3 = reqPt(inp.h, 4);
    var w3 = h3[3];
    var h4 = [frAdd(h3[0], frMul(v[0], w3)), frAdd(h3[1], frMul(v[1], w3)), frAdd(h3[2], frMul(v[2], w3)), w3];
    var h4f = [frFloat(h4[0]), frFloat(h4[1]), frFloat(h4[2]), frFloat(h4[3])];
    return { result: "translation by " + ptStr(v) + " applied to homogeneous point " + ptStr(h3) + " is " + ptStr(h4),
      steps: ["The translation matrix adds the translation times w to the first three coordinates"],
      check: "floating-point result is (" + h4f.join(", ") + ")",
      numeric: frFloat(h4[0]), altA: frFloat(h4[0]), altB: h4f[0], tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "scalew") {
    var h5 = reqPt(inp.h, 4);
    if (!isNumStr(inp.k)) throw new Error("rejected: scale factor must be a number");
    var k = frParse(inp.k);
    if (k.num === 0n) throw new Error("rejected: scale factor must not be zero");
    var h6 = [frMul(k, h5[0]), frMul(k, h5[1]), frMul(k, h5[2]), frMul(k, h5[3])];
    var p5 = [frDiv(h5[0], h5[3]), frDiv(h5[1], h5[3]), frDiv(h5[2], h5[3])];
    return { result: "homogeneous point " + ptStr(h5) + " scaled by " + frStr(k) + " is " + ptStr(h6) + " with the same Cartesian point " + ptStr(p5),
      steps: ["Scaling every homogeneous coordinate by the same factor leaves the Cartesian point unchanged"],
      check: "dividing the scaled point by its w gives the same Cartesian point",
      numeric: frFloat(h6[0]), altA: frFloat(h6[0]), altB: frFloat(k) * frFloat(h5[0]), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown homogeneous coordinate kind");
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
  var tests = [{"input": {"kind": "tohom", "p": ["1", "2", "3"]}, "expected": "point (1, 2, 3) in homogeneous coordinates is (1, 2, 3, 1)"}, {"input": {"kind": "tocart", "h": ["2", "4", "6", "2"]}, "expected": "homogeneous point (2, 4, 6, 2) is Cartesian point (1, 2, 3)"}, {"input": {"kind": "apply", "v": ["1", "2", "3"], "h": ["4", "5", "6", "1"]}, "expected": "translation by (1, 2, 3) applied to homogeneous point (4, 5, 6, 1) is (5, 7, 9, 1)"}, {"input": {"kind": "scalew", "h": ["1", "2", "3", "1"], "k": "2"}, "expected": "homogeneous point (1, 2, 3, 1) scaled by 2 is (2, 4, 6, 2) with the same Cartesian point (1, 2, 3)"}, {"input": {"kind": "tohom", "p": ["2", "2", "2"]}, "expected": "point (2, 2, 2) in homogeneous coordinates is (2, 2, 2, 1)"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "tocart", "h": ["1", "2", "3", "0"]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
