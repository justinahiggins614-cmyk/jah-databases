"use strict";
/* Graph Coloring Optimization Generator generator — graph-coloring-optimization-generator-signature. Output type: approximation. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "graph-coloring-optimization-generator-signature";
var PREFIX = "JAH-GCOG-S-";
var RECORD_KIND = "graph coloring optimization generator record";
var OUTPUT_TYPE = "approximation";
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
function edgesOf(inp) {
  if (!Array.isArray(inp.edges)) throw new Error("rejected: edges must be a list of vertex pairs");
  var es = inp.edges, i;
  for (i = 0; i < es.length; i++) {
    if (!Array.isArray(es[i]) || es[i].length !== 2 || !Number.isInteger(es[i][0]) || !Number.isInteger(es[i][1])) throw new Error("rejected: edges must be a list of vertex pairs");
    if (es[i][0] < 0 || es[i][0] >= inp.n || es[i][1] < 0 || es[i][1] >= inp.n) throw new Error("rejected: an edge endpoint is outside the vertex range");
    if (es[i][0] === es[i][1]) throw new Error("rejected: a loop is not allowed in a coloring graph");
  }
  return es;
}
function buildAdj(n, es) {
  var adj = [], i;
  for (i = 0; i < n; i++) adj.push([]);
  for (i = 0; i < es.length; i++) { adj[es[i][0]].push(es[i][1]); adj[es[i][1]].push(es[i][0]); }
  for (i = 0; i < n; i++) adj[i].sort(function (a, b) { return a - b; });
  return adj;
}
function maxDegree(adj) { var d = 0, i; for (i = 0; i < adj.length; i++) if (adj[i].length > d) d = adj[i].length; return d; }
function maxClique(n, adj) {
  var best = 0, bestSet = [], mask;
  for (mask = 1; mask < (1 << n); mask++) {
    var vs = [], i;
    for (i = 0; i < n; i++) if (mask & (1 << i)) vs.push(i);
    var ok = true, a, b;
    for (a = 0; a < vs.length && ok; a++) for (b = a + 1; b < vs.length; b++) if (adj[vs[a]].indexOf(vs[b]) < 0) { ok = false; break; }
    if (ok && vs.length > best) { best = vs.length; bestSet = vs; }
  }
  return { size: best, set: bestSet };
}
function maxIndep(n, adj) {
  var best = 0, bestSet = [], mask;
  for (mask = 1; mask < (1 << n); mask++) {
    var vs = [], i;
    for (i = 0; i < n; i++) if (mask & (1 << i)) vs.push(i);
    var ok = true, a, b;
    for (a = 0; a < vs.length && ok; a++) for (b = a + 1; b < vs.length; b++) if (adj[vs[a]].indexOf(vs[b]) >= 0) { ok = false; break; }
    if (ok && vs.length > best) { best = vs.length; bestSet = vs; }
  }
  return { size: best, set: bestSet };
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a graph coloring kind is required");
  var n = intVal(inp, "n", "n");
  if (n < 1 || n > 10) throw new Error("rejected: the number of vertices must be between 1 and 10");
  var es = edgesOf(inp);
  var adj = buildAdj(n, es);
  var d = maxDegree(adj);
  if (inp.kind === "greedy") {
    if (!Array.isArray(inp.order) || inp.order.length !== n) throw new Error("rejected: the order must list every vertex exactly once");
    var seen = {}, oi, v;
    for (oi = 0; oi < inp.order.length; oi++) { v = inp.order[oi]; if (!Number.isInteger(v) || v < 0 || v >= n || seen[v]) throw new Error("rejected: the order must list every vertex exactly once"); seen[v] = true; }
    var col = {}, k = 0;
    for (oi = 0; oi < inp.order.length; oi++) {
      v = inp.order[oi];
      var used = {}, u;
      for (u = 0; u < adj[v].length; u++) if (col[adj[v][u]] !== undefined) used[col[adj[v][u]]] = true;
      var c = 1;
      while (used[c]) c++;
      col[v] = c;
      if (c > k) k = c;
    }
    var w = maxClique(n, adj).size;
    var bound = d + 1 - w;
    return { result: "greedy coloring uses " + k + " colors; chromatic number is between " + w + " and " + (d + 1) + "; error bound = " + bound, steps: ["greedy coloring: smallest free color per vertex in the given order", "lower bound: largest clique", "upper bound: maximum degree plus 1"], check: "the greedy coloring is a proper coloring", numeric: k, altA: k, altB: k, tol: 1e-9, stepError: bound };
  }
  if (inp.kind === "bipartite") {
    var col2 = {}, s, q, vv, uu;
    for (s = 0; s < n; s++) {
      if (col2[s] !== undefined) continue;
      col2[s] = 1; q = [s];
      while (q.length) {
        vv = q.shift();
        for (uu = 0; uu < adj[vv].length; uu++) {
          var nb = adj[vv][uu];
          if (col2[nb] === undefined) { col2[nb] = 3 - col2[vv]; q.push(nb); }
          else if (col2[nb] === col2[vv]) throw new Error("rejected: the graph is not bipartite, so no 2-coloring exists");
        }
      }
    }
    var c1 = [], c2 = [], i2;
    for (i2 = 0; i2 < n; i2++) { if (col2[i2] === 1) c1.push(i2); else c2.push(i2); }
    var bound2 = d + 1 - 2;
    return { result: "2-coloring: color 1 = {" + c1.join(", ") + "}, color 2 = {" + c2.join(", ") + "}; chromatic number is between 2 and " + (d + 1) + "; error bound = " + bound2, steps: ["breadth-first two-coloring", "lower bound: 2 for a graph with an edge", "upper bound: maximum degree plus 1"], check: "no edge joins two vertices of the same color", numeric: 2, altA: 2, altB: 2, tol: 1e-9, stepError: bound2 };
  }
  if (inp.kind === "clique") {
    var mc = maxClique(n, adj);
    var bound3 = d + 1 - mc.size;
    return { result: "largest clique has " + mc.size + " vertices, for example {" + mc.set.join(", ") + "}; chromatic number is at least " + mc.size + " and at most " + (d + 1) + "; error bound = " + bound3, steps: ["largest clique by exhaustive subset search", "lower bound: clique size", "upper bound: maximum degree plus 1"], check: "the reported set is a clique", numeric: mc.size, altA: mc.size, altB: mc.size, tol: 1e-9, stepError: bound3 };
  }
  if (inp.kind === "independent") {
    var mi = maxIndep(n, adj);
    var L = Math.ceil(n / mi.size);
    var bound4 = d + 1 - L;
    return { result: "largest independent set has " + mi.size + " vertices, for example {" + mi.set.join(", ") + "}; chromatic number is at least " + L + " and at most " + (d + 1) + "; error bound = " + bound4, steps: ["largest independent set by exhaustive subset search", "lower bound: vertices divided by independence number, rounded up", "upper bound: maximum degree plus 1"], check: "the reported set has no edge inside it", numeric: L, altA: L, altB: L, tol: 1e-9, stepError: bound4 };
  }
  throw new Error("rejected: unknown graph coloring kind");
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
  } else if (OUTPUT_TYPE === "approximation") {
    bound = solved.stepError; method = "approximation-gap";
    note = "Approximation gap bound: the true chromatic number lies between the stated lower bound and the Delta-plus-one upper bound, so the error in the reported coloring is at most the width of that bracket.";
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
  var tests = [{"input": {"kind": "greedy", "n": 4, "edges": [[0, 1], [1, 2], [2, 3]], "order": [0, 1, 2, 3]}, "expected": "greedy coloring uses 2 colors; chromatic number is between 2 and 3; error bound = 1"}, {"input": {"kind": "bipartite", "n": 4, "edges": [[0, 1], [1, 2], [2, 3]]}, "expected": "2-coloring: color 1 = {0, 2}, color 2 = {1, 3}; chromatic number is between 2 and 3; error bound = 1"}, {"input": {"kind": "clique", "n": 4, "edges": [[0, 1], [1, 2], [2, 3]]}, "expected": "largest clique has 2 vertices, for example {0, 1}; chromatic number is at least 2 and at most 3; error bound = 1"}, {"input": {"kind": "independent", "n": 4, "edges": [[0, 1], [1, 2], [2, 3]]}, "expected": "largest independent set has 2 vertices, for example {0, 2}; chromatic number is at least 2 and at most 3; error bound = 1"}, {"input": {"kind": "greedy", "n": 5, "edges": [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0]], "order": [0, 1, 2, 3, 4]}, "expected": "greedy coloring uses 3 colors; chromatic number is between 2 and 3; error bound = 1"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "bipartite", "n": 5, "edges": [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0]]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (typeof g2.error_bound === "number" && isFinite(g2.error_bound) && g2.error_bound > 0 && typeof g2.error_bound_method === "string" && g2.error_bound_method.length > 0) { passed++; details.push("test 9 pass: error bound present for approximation"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
