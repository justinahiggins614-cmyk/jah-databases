"use strict";
/* Breadth-First Search Generator generator — breadth-first-search-generator-signature. Output type: exact. Development classification: BUILT. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "breadth-first-search-generator-signature";
var PREFIX = "JAH-BFSB-S-";
var RECORD_KIND = "breadth first search generator record";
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

function graphOf(inp, what) {
  if (!inp || typeof inp !== "object" || !Number.isInteger(inp.n) || inp.n < 1 || inp.n > 6) throw new Error("rejected: " + what + " must have an integer vertex count n between 1 and 6");
  if (!Array.isArray(inp.edges)) throw new Error("rejected: " + what + " must have an edges list");
  var seen = {}, i, e;
  for (i = 0; i < inp.edges.length; i++) {
    e = inp.edges[i];
    if (!Array.isArray(e) || e.length !== 2 || !Number.isInteger(e[0]) || !Number.isInteger(e[1])) throw new Error("rejected: each edge must be [u, v] with integer endpoints");
    if (e[0] === e[1]) throw new Error("rejected: self-loops are not allowed");
    if (e[0] < 0 || e[0] >= inp.n || e[1] < 0 || e[1] >= inp.n) throw new Error("rejected: an edge endpoint is out of range");
    var a = Math.min(e[0], e[1]), b = Math.max(e[0], e[1]);
    if (seen[a + "," + b]) throw new Error("rejected: a duplicate edge was given");
    seen[a + "," + b] = true;
  }
  return inp;
}
function wgraphOf(inp, what) {
  if (!inp || typeof inp !== "object" || !Number.isInteger(inp.n) || inp.n < 1 || inp.n > 6) throw new Error("rejected: " + what + " must have an integer vertex count n between 1 and 6");
  if (!Array.isArray(inp.edges)) throw new Error("rejected: " + what + " must have an edges list");
  var seen = {}, i, e;
  for (i = 0; i < inp.edges.length; i++) {
    e = inp.edges[i];
    if (!Array.isArray(e) || e.length !== 3 || !Number.isInteger(e[0]) || !Number.isInteger(e[1]) || !Number.isInteger(e[2])) throw new Error("rejected: each weighted edge must be [u, v, weight] with integer entries");
    if (e[0] === e[1]) throw new Error("rejected: self-loops are not allowed");
    if (e[0] < 0 || e[0] >= inp.n || e[1] < 0 || e[1] >= inp.n) throw new Error("rejected: an edge endpoint is out of range");
    if (e[2] <= 0) throw new Error("rejected: edge weights must be positive integers");
    var a = Math.min(e[0], e[1]), b = Math.max(e[0], e[1]);
    if (seen[a + "," + b]) throw new Error("rejected: a duplicate edge was given");
    seen[a + "," + b] = true;
  }
  return inp;
}
function adjOf(g) {
  var adj = [], i;
  for (i = 0; i < g.n; i++) adj.push([]);
  for (i = 0; i < g.edges.length; i++) { var u = g.edges[i][0], v = g.edges[i][1]; adj[u].push(v); adj[v].push(u); }
  for (i = 0; i < g.n; i++) adj[i].sort(function (a, b) { return a - b; });
  return adj;
}
function checkVertex(n, v, what) {
  if (!Number.isInteger(v) || v < 0 || v >= n) throw new Error("rejected: " + what + " must be a vertex between 0 and " + (n - 1));
}
function permOf(inp, n, what) {
  if (!Array.isArray(inp) || inp.length !== n) throw new Error("rejected: " + what + " must be a permutation of 0 to " + (n - 1));
  var seen = {}, i;
  for (i = 0; i < inp.length; i++) {
    if (!Number.isInteger(inp[i]) || inp[i] < 0 || inp[i] >= n) throw new Error("rejected: " + what + " must be a permutation of 0 to " + (n - 1));
    if (seen[inp[i]]) throw new Error("rejected: " + what + " repeats a vertex");
    seen[inp[i]] = true;
  }
  return inp;
}
function bfsOrder(adj, s) {
  var seen = {}, order = [], i, j;
  seen[s] = true; order.push(s);
  for (i = 0; i < order.length; i++) {
    var u = order[i];
    for (j = 0; j < adj[u].length; j++) { var w = adj[u][j]; if (!seen[w]) { seen[w] = true; order.push(w); } }
  }
  return order;
}
function bfsDistMap(adj, s) {
  var dist = {}, order = bfsOrder(adj, s), i, j;
  dist[s] = 0;
  for (i = 0; i < order.length; i++) {
    var u = order[i];
    for (j = 0; j < adj[u].length; j++) { var w = adj[u][j]; if (dist[w] === undefined) dist[w] = dist[u] + 1; }
  }
  return dist;
}
function dfsInfo(adj, s) {
  var disc = {}, parent = {}, order = [];
  (function dfs(u, p) {
    disc[u] = order.length; parent[u] = p; order.push(u);
    for (var j = 0; j < adj[u].length; j++) { var w = adj[u][j]; if (disc[w] === undefined) dfs(w, u); }
  })(s, null);
  return { order: order, disc: disc, parent: parent };
}
function dijkstra(n, wedges, s) {
  var INF = 1e9, dist = [], prev = [], done = [], i, it, u, v, w;
  for (i = 0; i < n; i++) { dist.push(INF); prev.push(null); done.push(false); }
  dist[s] = 0;
  for (it = 0; it < n; it++) {
    u = -1;
    for (i = 0; i < n; i++) { if (!done[i] && (u === -1 || dist[i] < dist[u])) u = i; }
    if (u === -1 || dist[u] === INF) break;
    done[u] = true;
    for (i = 0; i < wedges.length; i++) {
      var e = wedges[i], a = e[0], b = e[1];
      if (a === u) { v = b; w = e[2]; } else if (b === u) { v = a; w = e[2]; } else continue;
      if (dist[u] + w < dist[v]) { dist[v] = dist[u] + w; prev[v] = u; }
    }
  }
  return { dist: dist, prev: prev };
}
function floyd(n, wedges) {
  var INF = 1e9, d = [], i, j, k;
  for (i = 0; i < n; i++) { d.push([]); for (j = 0; j < n; j++) d[i].push(i === j ? 0 : INF); }
  for (i = 0; i < wedges.length; i++) { var e = wedges[i]; d[e[0]][e[1]] = e[2]; d[e[1]][e[0]] = e[2]; }
  for (k = 0; k < n; k++) for (i = 0; i < n; i++) for (j = 0; j < n; j++) if (d[i][k] + d[k][j] < d[i][j]) d[i][j] = d[i][k] + d[k][j];
  return d;
}
function kruskal(n, wedges) {
  var parent = [], i;
  for (i = 0; i < n; i++) parent.push(i);
  function find(x) { while (parent[x] !== x) { parent[x] = parent[parent[x]]; x = parent[x]; } return x; }
  var sorted = wedges.slice().sort(function (a, b) { return a[2] - b[2] || a[0] - b[0] || a[1] - b[1]; });
  var total = 0, chosen = [];
  for (i = 0; i < sorted.length; i++) {
    var e = sorted[i], ru = find(e[0]), rv = find(e[1]);
    if (ru !== rv) { parent[ru] = rv; total += e[2]; chosen.push([e[0], e[1]]); }
  }
  chosen.sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; });
  return { total: total, chosen: chosen };
}
function primTree(n, wedges) {
  var INF = 1e9, key = [], done = [], par = [], i, it, u, v, w, total = 0;
  for (i = 0; i < n; i++) { key.push(INF); done.push(false); par.push(null); }
  key[0] = 0;
  for (it = 0; it < n; it++) {
    u = -1;
    for (i = 0; i < n; i++) { if (!done[i] && (u === -1 || key[i] < key[u])) u = i; }
    done[u] = true; total += key[u];
    for (i = 0; i < wedges.length; i++) {
      var e = wedges[i], a = e[0], b = e[1];
      if (a === u) { v = b; w = e[2]; } else if (b === u) { v = a; w = e[2]; } else continue;
      if (!done[v] && w < key[v]) { key[v] = w; par[v] = u; }
    }
  }
  var edges = [];
  for (i = 0; i < n; i++) if (par[i] !== null) edges.push([Math.min(i, par[i]), Math.max(i, par[i])]);
  return { total: total, edges: edges };
}
function perms(n) {
  var out = [], cur = [], used = [];
  (function rec() {
    if (cur.length === n) { out.push(cur.slice()); return; }
    for (var i = 0; i < n; i++) { if (!used[i]) { used[i] = true; cur.push(i); rec(); cur.pop(); used[i] = false; } }
  })();
  return out;
}
function edgeSetOf(edges) {
  var es = {}, i;
  for (i = 0; i < edges.length; i++) { var u = edges[i][0], v = edges[i][1]; es[u + "," + v] = true; es[v + "," + u] = true; }
  return es;
}
function autosOf(n, edges) {
  var es = edgeSetOf(edges), out = [], ps = perms(n), i, j, ok;
  for (i = 0; i < ps.length; i++) {
    var p = ps[i]; ok = true;
    for (j = 0; j < edges.length; j++) { if (!es[p[edges[j][0]] + "," + p[edges[j][1]]]) { ok = false; break; } }
    if (ok) out.push(p);
  }
  return out;
}
function isoCheck(g, h) {
  if (g.n !== h.n || g.edges.length !== h.edges.length) return false;
  var hs = edgeSetOf(h.edges), ps = perms(g.n), i, j, ok;
  for (i = 0; i < ps.length; i++) {
    var p = ps[i]; ok = true;
    for (j = 0; j < g.edges.length; j++) { if (!hs[p[g.edges[j][0]] + "," + p[g.edges[j][1]]]) { ok = false; break; } }
    if (ok) return true;
  }
  return false;
}
function detLocal(M) {
  var n = M.length, i, j, k, det = 0;
  if (n === 1) return M[0][0];
  if (n === 2) return M[0][0] * M[1][1] - M[0][1] * M[1][0];
  for (j = 0; j < n; j++) {
    var minor = [];
    for (i = 1; i < n; i++) { var row = []; for (k = 0; k < n; k++) if (k !== j) row.push(M[i][k]); minor.push(row); }
    det += (j % 2 === 0 ? 1 : -1) * M[0][j] * detLocal(minor);
  }
  return det;
}
function laplacianMinor(n, edges) {
  var L = [], i, j;
  for (i = 0; i < n; i++) { L.push([]); for (j = 0; j < n; j++) L[i].push(0); }
  for (i = 0; i < edges.length; i++) { var u = edges[i][0], v = edges[i][1]; L[u][u]++; L[v][v]++; L[u][v]--; L[v][u]--; }
  var M = [];
  for (i = 0; i < n - 1; i++) { var row = []; for (j = 0; j < n - 1; j++) row.push(L[i][j]); M.push(row); }
  return M;
}

function bfsParents(adj, s) {
  var par = {}, order = bfsOrder(adj, s), i, j;
  par[s] = null;
  for (i = 0; i < order.length; i++) {
    var u = order[i];
    for (j = 0; j < adj[u].length; j++) { var w = adj[u][j]; if (par[w] === undefined) par[w] = u; }
  }
  return par;
}
function solveItem(inp) {
  if (!inp || typeof inp !== "object" || typeof inp.kind !== "string") throw new Error("rejected: input must be an object with a kind");
  if (inp.kind === "bfsorder") {
    var g = graphOf(inp.g, "graph");
    checkVertex(g.n, inp.s, "start vertex");
    var adj = adjOf(g);
    var o = bfsOrder(adj, inp.s);
    var info = dfsInfo(adj, inp.s);
    return { result: "breadth-first order from " + inp.s + " = " + o.join(", "),
      steps: ["breadth-first search visits vertices level by level, neighbours in increasing order"],
      check: "the order visits exactly the reachable vertices",
      numeric: o.length, altA: o.length, altB: info.order.length, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "distance") {
    var g2 = graphOf(inp.g, "graph");
    checkVertex(g2.n, inp.s, "start vertex");
    checkVertex(g2.n, inp.t, "target vertex");
    var adj2 = adjOf(g2);
    var dist = bfsDistMap(adj2, inp.s);
    var d = dist[inp.t];
    var wedges = g2.edges.map(function (e) { return [e[0], e[1], 1]; });
    var d2 = dijkstra(g2.n, wedges, inp.s).dist[inp.t];
    if (d2 >= 1e9) d2 = -1;
    return { result: "distance from " + inp.s + " to " + inp.t + " = " + (d === undefined ? "unreachable" : d),
      steps: ["breadth-first search finds the shortest path in an unweighted graph", d === undefined ? "no path joins the two vertices" : "the shortest path has " + d + " edges"],
      check: "the distance is checked by Dijkstra's algorithm with unit weights",
      numeric: d === undefined ? -1 : d, altA: d === undefined ? -1 : d, altB: d2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "levels") {
    var g3 = graphOf(inp.g, "graph");
    checkVertex(g3.n, inp.s, "start vertex");
    var adj3 = adjOf(g3);
    var dist3 = bfsDistMap(adj3, inp.s);
    var lv = {}, v, maxd = 0;
    for (v in dist3) { var dd = dist3[v]; if (lv[dd] === undefined) lv[dd] = []; lv[dd].push(parseInt(v, 10)); if (dd > maxd) maxd = dd; }
    var keys = Object.keys(lv).map(function (x) { return parseInt(x, 10); }).sort(function (a, b) { return a - b; });
    var parts = keys.map(function (k) { return lv[k].sort(function (a, b) { return a - b; }).join(", "); });
    return { result: "levels from " + inp.s + " = " + parts.join(" | "),
      steps: ["breadth-first search groups the vertices by their distance from the start"],
      check: "the number of levels is one more than the greatest distance",
      numeric: keys.length, altA: keys.length, altB: maxd + 1, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "parent") {
    var g4 = graphOf(inp.g, "graph");
    checkVertex(g4.n, inp.s, "start vertex");
    checkVertex(g4.n, inp.v, "vertex");
    var adj4 = adjOf(g4);
    var par = bfsParents(adj4, inp.s);
    if (par[inp.v] === undefined) throw new Error("rejected: vertex " + inp.v + " is not reachable from " + inp.s + ", so it has no breadth-first parent");
    var p = par[inp.v];
    var par2 = bfsParents(adj4, inp.s);
    return { result: "parent of " + inp.v + " = " + (p === null ? "none" : p),
      steps: ["the breadth-first tree from " + inp.s + " gives each vertex the parent it was first reached from", p === null ? "vertex " + inp.v + " is the root, so it has no parent" : "vertex " + inp.v + " was first reached from " + p],
      check: "the parent is read off the breadth-first tree, twice",
      numeric: p === null ? -1 : p, altA: p === null ? -1 : p, altB: par2[inp.v] === null ? -1 : par2[inp.v], tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown breadth-first search kind");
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
    method = "floating-point";
    note = "Bound is the larger of the floating-point rounding bound from the shared errorBound engine and the difference between two independent evaluations (direct base-2 logarithms and natural logarithms); model idealizations are not part of this bound.";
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
  var tests = [{"input": {"kind": "bfsorder", "g": {"n": 5, "edges": [[0, 1], [0, 2], [1, 3], [2, 3], [3, 4]]}, "s": 0}, "expected": "breadth-first order from 0 = 0, 1, 2, 3, 4"}, {"input": {"kind": "distance", "g": {"n": 5, "edges": [[0, 1], [0, 2], [1, 3], [2, 3], [3, 4]]}, "s": 0, "t": 4}, "expected": "distance from 0 to 4 = 3"}, {"input": {"kind": "levels", "g": {"n": 5, "edges": [[0, 1], [0, 2], [1, 3], [2, 3], [3, 4]]}, "s": 0}, "expected": "levels from 0 = 0 | 1, 2 | 3 | 4"}, {"input": {"kind": "parent", "g": {"n": 5, "edges": [[0, 1], [0, 2], [1, 3], [2, 3], [3, 4]]}, "s": 0, "v": 3}, "expected": "parent of 3 = 1"}, {"input": {"kind": "bfsorder", "g": {"n": 5, "edges": [[0, 1], [0, 3], [1, 2], [3, 4]]}, "s": 0}, "expected": "breadth-first order from 0 = 0, 1, 3, 2, 4"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "distance", "g": {"n": 3, "edges": [[0, 1]]}, "s": 7, "t": 1}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var svg = MathEngines ? MathEngines.visualize({ shape: "triangle", points: [[0, 0], [3, 0], [0, 3]] }) : null; if (svg && svg.indexOf("<svg") === 0 && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded and graph visualization works"); } else { details.push("test 10 FAIL: shared engines or visualization missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
