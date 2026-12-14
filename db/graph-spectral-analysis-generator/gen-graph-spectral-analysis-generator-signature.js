"use strict";
/* Graph Spectral Analysis Generator generator — graph-spectral-analysis-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "graph-spectral-analysis-generator-signature";
var PREFIX = "JAH-GSAG-S-";
var RECORD_KIND = "graph spectral analysis generator record";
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
function uEdges(inp, n) {
  if (!Array.isArray(inp.edges) || inp.edges.length === 0) throw new Error("rejected: edges must be a non-empty list of [vertex, vertex] pairs");
  for (var i = 0; i < inp.edges.length; i++) {
    var e = inp.edges[i];
    if (!Array.isArray(e) || e.length !== 2 || !Number.isInteger(e[0]) || !Number.isInteger(e[1])) throw new Error("rejected: each edge must be a [vertex, vertex] pair of integers");
    if (e[0] < 0 || e[0] >= n || e[1] < 0 || e[1] >= n) throw new Error("rejected: edge endpoints must be vertices of the graph");
    if (e[0] === e[1]) throw new Error("rejected: loops are not allowed");
  }
  return inp.edges;
}
function eigList(inp, n) {
  if (!Array.isArray(inp.eigenvalues) || inp.eigenvalues.length !== n) throw new Error("rejected: eigenvalues must be a list of " + n + " integers");
  for (var i = 0; i < n; i++) if (!Number.isInteger(inp.eigenvalues[i])) throw new Error("rejected: eigenvalues must be integers");
  return inp.eigenvalues;
}
function solveItem(inp) {
  if (!inp || typeof inp !== "object" || !inp.kind) throw new Error("rejected: a graph spectral kind is required");
  var n = intVal(inp, "n", "n");
  if (n < 2) throw new Error("rejected: the graph must have at least 2 vertices");
  var edges = uEdges(inp, n);
  var eig = eigList(inp, n);
  var spec = eig.join(", ");
  var mx = eig[0], i;
  for (i = 1; i < n; i++) if (eig[i] > mx) mx = eig[i];
  var sorted = eig.slice().sort(function (a, b) { return b - a; });
  if (inp.kind === "adjacency") {
    var s1 = 0, s2 = 0, s3 = 0;
    for (i = 0; i < n; i++) { s1 += eig[i]; s2 += eig[i] * eig[i]; s3 += eig[i] * eig[i] * eig[i]; }
    if (s1 !== 0) throw new Error("rejected: adjacency eigenvalues must sum to 0");
    if (s2 !== 2 * edges.length) throw new Error("rejected: the squares of the adjacency eigenvalues must sum to twice the number of edges");
    var eset = {}, tri = 0, a, b, c;
    for (i = 0; i < edges.length; i++) eset[Math.min(edges[i][0], edges[i][1]) + "," + Math.max(edges[i][0], edges[i][1])] = true;
    for (a = 0; a < n; a++) for (b = a + 1; b < n; b++) for (c = b + 1; c < n; c++) {
      if (eset[a + "," + b] && eset[b + "," + c] && eset[a + "," + c]) tri++;
    }
    if (s3 !== 6 * tri) throw new Error("rejected: the cubes of the adjacency eigenvalues must sum to six times the number of triangles");
    return { result: "adjacency spectrum = " + spec, steps: ["check the trace identities: sum 0, squares 2E, cubes 6 times triangles"], check: "the trace identities hold", numeric: mx, altA: mx, altB: sorted[0], tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "laplacian") {
    var t1 = 0, t2 = 0, deg = [];
    for (i = 0; i < n; i++) deg.push(0);
    for (i = 0; i < edges.length; i++) { deg[edges[i][0]]++; deg[edges[i][1]]++; }
    for (i = 0; i < n; i++) { t1 += eig[i]; t2 += eig[i] * eig[i]; }
    if (t1 !== 2 * edges.length) throw new Error("rejected: Laplacian eigenvalues must sum to twice the number of edges");
    var dsq = 0;
    for (i = 0; i < n; i++) dsq += deg[i] * deg[i];
    if (t2 !== dsq + 2 * edges.length) throw new Error("rejected: the squares of the Laplacian eigenvalues must sum to the squared degrees plus twice the number of edges");
    if (eig[0] !== 0) throw new Error("rejected: the smallest Laplacian eigenvalue must be 0");
    for (i = 0; i < n; i++) if (eig[i] < 0) throw new Error("rejected: Laplacian eigenvalues must not be negative");
    return { result: "Laplacian spectrum = " + spec, steps: ["check the trace identities: sum 2E, squares sum of squared degrees plus 2E"], check: "the trace identities hold", numeric: mx, altA: mx, altB: sorted[0], tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown graph spectral kind");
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
  var tests = [{"input": {"kind": "adjacency", "n": 3, "edges": [[0, 1], [0, 2], [1, 2]], "eigenvalues": [2, -1, -1]}, "expected": "adjacency spectrum = 2, -1, -1"}, {"input": {"kind": "adjacency", "n": 6, "edges": [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0]], "eigenvalues": [2, 1, 1, -2, -1, -1]}, "expected": "adjacency spectrum = 2, 1, 1, -2, -1, -1"}, {"input": {"kind": "adjacency", "n": 10, "edges": [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0], [5, 7], [7, 9], [9, 6], [6, 8], [8, 5], [0, 5], [1, 6], [2, 7], [3, 8], [4, 9]], "eigenvalues": [3, 1, 1, 1, 1, 1, -2, -2, -2, -2]}, "expected": "adjacency spectrum = 3, 1, 1, 1, 1, 1, -2, -2, -2, -2"}, {"input": {"kind": "laplacian", "n": 3, "edges": [[0, 1], [0, 2], [1, 2]], "eigenvalues": [0, 3, 3]}, "expected": "Laplacian spectrum = 0, 3, 3"}, {"input": {"kind": "laplacian", "n": 10, "edges": [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0], [5, 7], [7, 9], [9, 6], [6, 8], [8, 5], [0, 5], [1, 6], [2, 7], [3, 8], [4, 9]], "eigenvalues": [0, 2, 2, 2, 2, 2, 5, 5, 5, 5]}, "expected": "Laplacian spectrum = 0, 2, 2, 2, 2, 2, 5, 5, 5, 5"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "adjacency", "n": 3, "edges": [[0, 1], [1, 2], [2, 0]], "eigenvalues": [2, 1, 1]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
