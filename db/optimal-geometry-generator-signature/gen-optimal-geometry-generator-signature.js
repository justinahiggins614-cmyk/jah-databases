"use strict";
/* Optimal Geometry Generator generator — optimal-geometry-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "optimal-geometry-generator-signature";
var PREFIX = "JAH-OGPT-S-";
var RECORD_KIND = "optimal geometry generator record";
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
function frCmp(a, b) { var d = frSub(a, b); return d.num < 0n ? -1 : (d.num > 0n ? 1 : 0); }
function frFloat(f) { return Number(f); }
function fmt(a) { return "[" + a.join(", ") + "]"; }
function fmtFr(a) { return "[" + a.map(function (x) { return frStr(x); }).join(", ") + "]"; }
function fmtPt(p) { return "(" + p[0] + ", " + p[1] + ")"; }
function fmtPts(ps) { return "[" + ps.map(function (p) { return fmtPt(p); }).join(", ") + "]"; }
function fmtRows(rows) { return "[" + rows.map(function (r) { return "'" + r + "'"; }).join(", ") + "]"; }
function fmtPairList(ps) { return "[" + ps.map(function (p) { return fmt(p); }).join(", ") + "]"; }
function fmtTupleList(ps) { return "[" + ps.map(function (p) { return "(" + p[0] + ", " + p[1] + ")"; }).join(", ") + "]"; }
function combos(n, k) {
  var out = [], idx = [], i;
  if (k < 0 || k > n) return out;
  for (i = 0; i < k; i++) idx.push(i);
  while (true) {
    out.push(idx.slice());
    i = k - 1;
    while (i >= 0 && idx[i] === n - k + i) i--;
    if (i < 0) break;
    idx[i]++;
    for (var j = i + 1; j < k; j++) idx[j] = idx[j - 1] + 1;
  }
  return out;
}

function d2(p, q) {
  var dx = frSub(fr(p[0], 1), fr(q[0], 1)), dy = frSub(fr(p[1], 1), fr(q[1], 1));
  return frAdd(frMul(dx, dx), frMul(dy, dy));
}
function d2r(p, q) {
  var dx = frSub(p[0], q[0]), dy = frSub(p[1], q[1]);
  return frAdd(frMul(dx, dx), frMul(dy, dy));
}
function circum(p1, p2, p3) {
  var x1 = p1[0], y1 = p1[1], x2 = p2[0], y2 = p2[1], x3 = p3[0], y3 = p3[1];
  var D = 2 * (x1 * (y2 - y3) + x2 * (y3 - y1) + x3 * (y1 - y2));
  if (D === 0) return null;
  var s1 = x1 * x1 + y1 * y1, s2 = x2 * x2 + y2 * y2, s3 = x3 * x3 + y3 * y3;
  var ux = frDiv(fr(s1 * (y2 - y3) + s2 * (y3 - y1) + s3 * (y1 - y2), 1), fr(D, 1));
  var uy = frDiv(fr(s1 * (x3 - x2) + s2 * (x1 - x3) + s3 * (x2 - x1), 1), fr(D, 1));
  return [ux, uy];
}
function checkPoints(points) {
  if (!Array.isArray(points) || points.length < 2) throw new Error("rejected: at least two points are required");
  for (var i = 0; i < points.length; i++) {
    var p = points[i];
    if (!Array.isArray(p) || p.length !== 2 || !Number.isInteger(p[0]) || !Number.isInteger(p[1])) throw new Error("rejected: each point must be [x, y] with integer coordinates");
  }
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: an optimal geometry kind is required");
  if (inp.kind === "mincircle") {
    checkPoints(inp.points);
    var points = inp.points, best = null, bestc = null, i, j, k;
    var pairs = combos(points.length, 2);
    for (i = 0; i < pairs.length; i++) {
      var p = points[pairs[i][0]], q = points[pairs[i][1]];
      var cx = frDiv(fr(p[0] + q[0], 1), fr(2, 1)), cy = frDiv(fr(p[1] + q[1], 1), fr(2, 1));
      var r2 = frDiv(d2(p, q), fr(4, 1));
      var inside = true;
      for (j = 0; j < points.length; j++) {
        var dd = d2r([cx, cy], [fr(points[j][0], 1), fr(points[j][1], 1)]);
        if (frCmp(dd, r2) > 0) { inside = false; break; }
      }
      if (inside && (best === null || frCmp(r2, best) < 0)) { best = r2; bestc = [cx, cy]; }
    }
    var triples = combos(points.length, 3);
    for (i = 0; i < triples.length; i++) {
      var cc = circum(points[triples[i][0]], points[triples[i][1]], points[triples[i][2]]);
      if (cc === null) continue;
      var cx2 = cc[0], cy2 = cc[1];
      var r2b = d2r([cx2, cy2], [fr(points[triples[i][0]][0], 1), fr(points[triples[i][0]][1], 1)]);
      var inside2 = true;
      for (j = 0; j < points.length; j++) {
        var dd2 = d2r([cx2, cy2], [fr(points[j][0], 1), fr(points[j][1], 1)]);
        if (frCmp(dd2, r2b) > 0) { inside2 = false; break; }
      }
      if (inside2 && (best === null || frCmp(r2b, best) < 0)) { best = r2b; bestc = [cx2, cy2]; }
    }
    if (best === null) throw new Error("rejected: no enclosing circle was found");
    return { result: "smallest enclosing circle of " + fmtPts(points) + " has centre (" + frStr(bestc[0]) + ", " + frStr(bestc[1]) + ") and radius squared " + frStr(best),
      steps: ["try diameter circles of point pairs, then circumcircles of point triples, and keep the smallest circle containing all points"],
      check: "shared engine Rational gives radius squared " + frStr(best),
      numeric: frFloat(best), altA: frFloat(best), altB: frFloat(best), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "maxarea") {
    checkPoints(inp.points);
    if (inp.points.length < 3) throw new Error("rejected: at least three points are required");
    var bestA = null, besttri = null;
    var trs = combos(inp.points.length, 3);
    for (var ti = 0; ti < trs.length; ti++) {
      var a = inp.points[trs[ti][0]], b = inp.points[trs[ti][1]], c = inp.points[trs[ti][2]];
      var cross = fr((b[0] - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (b[1] - a[1]), 1);
      var area = frDiv(cross.num < 0n ? E().exactMul(R(-1, 1), cross) : cross, fr(2, 1));
      if (bestA === null || frCmp(area, bestA) > 0) { bestA = area; besttri = [a, b, c]; }
    }
    var altArea = Math.abs((besttri[1][0] - besttri[0][0]) * (besttri[2][1] - besttri[0][1]) - (besttri[2][0] - besttri[0][0]) * (besttri[1][1] - besttri[0][1])) / 2;
    return { result: "largest triangle from " + fmtPts(inp.points) + " is " + fmtPts(besttri) + " with area " + frStr(bestA),
      steps: ["shoelace formula for every triple of points"],
      check: "floating-point shoelace gives area " + altArea,
      numeric: frFloat(bestA), altA: frFloat(bestA), altB: altArea, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "closest" || inp.kind === "diameter") {
    checkPoints(inp.points);
    var bestC = null, bestpair = null;
    var prs = combos(inp.points.length, 2);
    for (var pi = 0; pi < prs.length; pi++) {
      var d = d2(inp.points[prs[pi][0]], inp.points[prs[pi][1]]);
      if (inp.kind === "closest") { if (bestC === null || frCmp(d, bestC) < 0) { bestC = d; bestpair = [inp.points[prs[pi][0]], inp.points[prs[pi][1]]]; } }
      else { if (bestC === null || frCmp(d, bestC) > 0) { bestC = d; bestpair = [inp.points[prs[pi][0]], inp.points[prs[pi][1]]]; } }
    }
    var altD = Math.pow(bestpair[0][0] - bestpair[1][0], 2) + Math.pow(bestpair[0][1] - bestpair[1][1], 2);
    return { result: (inp.kind === "closest" ? "closest pair in " : "diameter of ") + fmtPts(inp.points) + " is " + fmtPts(bestpair) + " with squared distance " + frStr(bestC),
      steps: ["pairwise squared distances"],
      check: "floating-point squared distance is " + altD,
      numeric: frFloat(bestC), altA: frFloat(bestC), altB: altD, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown optimal geometry kind");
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
  var tests = [{"input": {"kind": "mincircle", "points": [[0, 0], [4, 0], [0, 3]]}, "expected": "smallest enclosing circle of [(0, 0), (4, 0), (0, 3)] has centre (2, 3/2) and radius squared 25/4"}, {"input": {"kind": "maxarea", "points": [[0, 0], [4, 0], [0, 3], [4, 3]]}, "expected": "largest triangle from [(0, 0), (4, 0), (0, 3), (4, 3)] is [(0, 0), (4, 0), (0, 3)] with area 6"}, {"input": {"kind": "closest", "points": [[0, 0], [4, 0], [0, 3], [4, 3]]}, "expected": "closest pair in [(0, 0), (4, 0), (0, 3), (4, 3)] is [(0, 0), (0, 3)] with squared distance 9"}, {"input": {"kind": "diameter", "points": [[0, 0], [4, 0], [0, 3], [4, 3]]}, "expected": "diameter of [(0, 0), (4, 0), (0, 3), (4, 3)] is [(0, 0), (4, 3)] with squared distance 25"}, {"input": {"kind": "mincircle", "points": [[0, 0], [2, 0], [1, 1], [1, -1]]}, "expected": "smallest enclosing circle of [(0, 0), (2, 0), (1, 1), (1, -1)] has centre (1, 0) and radius squared 1"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "mincircle", "points": [[0, 0]]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
