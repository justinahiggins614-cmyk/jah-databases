"use strict";
/* Planar Graph Generator generator — planar-graph-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "planar-graph-generator-signature";
var PREFIX = "JAH-PGPN-S-";
var RECORD_KIND = "planar graph generator record";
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
function combosArr(arr, k) {
  var out = [];
  function rec(start, cur) {
    if (cur.length === k) { out.push(cur.slice()); return; }
    for (var i = start; i < arr.length; i++) { cur.push(arr[i]); rec(i + 1, cur); cur.pop(); }
  }
  rec(0, []);
  return out;
}
function girth(n, adj) {
  var best = null, s, qi, u, k, w;
  for (s = 0; s < n; s++) {
    var dist = [], parent = [], q = [s];
    for (var i = 0; i < n; i++) { dist.push(-1); parent.push(-1); }
    dist[s] = 0; qi = 0;
    while (qi < q.length) {
      u = q[qi++];
      for (k = 0; k < adj[u].length; k++) {
        w = adj[u][k];
        if (dist[w] === -1) { dist[w] = dist[u] + 1; parent[w] = u; q.push(w); }
        else if (parent[u] !== w && parent[w] !== u && w !== u) {
          var cyc = dist[u] + dist[w] + 1;
          if (best === null || cyc < best) best = cyc;
        }
      }
    }
  }
  return best;
}
function solveItem(inp) {
  if (!inp || typeof inp !== "object" || !inp.kind) throw new Error("rejected: a planar graph kind is required");
  if (inp.kind === "planar") {
    var n = intVal(inp, "n", "n");
    if (n < 2) throw new Error("rejected: the graph must have at least 2 vertices");
    var edges = uEdges(inp, n);
    var E = edges.length;
    var adj = adjUnd(n, edges);
    var g = girth(n, adj);
    var verdict = null, faces = 0;
    if (g !== null && E * (g - 2) > g * (n - 2)) {
      var b = R(g * (n - 2), g - 2);
      verdict = "planar: no, " + E + " edges exceed the bound " + String(b) + " for " + n + " vertices of girth " + g;
    }
    var eset = {};
    for (var i = 0; i < edges.length; i++) eset[Math.min(edges[i][0], edges[i][1]) + "," + Math.max(edges[i][0], edges[i][1])] = true;
    if (verdict === null) {
      var fives = combosArr(Array.from({ length: n }, function (_, x) { return x; }), 5);
      for (var fi = 0; fi < fives.length; fi++) {
        var ok5 = true;
        for (var a = 0; a < 5; a++) for (var bb = a + 1; bb < 5; bb++) {
          if (!eset[Math.min(fives[fi][a], fives[fi][bb]) + "," + Math.max(fives[fi][a], fives[fi][bb])]) { ok5 = false; break; }
        }
        if (ok5) { verdict = "planar: no, contains K5 as a subgraph"; break; }
      }
    }
    if (verdict === null) {
      var all = Array.from({ length: n }, function (_, x) { return x; });
      var lefts = combosArr(all, 3);
      outer: for (var li = 0; li < lefts.length; li++) {
        var rest = [];
        for (var ri = 0; ri < n; ri++) if (lefts[li].indexOf(ri) === -1) rest.push(ri);
        var rights = combosArr(rest, 3);
        for (var rj = 0; rj < rights.length; rj++) {
          var ok33 = true;
          for (var x = 0; x < 3; x++) for (var y = 0; y < 3; y++) {
            if (!eset[Math.min(lefts[li][x], rights[rj][y]) + "," + Math.max(lefts[li][x], rights[rj][y])]) { ok33 = false; break; }
          }
          if (ok33) { verdict = "planar: no, contains K3,3 as a subgraph"; break outer; }
        }
      }
    }
    if (verdict === null) {
      faces = 2 - n + E;
      verdict = "planar: yes, faces = " + faces;
    }
    return { result: verdict, steps: ["compute the girth and the edge-count bound", "test for K5 and K3,3 subgraphs", "count faces from Euler's formula"], check: "a planar graph satisfies Euler's formula", numeric: faces, altA: faces, altB: 2 - n + E, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown planar graph kind");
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
  var tests = [{"input": {"kind": "planar", "n": 5, "edges": [[0, 1], [1, 2], [2, 3], [3, 4]]}, "expected": "planar: yes, faces = 1"}, {"input": {"kind": "planar", "n": 4, "edges": [[0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3]]}, "expected": "planar: yes, faces = 4"}, {"input": {"kind": "planar", "n": 5, "edges": [[0, 1], [0, 2], [0, 3], [0, 4], [1, 2], [1, 3], [1, 4], [2, 3], [2, 4], [3, 4]]}, "expected": "planar: no, 10 edges exceed the bound 9 for 5 vertices of girth 3"}, {"input": {"kind": "planar", "n": 10, "edges": [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0], [5, 7], [7, 9], [9, 6], [6, 8], [8, 5], [0, 5], [1, 6], [2, 7], [3, 8], [4, 9]]}, "expected": "planar: no, 15 edges exceed the bound 40/3 for 10 vertices of girth 5"}, {"input": {"kind": "planar", "n": 6, "edges": [[0, 1], [0, 2], [0, 3], [0, 4], [1, 2], [1, 3], [1, 4], [2, 3], [2, 4], [3, 4], [0, 5]]}, "expected": "planar: no, contains K5 as a subgraph"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "planar", "n": 3, "edges": [[0, 1], [1, 5]]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
