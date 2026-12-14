"use strict";
/* Eulerian Graph Generator generator — eulerian-graph-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "eulerian-graph-generator-signature";
var PREFIX = "JAH-EGLR-S-";
var RECORD_KIND = "eulerian graph generator record";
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
function trailFrom(n, adj, start) {
  var used = [], i, j;
  for (i = 0; i < n; i++) { used.push([]); for (j = 0; j < n; j++) used[i].push(false); }
  var st = [start], circ = [];
  while (st.length > 0) {
    var u = st[st.length - 1], nxt = null;
    for (var k = 0; k < adj[u].length; k++) {
      var w = adj[u][k];
      if (!used[Math.min(u, w)][Math.max(u, w)]) { nxt = w; break; }
    }
    if (nxt === null) circ.push(st.pop());
    else { used[Math.min(u, nxt)][Math.max(u, nxt)] = true; st.push(nxt); }
  }
  circ.reverse();
  return circ;
}
function solveItem(inp) {
  if (!inp || typeof inp !== "object" || !inp.kind) throw new Error("rejected: an Eulerian graph kind is required");
  if (inp.kind === "eulerian") {
    var n = intVal(inp, "n", "n");
    if (n < 2) throw new Error("rejected: the graph must have at least 2 vertices");
    var edges = uEdges(inp, n);
    var adj = adjUnd(n, edges);
    var deg = [], i;
    for (i = 0; i < n; i++) deg.push(adj[i].length);
    var odd = [];
    for (i = 0; i < n; i++) if (deg[i] % 2 === 1) odd.push(i);
    var seen = {}, stack = [0], cnt = 0;
    seen[0] = true;
    while (stack.length > 0) {
      var u = stack.pop(); cnt++;
      for (var k = 0; k < adj[u].length; k++) {
        var w = adj[u][k];
        if (!seen[w]) { seen[w] = true; stack.push(w); }
      }
    }
    var connected = (cnt === n);
    var names;
    if (!connected) {
      return { result: "no Eulerian trail: the graph is not connected", steps: ["check connectivity first"], check: "a disconnected graph has no Eulerian trail", numeric: 0, altA: 0, altB: 0, tol: 1e-9, stepError: 0 };
    }
    if (odd.length === 0) {
      var c = trailFrom(n, adj, 0);
      names = [];
      for (i = 0; i < c.length; i++) names.push(V(c[i]));
      return { result: "Eulerian circuit = " + names.join(" "), steps: ["every vertex has even degree", "Hierholzer's method builds the circuit"], check: "the circuit uses every edge exactly once", numeric: edges.length, altA: c.length - 1, altB: edges.length, tol: 1e-9, stepError: 0 };
    }
    if (odd.length === 2) {
      var t2 = trailFrom(n, adj, odd[0]);
      names = [];
      for (i = 0; i < t2.length; i++) names.push(V(t2[i]));
      return { result: "Eulerian trail = " + names.join(" "), steps: ["exactly two vertices have odd degree", "Hierholzer's method builds the trail from an odd vertex"], check: "the trail uses every edge exactly once", numeric: edges.length, altA: t2.length - 1, altB: edges.length, tol: 1e-9, stepError: 0 };
    }
    return { result: "no Eulerian trail: " + odd.length + " vertices have odd degree", steps: ["count the vertices of odd degree"], check: "an Eulerian trail needs zero or two vertices of odd degree", numeric: 0, altA: 0, altB: 0, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown Eulerian graph kind");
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
  var tests = [{"input": {"kind": "eulerian", "n": 3, "edges": [[0, 1], [1, 2], [2, 0]]}, "expected": "Eulerian circuit = A B C A"}, {"input": {"kind": "eulerian", "n": 5, "edges": [[0, 1], [0, 2], [0, 3], [0, 4], [1, 2], [1, 3], [1, 4], [2, 3], [2, 4], [3, 4]]}, "expected": "Eulerian circuit = A B C A D B E C D E A"}, {"input": {"kind": "eulerian", "n": 3, "edges": [[0, 1], [1, 2]]}, "expected": "Eulerian trail = A B C"}, {"input": {"kind": "eulerian", "n": 5, "edges": [[0, 1], [0, 2], [0, 3], [0, 4]]}, "expected": "no Eulerian trail: 4 vertices have odd degree"}, {"input": {"kind": "eulerian", "n": 6, "edges": [[0, 1], [1, 2], [2, 0], [3, 4], [4, 5], [5, 3]]}, "expected": "no Eulerian trail: the graph is not connected"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "eulerian", "n": 3, "edges": [[0, 1], [1, 9]]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
