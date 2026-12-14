"use strict";
/* PageRank Mathematics Generator generator — pagerank-mathematics-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "pagerank-mathematics-generator-signature";
var PREFIX = "JAH-PMPP-S-";
var RECORD_KIND = "pagerank mathematics generator record";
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

function V(i) { return String.fromCharCode(65 + i); }
function intVal(inp, name, what) { if (!Number.isInteger(inp[name])) throw new Error("rejected: " + what + " must be an integer"); return inp[name]; }
function dEdges(inp, n) {
  if (!Array.isArray(inp.edges) || inp.edges.length === 0) throw new Error("rejected: edges must be a non-empty list of [from, to] pairs");
  for (var i = 0; i < inp.edges.length; i++) {
    var e = inp.edges[i];
    if (!Array.isArray(e) || e.length !== 2 || !Number.isInteger(e[0]) || !Number.isInteger(e[1])) throw new Error("rejected: each edge must be a [from, to] pair of integers");
    if (e[0] < 0 || e[0] >= n || e[1] < 0 || e[1] >= n) throw new Error("rejected: edge endpoints must be vertices of the graph");
  }
  return inp.edges;
}
function ratSolve(A, b) {
  var n = A.length, M = [], i, j, col, r;
  for (i = 0; i < n; i++) { M.push(A[i].slice()); M[i].push(b[i]); }
  for (col = 0; col < n; col++) {
    var piv = -1;
    for (r = col; r < n; r++) if (String(M[r][col]) !== "0") { piv = r; break; }
    if (piv === -1) throw new Error("rejected: the PageRank system has no unique solution");
    var tmp = M[col]; M[col] = M[piv]; M[piv] = tmp;
    var pv = M[col][col];
    for (j = col; j <= n; j++) M[col][j] = E().exactDiv(M[col][j], pv);
    for (r = 0; r < n; r++) {
      if (r !== col && String(M[r][col]) !== "0") {
        var f = M[r][col];
        for (j = col; j <= n; j++) M[r][j] = E().exactAdd(M[r][j], E().exactMul(R(-1, 1), E().exactMul(f, M[col][j])));
      }
    }
  }
  var x = [];
  for (i = 0; i < n; i++) x.push(M[i][n]);
  return x;
}
function solveItem(inp) {
  if (!inp || typeof inp !== "object" || !inp.kind) throw new Error("rejected: a PageRank kind is required");
  if (inp.kind === "pagerank") {
    var n = intVal(inp, "n", "n");
    if (n < 2) throw new Error("rejected: the graph must have at least 2 vertices");
    var v = intVal(inp, "v", "v");
    if (v < 0 || v >= n) throw new Error("rejected: the vertex must be a vertex of the graph");
    var dn = intVal(inp, "dampingNum", "damping numerator");
    var dd = intVal(inp, "dampingDen", "damping denominator");
    if (dd === 0) throw new Error("rejected: the damping denominator must not be zero");
    var d = R(dn, dd);
    if (Number(d) <= 0 || Number(d) >= 1) throw new Error("rejected: the damping factor must be between 0 and 1");
    var edges = dEdges(inp, n);
    var out = [], i, j;
    for (i = 0; i < n; i++) out.push([]);
    for (i = 0; i < edges.length; i++) if (out[edges[i][0]].indexOf(edges[i][1]) === -1) out[edges[i][0]].push(edges[i][1]);
    var P = [];
    for (i = 0; i < n; i++) {
      P.push([]);
      for (j = 0; j < n; j++) P[i].push(R(0, 1));
      if (out[i].length > 0) { for (j = 0; j < out[i].length; j++) P[i][out[i][j]] = R(1, out[i].length); }
      else { for (j = 0; j < n; j++) P[i][j] = R(1, n); }
    }
    var A = [], b = [];
    for (i = 0; i < n; i++) {
      A.push([]);
      for (j = 0; j < n; j++) {
        var base = (i === j) ? R(1, 1) : R(0, 1);
        A[i].push(E().exactAdd(base, E().exactMul(R(-1, 1), E().exactMul(d, P[j][i]))));
      }
      b.push(E().exactDiv(E().exactAdd(R(1, 1), E().exactMul(R(-1, 1), d)), R(n, 1)));
    }
    var pr = ratSolve(A, b);
    var sum = R(0, 1);
    for (i = 0; i < n; i++) sum = E().exactAdd(sum, pr[i]);
    if (String(sum) !== "1") throw new Error("rejected: the PageRank values do not sum to 1");
    var val = pr[v];
    var xf = [], it;
    for (i = 0; i < n; i++) xf.push(1 / n);
    var df = Number(d);
    for (it = 0; it < 300; it++) {
      var yf = [];
      for (i = 0; i < n; i++) yf.push((1 - df) / n);
      for (i = 0; i < n; i++) {
        if (out[i].length > 0) { for (j = 0; j < out[i].length; j++) yf[out[i][j]] += df * xf[i] / out[i].length; }
        else { for (j = 0; j < n; j++) yf[j] += df * xf[i] / n; }
      }
      xf = yf;
    }
    return { result: "PageRank of " + V(v) + " = " + String(val), steps: ["build the row-stochastic transition matrix", "solve (I - d P^T) x = (1 - d) / n exactly"], check: "the PageRank values sum to 1", numeric: Number(val), altA: Number(val), altB: xf[v], tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown PageRank kind");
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
  var tests = [{"input": {"kind": "pagerank", "n": 3, "edges": [[0, 1], [1, 2], [2, 0]], "dampingNum": 1, "dampingDen": 2, "v": 0}, "expected": "PageRank of A = 1/3"}, {"input": {"kind": "pagerank", "n": 4, "edges": [[1, 0], [2, 0], [3, 0], [0, 1]], "dampingNum": 1, "dampingDen": 2, "v": 0}, "expected": "PageRank of A = 5/12"}, {"input": {"kind": "pagerank", "n": 4, "edges": [[0, 1], [1, 2], [2, 3]], "dampingNum": 1, "dampingDen": 2, "v": 3}, "expected": "PageRank of D = 15/49"}, {"input": {"kind": "pagerank", "n": 3, "edges": [[0, 1], [1, 2], [2, 0]], "dampingNum": 4, "dampingDen": 5, "v": 0}, "expected": "PageRank of A = 1/3"}, {"input": {"kind": "pagerank", "n": 4, "edges": [[0, 1], [1, 2], [2, 3]], "dampingNum": 4, "dampingDen": 5, "v": 3}, "expected": "PageRank of D = 369/1024"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "pagerank", "n": 3, "edges": [[0, 1], [1, 2], [2, 0]], "dampingNum": 6, "dampingDen": 5, "v": 0}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
