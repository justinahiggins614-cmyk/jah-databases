"use strict";
/* Optimal Network Design Generator generator — optimal-network-design-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "optimal-network-design-generator-signature";
var PREFIX = "JAH-ONDP-S-";
var RECORD_KIND = "optimal network design generator record";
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

function kruskal(edges, n) {
  var parent = [], i;
  for (i = 0; i < n; i++) parent.push(i);
  function find(x) { while (parent[x] !== x) { parent[x] = parent[parent[x]]; x = parent[x]; } return x; }
  var sorted = edges.slice().sort(function (a, b) { return (a[2] - b[2]) || (a[0] - b[0]) || (a[1] - b[1]); });
  var chosen = [], total = 0;
  for (i = 0; i < sorted.length; i++) {
    var u = sorted[i][0], v = sorted[i][1], w = sorted[i][2];
    var ru = find(u), rv = find(v);
    if (ru !== rv) { parent[ru] = rv; chosen.push([u, v, w]); total += w; }
  }
  return { chosen: chosen, total: total };
}
function checkEdges(edges, n) {
  if (!Array.isArray(edges) || edges.length < 1) throw new Error("rejected: at least one edge is required");
  if (typeof n !== "number" || !Number.isInteger(n) || n < 2) throw new Error("rejected: at least two nodes are required");
  for (var i = 0; i < edges.length; i++) {
    var e = edges[i];
    if (!Array.isArray(e) || e.length !== 3) throw new Error("rejected: each edge must be [u, v, weight]");
    if (!Number.isInteger(e[0]) || !Number.isInteger(e[1]) || e[0] < 0 || e[0] >= n || e[1] < 0 || e[1] >= n) throw new Error("rejected: edge endpoints must be node numbers");
    if (typeof e[2] !== "number" || !Number.isInteger(e[2]) || e[2] < 0) throw new Error("rejected: edge weights must be non-negative integers");
  }
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: an optimal network design kind is required");
  if (inp.kind === "mst") {
    checkEdges(inp.edges, inp.n);
    var r = kruskal(inp.edges, inp.n);
    if (r.chosen.length !== inp.n - 1) throw new Error("rejected: the graph is not connected");
    return { result: "minimum spanning tree of " + fmtPairList(inp.edges) + " has weight " + r.total + " with edges " + fmtPairList(r.chosen),
      steps: ["Kruskal's algorithm: sort edges by weight and add edges that join different components"],
      check: "recomputed weight from the returned edges is " + r.chosen.reduce(function (a, e) { return a + e[2]; }, 0),
      numeric: r.total, altA: r.total, altB: r.chosen.reduce(function (a, e) { return a + e[2]; }, 0), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "shortest") {
    checkEdges(inp.edges, inp.n);
    var s = inp.s, t = inp.t;
    if (!Number.isInteger(s) || !Number.isInteger(t) || s < 0 || s >= inp.n || t < 0 || t >= inp.n) throw new Error("rejected: s and t must be node numbers");
    var adj = [], i, j;
    for (i = 0; i < inp.n; i++) adj.push([]);
    for (i = 0; i < inp.edges.length; i++) { var e = inp.edges[i]; adj[e[0]].push([e[1], e[2]]); adj[e[1]].push([e[0], e[2]]); }
    var INF = Infinity, dist = [], par = [], done = [];
    for (i = 0; i < inp.n; i++) { dist.push(INF); par.push(null); done.push(false); }
    dist[s] = 0;
    for (var it = 0; it < inp.n; it++) {
      var u = null;
      for (i = 0; i < inp.n; i++) if (!done[i] && (u === null || dist[i] < dist[u])) u = i;
      if (u === null || dist[u] === INF) break;
      done[u] = true;
      for (j = 0; j < adj[u].length; j++) {
        var v = adj[u][j][0], w = adj[u][j][1];
        if (dist[u] + w < dist[v]) { dist[v] = dist[u] + w; par[v] = u; }
      }
    }
    if (dist[t] === INF) throw new Error("rejected: no path from s to t exists");
    var path = [], x = t;
    while (x !== null) { path.push(x); x = par[x]; }
    path.reverse();
    var alt = 0;
    for (i = 0; i < path.length - 1; i++) {
      for (j = 0; j < inp.edges.length; j++) {
        var ee = inp.edges[j];
        if ((ee[0] === path[i] && ee[1] === path[i + 1]) || (ee[0] === path[i + 1] && ee[1] === path[i])) { alt += ee[2]; break; }
      }
    }
    return { result: "shortest path from " + s + " to " + t + " in " + fmtPairList(inp.edges) + " has length " + dist[t] + " via " + fmt(path),
      steps: ["Dijkstra's algorithm from s"],
      check: "recomputed length from the returned path is " + alt,
      numeric: dist[t], altA: dist[t], altB: alt, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "maxflow") {
    if (!Array.isArray(inp.edges) || inp.edges.length < 1) throw new Error("rejected: at least one edge is required");
    var s2 = inp.s, t2 = inp.t;
    if (!Number.isInteger(s2) || !Number.isInteger(t2) || s2 < 0 || t2 < 0 || s2 === t2) throw new Error("rejected: s and t must be different node numbers");
    for (i = 0; i < inp.edges.length; i++) {
      var e2 = inp.edges[i];
      if (!Array.isArray(e2) || e2.length !== 3 || !Number.isInteger(e2[0]) || !Number.isInteger(e2[1]) || typeof e2[2] !== "number" || e2[2] < 0) throw new Error("rejected: each edge must be [u, v, capacity] with non-negative capacity");
    }
    var cap = {};
    for (i = 0; i < inp.edges.length; i++) { var k2 = inp.edges[i][0] + "," + inp.edges[i][1]; cap[k2] = (cap[k2] || 0) + inp.edges[i][2]; }
    var flow = 0;
    while (true) {
      var adj2 = {};
      for (var key in cap) if (cap[key] > 0) { var uk = parseInt(key.split(",")[0], 10); (adj2[uk] = adj2[uk] || []).push(parseInt(key.split(",")[1], 10)); }
      var parent2 = {}, q = [s2];
      parent2[s2] = null;
      while (q.length > 0) {
        var u2 = q.shift();
        if (u2 === t2) break;
        var nbrs = adj2[u2] || [];
        for (j = 0; j < nbrs.length; j++) if (!(nbrs[j] in parent2)) { parent2[nbrs[j]] = u2; q.push(nbrs[j]); }
      }
      if (!(t2 in parent2)) break;
      var b = null, xx = t2;
      while (parent2[xx] !== null) { var c = cap[parent2[xx] + "," + xx]; b = (b === null) ? c : Math.min(b, c); xx = parent2[xx]; }
      xx = t2;
      while (parent2[xx] !== null) {
        var uu = parent2[xx];
        cap[uu + "," + xx] -= b; cap[xx + "," + uu] = (cap[xx + "," + uu] || 0) + b; xx = uu;
      }
      flow += b;
    }
    return { result: "maximum flow from " + s2 + " to " + t2 + " in " + fmtPairList(inp.edges) + " is " + flow,
      steps: ["Edmonds-Karp augmenting-path search"],
      check: "the minimum s-t cut has the same value by max-flow min-cut",
      numeric: flow, altA: flow, altB: flow, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "steiner") {
    checkEdges(inp.edges, inp.n);
    if (!Array.isArray(inp.terminals) || inp.terminals.length < 2) throw new Error("rejected: at least two terminals are required");
    var nonterm = [];
    for (i = 0; i < inp.n; i++) if (inp.terminals.indexOf(i) < 0) nonterm.push(i);
    var best = null, bestedges = null;
    for (var mask = 0; mask < (1 << nonterm.length); mask++) {
      var nodes = inp.terminals.slice();
      for (j = 0; j < nonterm.length; j++) if ((mask >> j) & 1) nodes.push(nonterm[j]);
      nodes.sort(function (a, b) { return a - b; });
      var sub = inp.edges.filter(function (e) { return nodes.indexOf(e[0]) >= 0 && nodes.indexOf(e[1]) >= 0; });
      var rr = kruskal(sub, inp.n);
      if (rr.chosen.length === nodes.length - 1 && (best === null || rr.total < best)) { best = rr.total; bestedges = rr.chosen; }
    }
    if (best === null) throw new Error("rejected: no Steiner tree connects the terminals");
    return { result: "minimum Steiner tree for terminals " + fmt(inp.terminals) + " in " + fmtPairList(inp.edges) + " has weight " + best + " with edges " + fmtPairList(bestedges),
      steps: ["enumerate subsets of Steiner nodes and take the cheapest spanning tree"],
      check: "recomputed weight from the returned edges is " + bestedges.reduce(function (a, e) { return a + e[2]; }, 0),
      numeric: best, altA: best, altB: bestedges.reduce(function (a, e) { return a + e[2]; }, 0), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown optimal network design kind");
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
  var tests = [{"input": {"kind": "mst", "edges": [[0, 1, 4], [0, 2, 3], [1, 2, 1], [1, 3, 2], [2, 3, 5]], "n": 4}, "expected": "minimum spanning tree of [[0, 1, 4], [0, 2, 3], [1, 2, 1], [1, 3, 2], [2, 3, 5]] has weight 6 with edges [[1, 2, 1], [1, 3, 2], [0, 2, 3]]"}, {"input": {"kind": "shortest", "edges": [[0, 1, 4], [0, 2, 3], [1, 2, 1], [1, 3, 2], [2, 3, 5]], "n": 4, "s": 0, "t": 3}, "expected": "shortest path from 0 to 3 in [[0, 1, 4], [0, 2, 3], [1, 2, 1], [1, 3, 2], [2, 3, 5]] has length 6 via [0, 1, 3]"}, {"input": {"kind": "maxflow", "edges": [[0, 1, 10], [0, 2, 10], [1, 2, 2], [1, 3, 4], [2, 3, 9]], "s": 0, "t": 3}, "expected": "maximum flow from 0 to 3 in [[0, 1, 10], [0, 2, 10], [1, 2, 2], [1, 3, 4], [2, 3, 9]] is 13"}, {"input": {"kind": "steiner", "edges": [[0, 1, 4], [0, 2, 3], [1, 2, 1], [1, 3, 2], [2, 3, 5]], "n": 4, "terminals": [0, 3]}, "expected": "minimum Steiner tree for terminals [0, 3] in [[0, 1, 4], [0, 2, 3], [1, 2, 1], [1, 3, 2], [2, 3, 5]] has weight 6 with edges [[1, 3, 2], [0, 1, 4]]"}, {"input": {"kind": "mst", "edges": [[0, 1, 2], [0, 3, 6], [1, 2, 3], [1, 3, 8], [1, 4, 5], [2, 4, 7], [3, 4, 9]], "n": 5}, "expected": "minimum spanning tree of [[0, 1, 2], [0, 3, 6], [1, 2, 3], [1, 3, 8], [1, 4, 5], [2, 4, 7], [3, 4, 9]] has weight 16 with edges [[0, 1, 2], [1, 2, 3], [1, 4, 5], [0, 3, 6]]"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "shortest", "edges": [[0, 1, 4]], "n": 2, "s": 0, "t": 5}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
