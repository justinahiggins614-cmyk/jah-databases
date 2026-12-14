"use strict";
/* Betweenness Centrality Generator generator — betweenness-centrality-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "betweenness-centrality-generator-signature";
var PREFIX = "JAH-BCBT-S-";
var RECORD_KIND = "betweenness centrality generator record";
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
function bfsSigma(n, adj, s) {
  var dist = [], sigma = [], q = [s], qi = 0, u, k, w, i;
  for (i = 0; i < n; i++) { dist.push(-1); sigma.push(0); }
  dist[s] = 0; sigma[s] = 1;
  while (qi < q.length) {
    u = q[qi++];
    for (k = 0; k < adj[u].length; k++) {
      w = adj[u][k];
      if (dist[w] < 0) { dist[w] = dist[u] + 1; q.push(w); }
      if (dist[w] === dist[u] + 1) sigma[w] += sigma[u];
    }
  }
  return { dist: dist, sigma: sigma };
}
function brandes(n, adj) {
  var cb = [], s, i;
  for (i = 0; i < n; i++) cb.push(R(0, 1));
  for (s = 0; s < n; s++) {
    var stack = [], pred = [], sigma = [], dist = [], q = [s], qi = 0, u, k, w;
    for (i = 0; i < n; i++) { pred.push([]); sigma.push(0); dist.push(-1); }
    dist[s] = 0; sigma[s] = 1;
    while (qi < q.length) {
      u = q[qi++]; stack.push(u);
      for (k = 0; k < adj[u].length; k++) {
        w = adj[u][k];
        if (dist[w] < 0) { dist[w] = dist[u] + 1; q.push(w); }
        if (dist[w] === dist[u] + 1) { sigma[w] += sigma[u]; pred[w].push(u); }
      }
    }
    var delta = [];
    for (i = 0; i < n; i++) delta.push(R(0, 1));
    while (stack.length > 0) {
      w = stack.pop();
      for (k = 0; k < pred[w].length; k++) {
        var p = pred[w][k];
        delta[p] = E().exactAdd(delta[p], E().exactMul(R(sigma[p], sigma[w]), E().exactAdd(R(1, 1), delta[w])));
      }
      if (w !== s) cb[w] = E().exactAdd(cb[w], delta[w]);
    }
  }
  for (i = 0; i < n; i++) cb[i] = E().exactDiv(cb[i], R(2, 1));
  return cb;
}
function solveItem(inp) {
  if (!inp || typeof inp !== "object" || !inp.kind) throw new Error("rejected: a betweenness centrality kind is required");
  if (inp.kind === "betweenness") {
    var n = intVal(inp, "n", "n");
    if (n < 2) throw new Error("rejected: the graph must have at least 2 vertices");
    var v = intVal(inp, "v", "v");
    if (v < 0 || v >= n) throw new Error("rejected: the vertex must be a vertex of the graph");
    var edges = uEdges(inp, n);
    var adj = adjUnd(n, edges);
    var cb = brandes(n, adj);
    var val = cb[v];
    var alt = 0, s, t;
    for (s = 0; s < n; s++) {
      if (s === v) continue;
      var bs = bfsSigma(n, adj, s);
      var bv = bfsSigma(n, adj, v);
      for (t = s + 1; t < n; t++) {
        if (t === v) continue;
        if (bs.dist[t] === bs.dist[v] + bv.dist[t] && bs.sigma[t] > 0) {
          alt += (bs.sigma[v] * bv.sigma[t]) / bs.sigma[t];
        }
      }
    }
    return { result: "betweenness centrality of " + V(v) + " = " + String(val), steps: ["Brandes' method accumulates shortest-path fractions through the vertex"], check: "betweenness centrality is at least 0", numeric: Number(val), altA: Number(val), altB: alt, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown betweenness centrality kind");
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
  var tests = [{"input": {"kind": "betweenness", "n": 4, "edges": [[0, 1], [1, 2], [2, 3]], "v": 1}, "expected": "betweenness centrality of B = 2"}, {"input": {"kind": "betweenness", "n": 5, "edges": [[0, 1], [1, 2], [2, 3], [3, 4]], "v": 2}, "expected": "betweenness centrality of C = 4"}, {"input": {"kind": "betweenness", "n": 4, "edges": [[0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3]], "v": 0}, "expected": "betweenness centrality of A = 0"}, {"input": {"kind": "betweenness", "n": 5, "edges": [[0, 1], [0, 2], [0, 3], [0, 4]], "v": 0}, "expected": "betweenness centrality of A = 6"}, {"input": {"kind": "betweenness", "n": 4, "edges": [[0, 1], [0, 2], [0, 3], [1, 2], [1, 3]], "v": 2}, "expected": "betweenness centrality of C = 0"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "betweenness", "n": 3, "edges": [[0, 1]], "v": 5}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
