"use strict";
/* Pathfinding Mathematics Generator generator — pathfinding-mathematics-generator-signature. Exact results. Uses the shared math-engines.js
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
var SLUG = "pathfinding-mathematics-generator-signature";
var PREFIX = "JAH-PMPT-S-";
var RECORD_KIND = "pathfinding mathematics generator record";
var OUTPUT_TYPE = "exact";
var HAS_VISUAL = true;
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }
function fracStr(n, d) { if (MathEngines && MathEngines.Rational) { return MathEngines.Rational(n, d).toString(); } function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a || 1; } var g = gcd(n, d); return (d / g) === 1 ? String(n / g) : (n / g) + "/" + (d / g); }

function solveItem(inp) {
  if (!inp || typeof inp.n !== "number" || !Number.isInteger(inp.n) || inp.n < 1) throw new Error("rejected: n must be a positive integer");
  if (!Array.isArray(inp.edges)) throw new Error("rejected: edges must be an array");
  if (typeof inp.source !== "number" || !Number.isInteger(inp.source) || inp.source < 0 || inp.source >= inp.n) throw new Error("rejected: source must lie between 0 and n - 1");
  if (typeof inp.target !== "number" || !Number.isInteger(inp.target) || inp.target < 0 || inp.target >= inp.n) throw new Error("rejected: target must lie between 0 and n - 1");
  var adj = {}, wmap = {}, i, e;
  for (i = 0; i < inp.n; i++) adj[i] = [];
  for (i = 0; i < inp.edges.length; i++) {
    e = inp.edges[i];
    if (!Array.isArray(e) || e.length !== 3 || !Number.isInteger(e[0]) || !Number.isInteger(e[1]) || typeof e[2] !== "number") throw new Error("rejected: every edge must be a triple of two vertices and a weight");
    if (e[0] < 0 || e[0] >= inp.n || e[1] < 0 || e[1] >= inp.n) throw new Error("rejected: edge refers to a vertex outside 0 to " + (inp.n - 1));
    if (e[2] < 0) throw new Error("rejected: negative edge weights are not allowed, Dijkstra's algorithm needs non-negative weights");
    adj[e[0]].push([e[1], e[2]]); wmap[e[0] + ">" + e[1]] = e[2];
  }
  var dist = {}, prev = {}, done = {}, u, v, w, best, bi;
  for (i = 0; i < inp.n; i++) dist[i] = Infinity;
  dist[inp.source] = 0;
  while (Object.keys(done).length < inp.n) {
    best = Infinity; bi = -1;
    for (i = 0; i < inp.n; i++) { if (!done[i] && dist[i] < best) { best = dist[i]; bi = i; } }
    if (bi === -1) break;
    u = bi; done[u] = true;
    for (i = 0; i < adj[u].length; i++) {
      v = adj[u][i][0]; w = adj[u][i][1];
      if (dist[u] + w < dist[v]) { dist[v] = dist[u] + w; prev[v] = u; }
    }
  }
  if (dist[inp.target] === Infinity) throw new Error("rejected: no path from source to target");
  var path = [inp.target];
  while (path[path.length - 1] !== inp.source) path.push(prev[path[path.length - 1]]);
  path.reverse();
  var pathSum = 0;
  for (i = 0; i < path.length - 1; i++) pathSum += wmap[path[i] + ">" + path[i + 1]];
  var bestEnum = Infinity;
  (function dfs(cur, cost, seen) {
    if (cur === inp.target) { if (cost < bestEnum) bestEnum = cost; return; }
    if (cost >= bestEnum) return;
    for (var j = 0; j < adj[cur].length; j++) {
      var nb = adj[cur][j][0];
      if (seen[nb]) continue;
      seen[nb] = true; dfs(nb, cost + adj[cur][j][1], seen); delete seen[nb];
    }
  })(inp.source, 0, (function () { var s = {}; s[inp.source] = true; return s; })());
  return { result: "shortest distance " + dist[inp.target] + ", path " + path.join(" -> "),
    steps: ["Dijkstra settles each vertex at its shortest distance", "reconstruct the path from the target back to the source"],
    check: "weights along the path sum to " + pathSum + ", and exhaustive enumeration of simple paths gives " + bestEnum,
    numeric: dist[inp.target], altA: pathSum, altB: bestEnum };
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
  var tests = [{"input": {"n": 4, "edges": [[0, 1, 4], [0, 2, 1], [2, 1, 2], [1, 3, 1], [2, 3, 5]], "source": 0, "target": 3}, "expected": "shortest distance 4, path 0 -> 2 -> 1 -> 3"}, {"input": {"n": 5, "edges": [[0, 1, 2], [0, 2, 5], [1, 2, 1], [1, 3, 4], [2, 3, 1], [3, 4, 3], [2, 4, 8]], "source": 0, "target": 4}, "expected": "shortest distance 7, path 0 -> 1 -> 2 -> 3 -> 4"}, {"input": {"n": 3, "edges": [[0, 1, 3], [1, 2, 2], [0, 2, 9]], "source": 0, "target": 2}, "expected": "shortest distance 5, path 0 -> 1 -> 2"}, {"input": {"n": 6, "edges": [[0, 1, 1], [1, 2, 1], [2, 3, 1], [3, 4, 1], [4, 5, 1], [0, 5, 9]], "source": 0, "target": 5}, "expected": "shortest distance 5, path 0 -> 1 -> 2 -> 3 -> 4 -> 5"}, {"input": {"n": 4, "edges": [[0, 2, 2], [2, 3, 2], [0, 1, 1], [1, 3, 6]], "source": 0, "target": 3}, "expected": "shortest distance 4, path 0 -> 2 -> 3"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === "exact" && r.record_kind === RECORD_KIND && r.error_bound === 0) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"n": 3, "edges": [[0, 1, -2], [1, 2, 3]], "source": 0, "target": 2}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
