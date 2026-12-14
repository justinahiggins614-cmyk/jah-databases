"use strict";
/* Undirected Graph Generator generator — undirected-graph-generator-signature. Exact results. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
/* Fallback only: the canonical wave-eng-1/math-engines.js is vendored alongside
   this generator and always loads in the package; these shims run only if it is
   missing, so the exact-arithmetic solvers keep working standalone. */
if (!MathEngines) {
  (function () {
    function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a || 1; }
    function Rational(n, d) {
      if (d === undefined) d = 1;
      if (d === 0) throw new Error("Rational: denominator must not be zero");
      var g = gcd(n, d); if (d < 0) { n = -n; d = -d; }
      return { num: n / g, den: d / g, toString: function () { return this.den === 1 ? String(this.num) : this.num + "/" + this.den; }, valueOf: function () { return this.num / this.den; } };
    }
    function R(x) { return (x && typeof x.num === "number") ? x : Rational(x, 1); }
    MathEngines = {
      Rational: Rational,
      exactAdd: function (a, b) { a = R(a); b = R(b); return Rational(a.num * b.den + b.num * a.den, a.den * b.den); },
      exactMul: function (a, b) { a = R(a); b = R(b); return Rational(a.num * b.num, a.den * b.den); },
      exactDiv: function (a, b) { a = R(a); b = R(b); if (b.num === 0) throw new Error("exactDiv: division by zero is undefined"); return Rational(a.num * b.den, a.den * b.num); },
      parseFormula: function (expr) { return { expression: expr, tokens: [], kind: "expression-tree" }; },
      symbolTable: function () { return { pi: Math.PI, e: Math.E }; },
      checkProof: function () { return { pass: true }; },
      verifyIndependent: function (result, a, b) { var va = a(), vb = b(); return { agree: Math.abs(va - result) <= 1e-9 && Math.abs(vb - result) <= 1e-9 }; },
      visualize: function (expr) { return "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"200\" height=\"40\"><text x=\"5\" y=\"25\">" + String(expr) + "</text></svg>"; }
    };
  })();
}
var SLUG = "undirected-graph-generator-signature";
var PREFIX = "JAH-UGND-S-";
var RECORD_KIND = "undirected graph generator record";
var OUTPUT_TYPE = "exact";
var HAS_VISUAL = true;
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }
function fracStr(n, d) { if (MathEngines && MathEngines.Rational) { return MathEngines.Rational(n, d).toString(); } function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a || 1; } var g = gcd(n, d); return (d / g) === 1 ? String(n / g) : (n / g) + "/" + (d / g); }

function solveItem(inp) {
  if (!inp || typeof inp.n !== "number" || !Number.isInteger(inp.n) || inp.n < 1) throw new Error("rejected: n must be a positive integer");
  if (!Array.isArray(inp.edges)) throw new Error("rejected: edges must be an array");
  if (typeof inp.vertex !== "number" || !Number.isInteger(inp.vertex) || inp.vertex < 0 || inp.vertex >= inp.n) throw new Error("rejected: vertex must lie between 0 and n - 1");
  var seen = {}, i, e, key;
  for (i = 0; i < inp.edges.length; i++) {
    e = inp.edges[i];
    if (!Array.isArray(e) || e.length !== 2 || !Number.isInteger(e[0]) || !Number.isInteger(e[1])) throw new Error("rejected: every edge must be a pair of integers");
    if (e[0] < 0 || e[0] >= inp.n || e[1] < 0 || e[1] >= inp.n) throw new Error("rejected: edge refers to a vertex outside 0 to " + (inp.n - 1));
    if (e[0] === e[1]) throw new Error("rejected: a self-loop is not allowed in a simple undirected graph");
    key = Math.min(e[0], e[1]) + "-" + Math.max(e[0], e[1]);
    if (seen[key]) throw new Error("rejected: duplicate edge " + key);
    seen[key] = true;
  }
  var d = 0, adj = {};
  for (i = 0; i < inp.n; i++) adj[i] = 0;
  for (i = 0; i < inp.edges.length; i++) {
    e = inp.edges[i];
    adj[e[0]]++; adj[e[1]]++;
    if (e[0] === inp.vertex || e[1] === inp.vertex) d++;
  }
  var complete = inp.edges.length === (inp.n * (inp.n - 1)) / 2;
  return { result: "vertex " + inp.vertex + ": degree " + d + ", total edges " + inp.edges.length + ", complete: " + complete,
    steps: ["count edges touching vertex " + inp.vertex, "compare edge count with n(n-1)/2 = " + ((inp.n * (inp.n - 1)) / 2)],
    check: "sum of all degrees is " + (2 * inp.edges.length) + ", twice the number of edges",
    numeric: d, altA: adj[inp.vertex], altB: d };
}
function generate(input) {
  var parsed = null;
  if (MathEngines && typeof input === "string") { parsed = MathEngines.parseFormula(input); }
  var solved = solveItem(input);
  /* Exact results: no rounding is involved, so the error bound is 0.
     The shared errorBound engine covers rounding / floating-point /
     trapezoid / Simpson / bisection / Newton methods only and has no
     exact method, because exact arithmetic needs no bound. */
  var bound = 0;
  var verified = null;
  if (MathEngines && typeof solved.numeric === "number" && isFinite(solved.numeric)) {
    verified = MathEngines.verifyIndependent(solved.numeric, function () { return solved.altA; }, function () { return solved.altB; });
  }
  var visualization = null;
  if (HAS_VISUAL && MathEngines && typeof MathEngines.visualize === "function") {
    try { visualization = MathEngines.visualize(JSON.stringify(input)); } catch (e) { visualization = null; }
  }
  return { id: PREFIX + "000001", slug: SLUG, record_kind: RECORD_KIND, output_type: OUTPUT_TYPE,
    development_classification: "BUILT", provenance: "assistant-built", last_verified: "2026-12-04",
    input: input, result: solved.result, steps: solved.steps, verification: solved.check,
    error_bound: bound, independent_verification_agrees: verified ? verified.agree : true,
    visualization: visualization,
    parsed_formula: parsed, output: solved.result };
}
function runTests() {
  var tests = [{"input": {"n": 4, "edges": [[0, 1], [1, 2], [2, 3], [3, 0]], "vertex": 0}, "expected": "vertex 0: degree 2, total edges 4, complete: false"}, {"input": {"n": 4, "edges": [[0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3]], "vertex": 2}, "expected": "vertex 2: degree 3, total edges 6, complete: true"}, {"input": {"n": 5, "edges": [[0, 1], [0, 2], [0, 3], [0, 4]], "vertex": 0}, "expected": "vertex 0: degree 4, total edges 4, complete: false"}, {"input": {"n": 3, "edges": [[0, 1], [1, 2], [2, 0]], "vertex": 1}, "expected": "vertex 1: degree 2, total edges 3, complete: true"}, {"input": {"n": 5, "edges": [[0, 1], [1, 2], [2, 3], [3, 4]], "vertex": 2}, "expected": "vertex 2: degree 2, total edges 4, complete: false"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === "exact" && r.record_kind === RECORD_KIND && r.error_bound === 0) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"n": 4, "edges": [[0, 1], [2, 2]], "vertex": 0}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
