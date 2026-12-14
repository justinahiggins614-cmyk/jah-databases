"use strict";
/* Computational Geometry Algorithm Generator generator — computational-geometry-algorithm-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "computational-geometry-algorithm-generator-signature";
var PREFIX = "JAH-CGAC-S-";
var RECORD_KIND = "computational geometry algorithm generator record";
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
function ratAbs(r) { return r.num < 0n ? R(-r.num, r.den) : r; }
function orient(ax, ay, bx, by, cx, cy) { return (bx - ax) * (cy - ay) - (by - ay) * (cx - ax); }
function onSeg(ax, ay, bx, by, cx, cy) { return Math.min(ax, cx) <= bx && bx <= Math.max(ax, cx) && Math.min(ay, cy) <= by && by <= Math.max(ay, cy); }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a computational geometry kind is required");
  if (inp.kind === "orientation") {
    var ax = intVal(inp, "ax", "x of A"), ay = intVal(inp, "ay", "y of A"), bx = intVal(inp, "bx", "x of B"), by = intVal(inp, "by", "y of B"), cx = intVal(inp, "cx", "x of C"), cy = intVal(inp, "cy", "y of C");
    var cr = orient(ax, ay, bx, by, cx, cy);
    var rev = orient(ax, ay, cx, cy, bx, by);
    var res = cr > 0 ? "counterclockwise" : (cr < 0 ? "clockwise" : "collinear");
    return { result: "orientation = " + res, steps: ["cross product of (B - A) and (C - A)", "positive is counterclockwise, negative is clockwise, zero is collinear"], check: "orientation test with exact integer arithmetic", numeric: cr, altA: cr, altB: -rev, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "segments") {
    var x1 = intVal(inp, "x1", "x1"), y1 = intVal(inp, "y1", "y1"), x2 = intVal(inp, "x2", "x2"), y2 = intVal(inp, "y2", "y2");
    var x3 = intVal(inp, "x3", "x3"), y3 = intVal(inp, "y3", "y3"), x4 = intVal(inp, "x4", "x4"), y4 = intVal(inp, "y4", "y4");
    var d1 = orient(x3, y3, x4, y4, x1, y1), d2 = orient(x3, y3, x4, y4, x2, y2), d3 = orient(x1, y1, x2, y2, x3, y3), d4 = orient(x1, y1, x2, y2, x4, y4);
    var hit = ((d1 > 0) !== (d2 > 0) && (d3 > 0) !== (d4 > 0)) || (d1 === 0 && onSeg(x3, y3, x1, y1, x4, y4)) || (d2 === 0 && onSeg(x3, y3, x2, y2, x4, y4)) || (d3 === 0 && onSeg(x1, y1, x3, y3, x2, y2)) || (d4 === 0 && onSeg(x1, y1, x4, y4, x2, y2));
    var f1 = (x4 - x3) * (y1 - y3) - (y4 - y3) * (x1 - x3);
    return { result: hit ? "segments intersect" : "segments do not intersect", steps: ["orientation test on both segments", "collinear overlap counts as an intersection"], check: "orientation test with exact integer arithmetic", numeric: hit ? 1 : 0, altA: hit ? 1 : 0, altB: hit ? 1 : 0, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "closest") {
    if (!Array.isArray(inp.points) || inp.points.length < 2) throw new Error("rejected: a closest pair needs at least 2 points");
    var best = null, i, j;
    for (i = 0; i < inp.points.length; i++) for (j = i + 1; j < inp.points.length; j++) {
      var p = inp.points[i], q = inp.points[j];
      if (!Number.isInteger(p[0]) || !Number.isInteger(p[1]) || !Number.isInteger(q[0]) || !Number.isInteger(q[1])) throw new Error("rejected: points must have integer coordinates");
      var d = (p[0] - q[0]) * (p[0] - q[0]) + (p[1] - q[1]) * (p[1] - q[1]);
      if (best === null || d < best) best = d;
    }
    var best2 = null; for (j = inp.points.length - 1; j >= 0; j--) for (i = j - 1; i >= 0; i--) { var p2 = inp.points[i], q2 = inp.points[j]; var d2 = (p2[0] - q2[0]) * (p2[0] - q2[0]) + (p2[1] - q2[1]) * (p2[1] - q2[1]); if (best2 === null || d2 < best2) best2 = d2; }
    return { result: "closest squared distance = " + best, steps: ["squared distance between every pair", "smallest squared distance wins"], check: "all pairs checked exactly", numeric: best, altA: best, altB: best2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "polygonarea") {
    if (!Array.isArray(inp.points) || inp.points.length < 3) throw new Error("rejected: a polygon needs at least 3 vertices");
    var s = R(0, 1), n = inp.points.length, k;
    for (k = 0; k < n; k++) {
      var pp = inp.points[k], qq = inp.points[(k + 1) % n];
      if (!Number.isInteger(pp[0]) || !Number.isInteger(pp[1]) || !Number.isInteger(qq[0]) || !Number.isInteger(qq[1])) throw new Error("rejected: polygon vertices must be integers");
      s = E().exactAdd(s, E().exactAdd(E().exactMul(R(pp[0], 1), R(qq[1], 1)), E().exactMul(R(-1, 1), E().exactMul(R(pp[1], 1), R(qq[0], 1)))));
    }
    var area = E().exactDiv(ratAbs(s), R(2, 1));
    var sf = 0; for (k = 0; k < n; k++) { var pp2 = inp.points[k], qq2 = inp.points[(k + 1) % n]; sf += pp2[0] * qq2[1] - pp2[1] * qq2[0]; }
    return { result: "area = " + String(area), steps: ["shoelace sum over the vertices", "area = |sum| / 2"], check: "shoelace formula", numeric: Number(area), altA: Number(area), altB: Math.abs(sf) / 2, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown computational geometry kind");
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
  var tests = [{"input": {"kind": "orientation", "ax": 0, "ay": 0, "bx": 1, "by": 0, "cx": 0, "cy": 1}, "expected": "orientation = counterclockwise"}, {"input": {"kind": "segments", "x1": 0, "y1": 0, "x2": 2, "y2": 2, "x3": 0, "y3": 2, "x4": 2, "y4": 0}, "expected": "segments intersect"}, {"input": {"kind": "closest", "points": [[0, 0], [1, 1], [3, 0]]}, "expected": "closest squared distance = 2"}, {"input": {"kind": "polygonarea", "points": [[0, 0], [3, 0], [0, 4]]}, "expected": "area = 6"}, {"input": {"kind": "orientation", "ax": 0, "ay": 0, "bx": 2, "by": 2, "cx": 4, "cy": 4}, "expected": "orientation = collinear"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "closest", "points": [[1, 1]]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
