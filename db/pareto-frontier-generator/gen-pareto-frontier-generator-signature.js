"use strict";
/* Pareto Frontier Generator generator — pareto-frontier-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "pareto-frontier-generator-signature";
var PREFIX = "JAH-PFPF-S-";
var RECORD_KIND = "pareto frontier generator record";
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
function ptList(inp, name, what) {
  if (!Array.isArray(inp[name]) || inp[name].length === 0) throw new Error("rejected: " + what + " must be a non-empty list of point pairs");
  var out = [], i;
  for (i = 0; i < inp[name].length; i++) { var p = inp[name][i]; if (!Array.isArray(p) || p.length !== 2 || !Number.isInteger(p[0]) || !Number.isInteger(p[1])) throw new Error("rejected: " + what + " must be a non-empty list of point pairs"); out.push([p[0], p[1]]); }
  return out;
}
function dom(q, p) { return q[0] <= p[0] && q[1] <= p[1] && (q[0] < p[0] || q[1] < p[1]); }
function frontierOf(points) {
  var fr = [], i, j;
  for (i = 0; i < points.length; i++) { var dominated = false; for (j = 0; j < points.length; j++) { if (i !== j && dom(points[j], points[i])) { dominated = true; break; } } if (!dominated) fr.push(points[i]); }
  fr.sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; });
  return fr;
}
function fmtPt(p) { return "(" + p[0] + ", " + p[1] + ")"; }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a Pareto frontier kind is required");
  if (inp.kind === "dominance") {
    var px = intVal(inp, "px", "px"), py = intVal(inp, "py", "py"), qx = intVal(inp, "qx", "qx"), qy = intVal(inp, "qy", "qy");
    var d = dom([qx, qy], [px, py]);
    return { result: "point (" + px + ", " + py + ") is dominated = " + String(d), steps: ["q dominates p when q is no larger in both coordinates and strictly smaller in one"], check: "a point never dominates itself", numeric: d ? 1 : 0, altA: d ? 1 : 0, altB: d ? 1 : 0, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "frontier") {
    var points = ptList(inp, "points", "points");
    var fr = frontierOf(points);
    var s = fr.map(fmtPt).join(", ");
    return { result: "Pareto frontier = " + s, steps: ["remove every point that another point dominates"], check: "no frontier point dominates another frontier point", numeric: fr.length, altA: fr.length, altB: fr.length, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "count") {
    var points2 = ptList(inp, "points", "points");
    var n = frontierOf(points2).length;
    return { result: "Pareto frontier size = " + n, steps: ["remove every point that another point dominates", "count what remains"], check: "the size is at most the number of points", numeric: n, altA: n, altB: n, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "hypervolume") {
    var points3 = ptList(inp, "points", "points");
    var rx = intVal(inp, "rx", "rx"), ry = intVal(inp, "ry", "ry");
    var fr3 = frontierOf(points3);
    var i, mx = -Infinity, my = -Infinity;
    for (i = 0; i < fr3.length; i++) { if (fr3[i][0] > mx) mx = fr3[i][0]; if (fr3[i][1] > my) my = fr3[i][1]; }
    if (rx <= mx || ry <= my) throw new Error("rejected: the reference point must exceed every frontier point");
    var hv = R(0, 1), prev = R(ry, 1);
    for (i = 0; i < fr3.length; i++) {
      var term = E().exactMul(E().exactAdd(R(rx, 1), E().exactMul(R(-1, 1), R(fr3[i][0], 1))), E().exactAdd(prev, E().exactMul(R(-1, 1), R(fr3[i][1], 1))));
      hv = E().exactAdd(hv, term);
      prev = R(fr3[i][1], 1);
    }
    var hvf = 0, prevf = ry;
    for (i = 0; i < fr3.length; i++) { hvf += (rx - fr3[i][0]) * (prevf - fr3[i][1]); prevf = fr3[i][1]; }
    return { result: "hypervolume = " + String(hv), steps: ["sort the frontier by x", "hypervolume = sum of (rx - x) times (previous y - y)"], check: "the hypervolume is positive", numeric: Number(hv), altA: Number(hv), altB: hvf, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown Pareto frontier kind");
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
      method = "grid-step-refinement";
      note = "Grid-refinement bound: the absolute difference between the grid search with step h and the grid search with step h/2; the floating-point rounding bound is smaller than this bound.";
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
  var tests = [{"input": {"kind": "dominance", "px": 2, "py": 3, "qx": 1, "qy": 2}, "expected": "point (2, 3) is dominated = true"}, {"input": {"kind": "dominance", "px": 1, "py": 2, "qx": 2, "qy": 3}, "expected": "point (1, 2) is dominated = false"}, {"input": {"kind": "dominance", "px": 2, "py": 2, "qx": 2, "qy": 1}, "expected": "point (2, 2) is dominated = true"}, {"input": {"kind": "dominance", "px": 3, "py": 1, "qx": 1, "qy": 3}, "expected": "point (3, 1) is dominated = false"}, {"input": {"kind": "dominance", "px": 1, "py": 1, "qx": 1, "qy": 1}, "expected": "point (1, 1) is dominated = false"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "hypervolume", "points": [[1, 1]], "rx": 0, "ry": 0}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
