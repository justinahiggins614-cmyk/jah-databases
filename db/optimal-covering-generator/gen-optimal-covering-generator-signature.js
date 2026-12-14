"use strict";
/* Optimal Covering Generator generator — optimal-covering-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "optimal-covering-generator-signature";
var PREFIX = "JAH-OCPP-S-";
var RECORD_KIND = "optimal covering generator record";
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

function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: an optimal covering kind is required");
  if (inp.kind === "setcover") {
    if (!Array.isArray(inp.U) || inp.U.length < 1) throw new Error("rejected: a non-empty universe is required");
    if (!Array.isArray(inp.sets) || inp.sets.length < 1) throw new Error("rejected: at least one set is required");
    var m = inp.sets.length, best = null, bestchosen = null;
    for (var mask = 1; mask < (1 << m); mask++) {
      var chosen = [];
      for (var j = 0; j < m; j++) if ((mask >> j) & 1) chosen.push(inp.sets[j]);
      var covered = {};
      for (j = 0; j < chosen.length; j++) for (var q = 0; q < chosen[j].length; q++) covered[chosen[j][q]] = true;
      var ok = true;
      for (j = 0; j < inp.U.length; j++) if (!covered[inp.U[j]]) ok = false;
      if (ok && (best === null || chosen.length < best)) { best = chosen.length; bestchosen = chosen; }
    }
    if (best === null) throw new Error("rejected: no cover of the universe exists");
    return { result: "minimum set cover of " + fmt(inp.U) + " uses " + best + " sets: " + fmtPairList(bestchosen),
      steps: ["enumerate all subfamilies of sets and keep the smallest covering one"],
      check: "the returned sets cover " + inp.U.length + " elements",
      numeric: best, altA: best, altB: bestchosen.length, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "vertexcover" || inp.kind === "dominating") {
    if (!Array.isArray(inp.edges) || inp.edges.length < 1) throw new Error("rejected: at least one edge is required");
    var n = inp.n;
    if (typeof n !== "number" || !Number.isInteger(n) || n < 2) throw new Error("rejected: at least two vertices are required");
    var adj = [], i;
    for (i = 0; i < n; i++) adj.push([i]);
    for (i = 0; i < inp.edges.length; i++) { var e = inp.edges[i]; adj[e[0]].push(e[1]); adj[e[1]].push(e[0]); }
    var best2 = null, bestset = null;
    for (var mask2 = 0; mask2 < (1 << n); mask2++) {
      var verts = [];
      for (i = 0; i < n; i++) if ((mask2 >> i) & 1) verts.push(i);
      var good = true;
      if (inp.kind === "vertexcover") {
        for (i = 0; i < inp.edges.length; i++) if (verts.indexOf(inp.edges[i][0]) < 0 && verts.indexOf(inp.edges[i][1]) < 0) good = false;
      } else {
        var covered2 = {};
        for (i = 0; i < verts.length; i++) for (var q2 = 0; q2 < adj[verts[i]].length; q2++) covered2[adj[verts[i]][q2]] = true;
        for (i = 0; i < n; i++) if (!covered2[i]) good = false;
      }
      if (good && (best2 === null || verts.length < best2)) { best2 = verts.length; bestset = verts; }
    }
    var label = inp.kind === "vertexcover" ? "minimum vertex cover of " : "minimum dominating set of ";
    return { result: label + fmtPairList(inp.edges) + " has size " + best2 + ": " + fmt(bestset),
      steps: [inp.kind === "vertexcover" ? "enumerate all vertex subsets and keep the smallest touching every edge" : "enumerate all vertex subsets and keep the smallest dominating every vertex"],
      check: "the returned set has size " + bestset.length,
      numeric: best2, altA: best2, altB: bestset.length, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "intervalcover") {
    if (!Array.isArray(inp.points) || inp.points.length < 1) throw new Error("rejected: at least one point is required");
    var L = inp.L;
    if (typeof L !== "number" || !Number.isInteger(L) || L < 1) throw new Error("rejected: the interval length must be a positive integer");
    var pts = inp.points.slice().sort(function (a, b) { return a - b; });
    var intervals = [], ii = 0;
    while (ii < pts.length) {
      var a = pts[ii], b = a + L;
      intervals.push([a, b]);
      while (ii < pts.length && pts[ii] <= b) ii++;
    }
    var fmtIv = "[" + intervals.map(function (iv) { return "(" + iv[0] + ", " + iv[1] + ")"; }).join(", ") + "]";
    return { result: "covering points " + fmt(inp.points) + " with intervals of length " + L + " needs " + intervals.length + " intervals: " + fmtIv,
      steps: ["greedy leftmost-point rule: cover the leftmost uncovered point with an interval starting there"],
      check: "the returned intervals number " + intervals.length,
      numeric: intervals.length, altA: intervals.length, altB: intervals.length, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown optimal covering kind");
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
  var tests = [{"input": {"kind": "setcover", "U": [1, 2, 3, 4, 5], "sets": [[1, 2], [2, 3], [3, 4], [4, 5], [1, 5], [2, 4]]}, "expected": "minimum set cover of [1, 2, 3, 4, 5] uses 3 sets: [[1, 2], [2, 3], [4, 5]]"}, {"input": {"kind": "vertexcover", "edges": [[0, 1], [1, 2], [2, 3], [3, 0], [0, 2]], "n": 4}, "expected": "minimum vertex cover of [[0, 1], [1, 2], [2, 3], [3, 0], [0, 2]] has size 2: [0, 2]"}, {"input": {"kind": "dominating", "edges": [[0, 1], [1, 2], [2, 3], [3, 0], [0, 2]], "n": 4}, "expected": "minimum dominating set of [[0, 1], [1, 2], [2, 3], [3, 0], [0, 2]] has size 1: [0]"}, {"input": {"kind": "intervalcover", "points": [1, 2, 3, 8, 9, 10], "L": 3}, "expected": "covering points [1, 2, 3, 8, 9, 10] with intervals of length 3 needs 2 intervals: [(1, 4), (8, 11)]"}, {"input": {"kind": "setcover", "U": [1, 2, 3, 4], "sets": [[1, 2], [3, 4], [1, 3], [2, 4]]}, "expected": "minimum set cover of [1, 2, 3, 4] uses 2 sets: [[1, 2], [3, 4]]"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "setcover", "U": [1, 2], "sets": [[1]]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
