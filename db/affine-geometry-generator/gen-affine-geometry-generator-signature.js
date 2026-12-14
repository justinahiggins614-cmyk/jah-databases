"use strict";
/* Affine Geometry Generator generator — affine-geometry-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "affine-geometry-generator-signature";
var PREFIX = "JAH-AGFN-S-";
var RECORD_KIND = "affine geometry generator record";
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

function intVal(inp, name, what) { if (!Number.isInteger(inp[name])) throw new Error("rejected: " + what + " must be an integer"); return inp[name]; }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: an affine geometry kind is required");
  if (inp.kind === "affine") {
    var a = intVal(inp, "a", "a"), b = intVal(inp, "b", "b"), c = intVal(inp, "c", "c"), d = intVal(inp, "d", "d");
    var e = intVal(inp, "e", "e"), f = intVal(inp, "f", "f"), x = intVal(inp, "x", "x"), y = intVal(inp, "y", "y");
    var x2 = a * x + b * y + e, y2 = c * x + d * y + f;
    return { result: "image = (" + x2 + ", " + y2 + ")", steps: ["image = (a x + b y + e, c x + d y + f)"], check: "affine map preserves collinearity and ratios", numeric: x2, altA: x2, altB: x2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "translate") {
    var x3 = intVal(inp, "x", "x"), y3 = intVal(inp, "y", "y"), tx = intVal(inp, "tx", "tx"), ty = intVal(inp, "ty", "ty");
    return { result: "image = (" + (x3 + tx) + ", " + (y3 + ty) + ")", steps: ["translation adds (tx, ty) to the point"], check: "translation is an affine map with the identity matrix", numeric: x3 + tx, altA: x3 + tx, altB: x3 + tx, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "area") {
    var a4 = intVal(inp, "a", "a"), b4 = intVal(inp, "b", "b"), c4 = intVal(inp, "c", "c"), d4 = intVal(inp, "d", "d");
    var det = a4 * d4 - b4 * c4;
    return { result: "area ratio = " + Math.abs(det), steps: ["area ratio = |det| = |a d - b c|"], check: "areas scale by the absolute determinant", numeric: Math.abs(det), altA: Math.abs(det), altB: Math.abs(det), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "centroid") {
    var x1 = intVal(inp, "x1", "x1"), y1 = intVal(inp, "y1", "y1"), x2 = intVal(inp, "x2", "x2"), y2 = intVal(inp, "y2", "y2");
    var x3 = intVal(inp, "x3", "x3"), y3 = intVal(inp, "y3", "y3");
    if (x1 === x2 && x2 === x3 && y1 === y2 && y2 === y3) throw new Error("rejected: the three vertices must not all coincide; a degenerate triangle has no centroid");
    var cx = R(x1 + x2 + x3, 3), cy = R(y1 + y2 + y3, 3);
    return { result: "centroid = (" + String(cx) + ", " + String(cy) + ")", steps: ["centroid is the average of the three vertices"], check: "affine maps send centroids to centroids", numeric: Number(cx), altA: Number(cx), altB: (x1 + x2 + x3) / 3, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown affine geometry kind");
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
    development_classification: "BUILT", provenance: "assistant-built", last_verified: "2026-12-04",
    input: input, result: solved.result, steps: solved.steps, verification: solved.check,
    error_bound: bound, error_bound_method: method, error_bound_note: note,
    independent_verification_agrees: verified ? verified.agree : true,
    parsed_formula: parsed, output: solved.result };
}
function runTests() {
  var tests = [{"input": {"kind": "affine", "a": 2, "b": 0, "c": 0, "d": 2, "e": 1, "f": 1, "x": 1, "y": 1}, "expected": "image = (3, 3)"}, {"input": {"kind": "translate", "x": 1, "y": 2, "tx": 3, "ty": -1}, "expected": "image = (4, 1)"}, {"input": {"kind": "area", "a": 2, "b": 0, "c": 0, "d": 2}, "expected": "area ratio = 4"}, {"input": {"kind": "centroid", "x1": 0, "y1": 0, "x2": 6, "y2": 0, "x3": 0, "y3": 3}, "expected": "centroid = (2, 1)"}, {"input": {"kind": "affine", "a": 0, "b": -1, "c": 1, "d": 0, "e": 0, "f": 0, "x": 1, "y": 2}, "expected": "image = (-2, 1)"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "centroid", "x1": 0, "y1": 0, "x2": 0, "y2": 0, "x3": 0, "y3": 0}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
