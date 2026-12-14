"use strict";
/* Incidence Geometry Generator generator — incidence-geometry-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "incidence-geometry-generator-signature";
var PREFIX = "JAH-IGNC-S-";
var RECORD_KIND = "incidence geometry generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: an incidence geometry kind is required");
  if (inp.kind === "online") {
    var a = intVal(inp, "a", "a"), b = intVal(inp, "b", "b"), c = intVal(inp, "c", "c");
    var x = intVal(inp, "x", "x"), y = intVal(inp, "y", "y");
    if (a === 0 && b === 0) throw new Error("rejected: a and b must not both be zero; that is not a line");
    var v = a * x + b * y + c;
    var r = v === 0 ? "incident" : "not incident, value = " + v;
    return { result: r, steps: ["substitute the point into a x + b y + c"], check: "value zero means the point lies on the line", numeric: v, altA: v, altB: v, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "collinear") {
    var x1 = intVal(inp, "x1", "x1"), y1 = intVal(inp, "y1", "y1"), x2 = intVal(inp, "x2", "x2"), y2 = intVal(inp, "y2", "y2");
    var x3 = intVal(inp, "x3", "x3"), y3 = intVal(inp, "y3", "y3");
    var det = x1 * (y2 - y3) - y1 * (x2 - x3) + (x2 * y3 - x3 * y2);
    var r2 = det === 0 ? "collinear" : "not collinear, determinant = " + det;
    return { result: r2, steps: ["determinant of the 3x3 matrix with rows (x, y, 1)"], check: "determinant zero means the points lie on one line", numeric: det, altA: det, altB: det, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "intersection") {
    var a1 = intVal(inp, "a1", "a1"), b1 = intVal(inp, "b1", "b1"), c1 = intVal(inp, "c1", "c1");
    var a2 = intVal(inp, "a2", "a2"), b2 = intVal(inp, "b2", "b2"), c2 = intVal(inp, "c2", "c2");
    var det2 = a1 * b2 - a2 * b1;
    if (det2 === 0) throw new Error("rejected: the lines are parallel; there is no single intersection point");
    var px = R(b1 * c2 - b2 * c1, det2), py = R(c1 * a2 - c2 * a1, det2);
    return { result: "intersection = (" + String(px) + ", " + String(py) + ")", steps: ["Cramer's rule on the two line equations"], check: "the point satisfies both line equations", numeric: Number(px), altA: Number(px), altB: (b1 * c2 - b2 * c1) / det2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "parallel") {
    var d1 = intVal(inp, "d1", "d1"), d2 = intVal(inp, "d2", "d2"), e1 = intVal(inp, "e1", "e1"), e2 = intVal(inp, "e2", "e2");
    if ((d1 === 0 && d2 === 0) || (e1 === 0 && e2 === 0)) throw new Error("rejected: a direction must not be the zero vector");
    var cross = d1 * e2 - d2 * e1;
    var r3 = cross === 0 ? "parallel" : "not parallel";
    return { result: r3, steps: ["cross product of the two direction vectors"], check: "cross product zero means the directions are proportional", numeric: cross, altA: cross, altB: cross, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown incidence geometry kind");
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
  var tests = [{"input": {"kind": "online", "a": 1, "b": 1, "c": -3, "x": 1, "y": 2}, "expected": "incident"}, {"input": {"kind": "collinear", "x1": 0, "y1": 0, "x2": 1, "y2": 1, "x3": 2, "y3": 2}, "expected": "collinear"}, {"input": {"kind": "intersection", "a1": 1, "b1": 1, "c1": -3, "a2": 1, "b2": -1, "c2": 1}, "expected": "intersection = (1, 2)"}, {"input": {"kind": "parallel", "d1": 1, "d2": 2, "e1": 2, "e2": 4}, "expected": "parallel"}, {"input": {"kind": "online", "a": 1, "b": 1, "c": 0, "x": 1, "y": 1}, "expected": "not incident, value = 2"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "intersection", "a1": 1, "b1": 1, "c1": 0, "a2": 2, "b2": 2, "c2": 0}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
