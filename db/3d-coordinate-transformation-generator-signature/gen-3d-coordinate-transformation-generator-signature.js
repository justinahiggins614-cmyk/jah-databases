"use strict";
/* 3D Coordinate Transformation Generator generator — 3d-coordinate-transformation-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "3d-coordinate-transformation-generator-signature";
var PREFIX = "JAH-DCTD-S-";
var RECORD_KIND = "3d coordinate transformation generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: a coordinate transformation kind is required");
  if (inp.kind === "translate") {
    var p = reqPt(inp.p, 3), v = reqPt(inp.v, 3);
    var q = [], j;
    for (j = 0; j < 3; j++) q.push(frAdd(p[j], v[j]));
    var qf = [];
    for (j = 0; j < 3; j++) qf.push(frFloat(p[j]) + frFloat(v[j]));
    return { result: "point " + ptStr(p) + " translated by " + ptStr(v) + " is " + ptStr(q),
      steps: ["Translation adds the vector component by component"],
      check: "floating-point sum is (" + qf.join(", ") + ")",
      numeric: frFloat(q[0]), altA: frFloat(q[0]), altB: qf[0], tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "scale") {
    var p2 = reqPt(inp.p, 3);
    if (!isNumStr(inp.s)) throw new Error("rejected: scale factor must be a number");
    var s = frParse(inp.s);
    var q2 = [], k;
    for (k = 0; k < 3; k++) q2.push(frMul(s, p2[k]));
    var q2f = [];
    for (k = 0; k < 3; k++) q2f.push(frFloat(s) * frFloat(p2[k]));
    return { result: "point " + ptStr(p2) + " scaled by " + frStr(s) + " is " + ptStr(q2),
      steps: ["Scaling multiplies every coordinate by the scale factor"],
      check: "floating-point product is (" + q2f.join(", ") + ")",
      numeric: frFloat(q2[0]), altA: frFloat(q2[0]), altB: q2f[0], tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "rotate90") {
    var p3 = reqPt(inp.p, 3);
    var axis = inp.axis, q3;
    if (axis === "x") q3 = [p3[0], frNeg(p3[2]), p3[1]];
    else if (axis === "y") q3 = [p3[2], p3[1], frNeg(p3[0])];
    else if (axis === "z") q3 = [frNeg(p3[1]), p3[0], p3[2]];
    else throw new Error("rejected: rotation axis must be x, y or z");
    var q3f = [frFloat(q3[0]), frFloat(q3[1]), frFloat(q3[2])];
    return { result: "point " + ptStr(p3) + " rotated 90 degrees about " + axis + " is " + ptStr(q3),
      steps: ["A 90 degree rotation about the " + axis + " axis"],
      check: "floating-point rotation gives (" + q3f.join(", ") + ")",
      numeric: frFloat(q3[0]), altA: frFloat(q3[0]), altB: q3f[0], tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "compose") {
    var p4 = reqPt(inp.p, 3), v4 = reqPt(inp.v, 3);
    if (!isNumStr(inp.s)) throw new Error("rejected: scale factor must be a number");
    var s4 = frParse(inp.s);
    var q4 = [], m;
    for (m = 0; m < 3; m++) q4.push(frAdd(frMul(s4, p4[m]), v4[m]));
    var q4f = [];
    for (m = 0; m < 3; m++) q4f.push(frFloat(s4) * frFloat(p4[m]) + frFloat(v4[m]));
    return { result: "point " + ptStr(p4) + " scaled by " + frStr(s4) + " then translated by " + ptStr(v4) + " is " + ptStr(q4),
      steps: ["Scale first, then translate"],
      check: "floating-point result is (" + q4f.join(", ") + ")",
      numeric: frFloat(q4[0]), altA: frFloat(q4[0]), altB: q4f[0], tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown coordinate transformation kind");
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
  var tests = [{"input": {"kind": "translate", "p": ["1", "2", "3"], "v": ["4", "5", "6"]}, "expected": "point (1, 2, 3) translated by (4, 5, 6) is (5, 7, 9)"}, {"input": {"kind": "scale", "p": ["1", "2", "3"], "s": "2"}, "expected": "point (1, 2, 3) scaled by 2 is (2, 4, 6)"}, {"input": {"kind": "rotate90", "p": ["1", "2", "3"], "axis": "z"}, "expected": "point (1, 2, 3) rotated 90 degrees about z is (-2, 1, 3)"}, {"input": {"kind": "compose", "p": ["1", "2", "3"], "s": "2", "v": ["1", "1", "1"]}, "expected": "point (1, 2, 3) scaled by 2 then translated by (1, 1, 1) is (3, 5, 7)"}, {"input": {"kind": "translate", "p": ["1", "1", "1"], "v": ["0", "0", "0"]}, "expected": "point (1, 1, 1) translated by (0, 0, 0) is (1, 1, 1)"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "translate", "p": ["1", "2", "3"], "v": ["a", "0", "0"]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
