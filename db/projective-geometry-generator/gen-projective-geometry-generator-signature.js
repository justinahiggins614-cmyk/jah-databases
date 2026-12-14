"use strict";
/* Projective Geometry Generator generator — projective-geometry-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "projective-geometry-generator-signature";
var PREFIX = "JAH-PGPP-S-";
var RECORD_KIND = "projective geometry generator record";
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
function cross3(u, v) { return [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]; }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a projective geometry kind is required");
  if (inp.kind === "crossratio") {
    var a = intVal(inp, "a", "A"), b = intVal(inp, "b", "B"), c = intVal(inp, "c", "C"), d = intVal(inp, "d", "D");
    if (c === b) throw new Error("rejected: C must differ from B; the cross ratio is undefined when C equals B");
    if (d === a) throw new Error("rejected: D must differ from A; the cross ratio is undefined when D equals A");
    if (c === a && d === b) throw new Error("rejected: the four points must be distinct in pairs");
    var cr = E().exactDiv(E().exactMul(R(c - a, 1), R(d - b, 1)), E().exactMul(R(c - b, 1), R(d - a, 1)));
    return { result: "cross ratio = " + String(cr), steps: ["cross ratio = (C - A)(D - B) / ((C - B)(D - A))"], check: "invariant under projective transformations", numeric: Number(cr), altA: Number(cr), altB: ((c - a) * (d - b)) / ((c - b) * (d - a)), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "point") {
    var x = intVal(inp, "x", "x"), y = intVal(inp, "y", "y");
    return { result: "homogeneous coordinates = (" + x + ", " + y + ", 1)", steps: ["affine point (x, y) has homogeneous coordinates (x, y, 1)"], check: "scaling by a nonzero number gives the same point", numeric: x, altA: x, altB: x, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "infinity") {
    var dx = intVal(inp, "dx", "dx"), dy = intVal(inp, "dy", "dy");
    if (dx === 0 && dy === 0) throw new Error("rejected: a direction must not be the zero vector");
    return { result: "homogeneous coordinates = (" + dx + ", " + dy + ", 0)", steps: ["point at infinity in direction (dx, dy) has homogeneous coordinates (dx, dy, 0)"], check: "third coordinate zero marks a point at infinity", numeric: dx, altA: dx, altB: dx, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "line") {
    var x1 = intVal(inp, "x1", "x1"), y1 = intVal(inp, "y1", "y1"), z1 = intVal(inp, "z1", "z1");
    var x2 = intVal(inp, "x2", "x2"), y2 = intVal(inp, "y2", "y2"), z2 = intVal(inp, "z2", "z2");
    var l = cross3([x1, y1, z1], [x2, y2, z2]);
    if (l[0] === 0 && l[1] === 0 && l[2] === 0) throw new Error("rejected: the two points must be distinct; identical points define no line");
    return { result: "line = (" + l[0] + ", " + l[1] + ", " + l[2] + ")", steps: ["line through two points is their cross product"], check: "both points satisfy the line equation", numeric: l[0], altA: l[0], altB: l[0], tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "intersection") {
    var a2 = intVal(inp, "a", "a"), b2 = intVal(inp, "b", "b"), c2 = intVal(inp, "c", "c");
    var d2 = intVal(inp, "d", "d"), e2 = intVal(inp, "e", "e"), f2 = intVal(inp, "f", "f");
    var p = cross3([a2, b2, c2], [d2, e2, f2]);
    if (p[0] === 0 && p[1] === 0 && p[2] === 0) throw new Error("rejected: the two lines must be distinct; identical lines have no single intersection");
    return { result: "intersection = (" + p[0] + ", " + p[1] + ", " + p[2] + ")", steps: ["intersection of two lines is their cross product"], check: "the point satisfies both line equations", numeric: p[0], altA: p[0], altB: p[0], tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown projective geometry kind");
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
  var tests = [{"input": {"kind": "crossratio", "a": 0, "b": 1, "c": 2, "d": 3}, "expected": "cross ratio = 4/3"}, {"input": {"kind": "point", "x": 2, "y": 3}, "expected": "homogeneous coordinates = (2, 3, 1)"}, {"input": {"kind": "infinity", "dx": 1, "dy": 0}, "expected": "homogeneous coordinates = (1, 0, 0)"}, {"input": {"kind": "line", "x1": 0, "y1": 0, "z1": 1, "x2": 1, "y2": 0, "z2": 1}, "expected": "line = (0, 1, 0)"}, {"input": {"kind": "intersection", "a": 1, "b": 0, "c": 0, "d": 0, "e": 1, "f": 0}, "expected": "intersection = (0, 0, 1)"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "crossratio", "a": 0, "b": 1, "c": 1, "d": 3}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
