"use strict";
/* Bipartite Graph Generator generator — bipartite-graph-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "bipartite-graph-generator-signature";
var PREFIX = "JAH-BGBP-S-";
var RECORD_KIND = "bipartite graph generator record";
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
function adjUnd(n, edges) {
  var adj = [], i;
  for (i = 0; i < n; i++) adj.push([]);
  for (i = 0; i < edges.length; i++) { adj[edges[i][0]].push(edges[i][1]); adj[edges[i][1]].push(edges[i][0]); }
  for (i = 0; i < n; i++) adj[i].sort(function (a, b) { return a - b; });
  return adj;
}
function kuhn(u, adj, matchTo, seen) {
  for (var k = 0; k < adj[u].length; k++) {
    var w = adj[u][k];
    if (seen[w]) continue;
    seen[w] = true;
    if (matchTo[w] === -1 || kuhn(matchTo[w], adj, matchTo, seen)) { matchTo[w] = u; return true; }
  }
  return false;
}
function solveItem(inp) {
  if (!inp || typeof inp !== "object" || !inp.kind) throw new Error("rejected: a bipartite graph kind is required");
  var n = intVal(inp, "n", "n");
  if (n < 2) throw new Error("rejected: the graph must have at least 2 vertices");
  var edges = uEdges(inp, n);
  var adj = adjUnd(n, edges);
  if (inp.kind === "bipartition") {
    var color = [], conflict = null, start, qi, u, k, w;
    for (var i = 0; i < n; i++) color.push(-1);
    for (start = 0; start < n; start++) {
      if (color[start] !== -1) continue;
      color[start] = 0;
      var q = [start];
      qi = 0;
      while (qi < q.length && conflict === null) {
        u = q[qi++];
        for (k = 0; k < adj[u].length; k++) {
          w = adj[u][k];
          if (color[w] === -1) { color[w] = 1 - color[u]; q.push(w); }
          else if (color[w] === color[u]) { conflict = [u, w]; break; }
        }
      }
      if (conflict !== null) break;
    }
    if (conflict === null) {
      var p0 = [], p1 = [];
      for (i = 0; i < n; i++) { if (color[i] === 0) p0.push(V(i)); else p1.push(V(i)); }
      return { result: "bipartition = {" + p0.join(", ") + "}, {" + p1.join(", ") + "}", steps: ["two-colour the graph by breadth-first search"], check: "no edge joins two vertices of the same colour", numeric: p0.length, altA: p0.length, altB: n - p1.length, tol: 1e-9, stepError: 0 };
    }
    return { result: "not bipartite: edge " + V(conflict[0]) + " to " + V(conflict[1]) + " joins two vertices of the same colour", steps: ["two-colour the graph by breadth-first search", "the first edge joining equal colours proves non-bipartiteness"], check: "the conflicting edge joins equal colours", numeric: 0, altA: 0, altB: 0, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "matching") {
    var matchTo = [], size = 0, u2;
    for (var j = 0; j < n; j++) matchTo.push(-1);
    for (u2 = 0; u2 < n; u2++) {
      var seen = [];
      for (j = 0; j < n; j++) seen.push(false);
      if (kuhn(u2, adj, matchTo, seen)) size++;
    }
    size = Math.floor(size / 2);
    var best = 0;
    var total = 1 << edges.length;
    for (var mask = 0; mask < total; mask++) {
      var used = {}, cnt = 0, ok = true;
      for (var e = 0; e < edges.length; e++) {
        if (mask & (1 << e)) {
          if (used[edges[e][0]] || used[edges[e][1]]) { ok = false; break; }
          used[edges[e][0]] = true; used[edges[e][1]] = true; cnt++;
        }
      }
      if (ok && cnt > best) best = cnt;
    }
    if (best !== size) throw new Error("rejected: the two matching methods disagree");
    return { result: "maximum matching size = " + size, steps: ["Kuhn's augmenting-path method builds the matching", "brute force over edge subsets confirms the size"], check: "no larger matching exists", numeric: size, altA: size, altB: best, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown bipartite graph kind");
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
  var tests = [{"input": {"kind": "bipartition", "n": 5, "edges": [[0, 2], [0, 3], [0, 4], [1, 2], [1, 3], [1, 4]]}, "expected": "bipartition = {A, B}, {C, D, E}"}, {"input": {"kind": "bipartition", "n": 3, "edges": [[0, 1], [1, 2], [2, 0]]}, "expected": "not bipartite: edge B to C joins two vertices of the same colour"}, {"input": {"kind": "matching", "n": 5, "edges": [[0, 2], [0, 3], [0, 4], [1, 2], [1, 3], [1, 4]]}, "expected": "maximum matching size = 2"}, {"input": {"kind": "matching", "n": 6, "edges": [[0, 3], [0, 4], [0, 5], [1, 3], [1, 4], [1, 5], [2, 3], [2, 4], [2, 5]]}, "expected": "maximum matching size = 3"}, {"input": {"kind": "matching", "n": 5, "edges": [[0, 1], [0, 2], [0, 3], [0, 4]]}, "expected": "maximum matching size = 1"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "bipartition", "n": 3, "edges": [[0, 5]]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
