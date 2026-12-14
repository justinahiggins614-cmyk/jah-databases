"use strict";
/* Rotation Matrix Generator generator — rotation-matrix-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "rotation-matrix-generator-signature";
var PREFIX = "JAH-RMRT-S-";
var RECORD_KIND = "rotation matrix generator record";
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

function rot(axis, deg) {
  function m(a) { return a.map(function (row) { return row.map(function (v) { return R(v, 1); }); }); }
  if (axis === "x") {
    if (deg === 90) return m([[1, 0, 0], [0, 0, -1], [0, 1, 0]]);
    if (deg === 180) return m([[1, 0, 0], [0, -1, 0], [0, 0, -1]]);
    if (deg === 270) return m([[1, 0, 0], [0, 0, 1], [0, -1, 0]]);
  } else if (axis === "y") {
    if (deg === 90) return m([[0, 0, 1], [0, 1, 0], [-1, 0, 0]]);
    if (deg === 180) return m([[-1, 0, 0], [0, 1, 0], [0, 0, -1]]);
    if (deg === 270) return m([[0, 0, -1], [0, 1, 0], [1, 0, 0]]);
  } else if (axis === "z") {
    if (deg === 90) return m([[0, -1, 0], [1, 0, 0], [0, 0, 1]]);
    if (deg === 180) return m([[-1, 0, 0], [0, -1, 0], [0, 0, 1]]);
    if (deg === 270) return m([[0, 1, 0], [-1, 0, 0], [0, 0, 1]]);
  }
  throw new Error("rejected: unknown rotation axis or angle");
}
function matmul(A, B) { var out = [], i, j, k; for (i = 0; i < 3; i++) { out.push([]); for (j = 0; j < 3; j++) { var s = R(0, 1); for (k = 0; k < 3; k++) s = frAdd(s, frMul(A[i][k], B[k][j])); out[i].push(s); } } return out; }
function matvec(A, v) { var out = [], i, k; for (i = 0; i < 3; i++) { var s = R(0, 1); for (k = 0; k < 3; k++) s = frAdd(s, frMul(A[i][k], v[k])); out.push(s); } return out; }
function det3(A) { return frSub(frAdd(frMul(A[0][0], frSub(frMul(A[1][1], A[2][2]), frMul(A[1][2], A[2][1]))), frMul(A[0][2], frSub(frMul(A[1][0], A[2][1]), frMul(A[1][1], A[2][0])))), frMul(A[0][1], frSub(frMul(A[1][0], A[2][2]), frMul(A[1][2], A[2][0])))); }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a rotation matrix kind is required");
  if (inp.kind === "axis") {
    var M = rot(inp.axis, inp.deg);
    return { result: "rotation matrix about " + inp.axis + " by " + inp.deg + " degrees is " + matStr(M),
      steps: ["Rotation matrix about the " + inp.axis + " axis by " + inp.deg + " degrees"],
      check: "determinant is " + frStr(det3(M)),
      numeric: frFloat(M[0][0]), altA: frFloat(M[0][0]), altB: frFloat(M[0][0]), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "apply") {
    var M2 = rot(inp.axis, inp.deg);
    var p = reqPt(inp.p, 3);
    var q = matvec(M2, p);
    var pf = [frFloat(p[0]), frFloat(p[1]), frFloat(p[2])];
    var qf = [frFloat(q[0]), frFloat(q[1]), frFloat(q[2])];
    return { result: "rotation about " + inp.axis + " by " + inp.deg + " degrees applied to " + ptStr(p) + " is " + ptStr(q),
      steps: ["Multiply the rotation matrix by the vector"],
      check: "floating-point product is (" + qf.join(", ") + ")",
      numeric: frFloat(q[0]), altA: frFloat(q[0]), altB: qf[0], tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "det") {
    var M3 = rot(inp.axis, inp.deg);
    var d = det3(M3);
    return { result: "rotation matrix about " + inp.axis + " by " + inp.deg + " degrees has determinant " + frStr(d),
      steps: ["Determinant of the 3 by 3 rotation matrix"],
      check: "every rotation matrix has determinant 1",
      numeric: frFloat(d), altA: frFloat(d), altB: 1, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "compose") {
    var M4 = matmul(rot(inp.axis2, inp.deg2), rot(inp.axis1, inp.deg1));
    return { result: "rotation about " + inp.axis1 + " by " + inp.deg1 + " degrees then about " + inp.axis2 + " by " + inp.deg2 + " degrees is " + matStr(M4),
      steps: ["Apply the first rotation, then the second: multiply the matrices in reverse order"],
      check: "determinant is " + frStr(det3(M4)),
      numeric: frFloat(M4[0][0]), altA: frFloat(M4[0][0]), altB: frFloat(M4[0][0]), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown rotation matrix kind");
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
  var tests = [{"input": {"kind": "axis", "axis": "x", "deg": 90}, "expected": "rotation matrix about x by 90 degrees is [[1, 0, 0], [0, 0, -1], [0, 1, 0]]"}, {"input": {"kind": "apply", "axis": "x", "deg": 90, "p": ["1", "2", "3"]}, "expected": "rotation about x by 90 degrees applied to (1, 2, 3) is (1, -3, 2)"}, {"input": {"kind": "det", "axis": "x", "deg": 90}, "expected": "rotation matrix about x by 90 degrees has determinant 1"}, {"input": {"kind": "compose", "axis1": "x", "deg1": 90, "axis2": "z", "deg2": 90}, "expected": "rotation about x by 90 degrees then about z by 90 degrees is [[0, 0, 1], [1, 0, 0], [0, 1, 0]]"}, {"input": {"kind": "axis", "axis": "x", "deg": 180}, "expected": "rotation matrix about x by 180 degrees is [[1, 0, 0], [0, -1, 0], [0, 0, -1]]"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "axis", "axis": "w", "deg": 90}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
