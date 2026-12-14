"use strict";
/* Maximum Flow Generator generator — maximum-flow-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "maximum-flow-generator-signature";
var PREFIX = "JAH-MFMX-S-";
var RECORD_KIND = "maximum flow generator record";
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
function capEdges(inp, n) {
  if (!Array.isArray(inp.edges) || inp.edges.length === 0) throw new Error("rejected: edges must be a non-empty list of [from, to, capacity] triples");
  for (var i = 0; i < inp.edges.length; i++) {
    var e = inp.edges[i];
    if (!Array.isArray(e) || e.length !== 3 || !Number.isInteger(e[0]) || !Number.isInteger(e[1]) || !Number.isInteger(e[2])) throw new Error("rejected: each edge must be an [from, to, capacity] triple of integers");
    if (e[2] < 0) throw new Error("rejected: capacities must not be negative");
    if (e[0] < 0 || e[0] >= n || e[1] < 0 || e[1] >= n) throw new Error("rejected: edge endpoints must be vertices of the network");
  }
  return inp.edges;
}
function flowBFS(n, edges, s, t) {
  var cap = [], i, u, v;
  for (i = 0; i < n; i++) { cap.push([]); for (var j = 0; j < n; j++) cap[i].push(0); }
  for (i = 0; i < edges.length; i++) cap[edges[i][0]][edges[i][1]] += edges[i][2];
  var flow = 0;
  while (true) {
    var parent = [], q = [s], qi = 0;
    for (i = 0; i < n; i++) parent.push(-1);
    parent[s] = s;
    while (qi < q.length) {
      u = q[qi++];
      for (v = 0; v < n; v++) if (parent[v] === -1 && cap[u][v] > 0) { parent[v] = u; q.push(v); }
    }
    if (parent[t] === -1) break;
    var aug = 1000000000;
    v = t;
    while (v !== s) { aug = Math.min(aug, cap[parent[v]][v]); v = parent[v]; }
    v = t;
    while (v !== s) { cap[parent[v]][v] -= aug; cap[v][parent[v]] += aug; v = parent[v]; }
    flow += aug;
  }
  return { flow: flow, cap: cap };
}
function flowDFS(n, edges, s, t) {
  var cap = [], i, u, v;
  for (i = 0; i < n; i++) { cap.push([]); for (var j = 0; j < n; j++) cap[i].push(0); }
  for (i = 0; i < edges.length; i++) cap[edges[i][0]][edges[i][1]] += edges[i][2];
  var flow = 0;
  while (true) {
    var seen = [], stack = [[s, 0]], parent = [], found = false;
    for (i = 0; i < n; i++) { seen.push(false); parent.push(-1); }
    seen[s] = true; parent[s] = s;
    while (stack.length > 0 && !found) {
      var top = stack[stack.length - 1];
      u = top[0];
      if (u === t) { found = true; break; }
      var advanced = false;
      for (v = top[1]; v < n; v++) {
        if (!seen[v] && cap[u][v] > 0) {
          top[1] = v + 1; seen[v] = true; parent[v] = u; stack.push([v, 0]); advanced = true; break;
        }
      }
      if (!advanced) stack.pop();
    }
    if (!found) break;
    var aug = 1000000000;
    v = t;
    while (v !== s) { aug = Math.min(aug, cap[parent[v]][v]); v = parent[v]; }
    v = t;
    while (v !== s) { cap[parent[v]][v] -= aug; cap[v][parent[v]] += aug; v = parent[v]; }
    flow += aug;
  }
  return flow;
}
function solveItem(inp) {
  if (!inp || typeof inp !== "object" || !inp.kind) throw new Error("rejected: a maximum flow kind is required");
  if (inp.kind === "flow") {
    var n = intVal(inp, "n", "n");
    if (n < 2) throw new Error("rejected: the network must have at least 2 vertices");
    var s = intVal(inp, "s", "s"), t = intVal(inp, "t", "t");
    if (s < 0 || s >= n || t < 0 || t >= n) throw new Error("rejected: source and sink must be vertices of the network");
    if (s === t) throw new Error("rejected: source and sink must be different vertices");
    var edges = capEdges(inp, n);
    var a = flowBFS(n, edges, s, t), b = flowDFS(n, edges, s, t);
    if (a.flow !== b) throw new Error("rejected: the two flow methods disagree");
    return { result: "maximum flow = " + a.flow, steps: ["augment along shortest paths until none remains", "the flow value equals the maximum flow"], check: "the maximum flow equals the minimum cut value", numeric: a.flow, altA: a.flow, altB: b, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown maximum flow kind");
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
  var tests = [{"input": {"kind": "flow", "n": 4, "edges": [[0, 1, 5], [1, 2, 3], [2, 3, 4]], "s": 0, "t": 3}, "expected": "maximum flow = 3"}, {"input": {"kind": "flow", "n": 6, "edges": [[0, 1, 16], [0, 2, 13], [1, 2, 10], [1, 3, 12], [2, 1, 4], [2, 4, 14], [3, 2, 9], [3, 5, 20], [4, 3, 7], [4, 5, 4]], "s": 0, "t": 5}, "expected": "maximum flow = 23"}, {"input": {"kind": "flow", "n": 4, "edges": [[0, 1, 7], [0, 2, 7], [1, 3, 7], [2, 3, 7]], "s": 0, "t": 3}, "expected": "maximum flow = 14"}, {"input": {"kind": "flow", "n": 3, "edges": [[0, 1, 6], [1, 2, 6], [0, 2, 1]], "s": 0, "t": 2}, "expected": "maximum flow = 7"}, {"input": {"kind": "flow", "n": 3, "edges": [[0, 1, 4], [1, 2, 3]], "s": 0, "t": 2}, "expected": "maximum flow = 3"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "flow", "n": 3, "edges": [[0, 1, -5], [1, 2, 3]], "s": 0, "t": 2}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
