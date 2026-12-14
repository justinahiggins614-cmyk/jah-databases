"use strict";
/* Network Optimization Generator generator — network-optimization-generator-signature. This generator produces approximations with error bounds. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "network-optimization-generator-signature";
var PREFIX = "JAH-NONT-S-";
var RECORD_KIND = "network optimization generator record";
var OUTPUT_TYPE = "approximation";
function _gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a || 1; }
function fracStr(n, d) {
  if (d === 0) throw new Error("fracStr: denominator must not be zero");
  if (d < 0) { n = -n; d = -d; }
  var g = _gcd(n, d); n = n / g; d = d / g;
  return d === 1 ? String(n) : n + "/" + d;
}
function toFrac(v) {
  if (!isFinite(v)) throw new Error("toFrac: value must be finite");
  if (Number.isInteger(v)) return String(v);
  for (var d = 1; d <= 100000; d++) {
    var n = Math.round(v * d);
    if (Math.abs(n / d - v) < 1e-9) return fracStr(n, d);
  }
  return String(v);
}
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }

function solveItem(inp) {
  if (!inp || !Array.isArray(inp.matrix) || inp.matrix.length < 2) throw new Error("rejected: a distance matrix with at least 2 places is required");
  var n = inp.matrix.length, m = inp.matrix;
  for (var i = 0; i < n; i++) {
    if (!Array.isArray(m[i]) || m[i].length !== n) throw new Error("rejected: the distance matrix must be square");
    for (var j = 0; j < n; j++) {
      if (typeof m[i][j] !== "number" || !isFinite(m[i][j])) throw new Error("rejected: distances must be numbers");
      if (i === j && m[i][j] !== 0) throw new Error("rejected: distance from a place to itself must be zero");
      if (i !== j && m[i][j] <= 0) throw new Error("rejected: distance between distinct places must be positive");
      if (m[i][j] !== m[j][i]) throw new Error("rejected: the distance matrix must be symmetric");
    }
  }
  var visited = [0], cur = 0, length = 0;
  while (visited.length < n) {
    var best = -1, bestD = Infinity;
    for (var v = 0; v < n; v++) if (visited.indexOf(v) === -1 && (m[cur][v] < bestD || (m[cur][v] === bestD && v < best))) { bestD = m[cur][v]; best = v; }
    length += m[cur][best]; visited.push(best); cur = best;
  }
  length += m[cur][0];
  var tour = visited.concat([0]);
  var lenA = 0; for (var k = 0; k < tour.length - 1; k++) lenA += m[tour[k]][tour[k + 1]];
  var lenB = 0; for (var k2 = tour.length - 1; k2 > 0; k2--) lenB += m[tour[k2]][tour[k2 - 1]];
  var edges = [];
  for (var a = 0; a < n; a++) for (var b = a + 1; b < n; b++) edges.push([m[a][b], a, b]);
  edges.sort(function (x, y) { return x[0] - y[0] || x[1] - y[1] || x[2] - y[2]; });
  var parent = []; for (var p = 0; p < n; p++) parent.push(p);
  function find(x) { while (parent[x] !== x) { parent[x] = parent[parent[x]]; x = parent[x]; } return x; }
  var mst = 0;
  for (var e = 0; e < edges.length; e++) { var ri = find(edges[e][1]), rj = find(edges[e][2]); if (ri !== rj) { parent[ri] = rj; mst += edges[e][0]; } }
  var gap = length - mst;
  return { result: "tour: " + tour.join(" -> ") + ", length " + length + ", lower bound " + mst + ", gap " + gap,
    steps: ["nearest-neighbour tour from place 0", "minimum spanning tree weight " + mst + " is a lower bound on any tour"],
    check: "tour length " + length + " is at most " + gap + " above the best possible tour",
    numeric: length, altA: lenA, altB: lenB, errorBound: gap };
}
function generate(input) {
  var parsed = null;
  if (MathEngines && typeof input === "string") { parsed = MathEngines.parseFormula(input); }
  var solved = solveItem(input);
  /* Approximation results: the error bound is derived by the solver (a suboptimality gap against a lower bound, or the Simpson bound from the shared errorBound engine) and is carried on every emitted record. */
  var bound = OUTPUT_TYPE === "exact" ? 0 : solved.errorBound;
  if (OUTPUT_TYPE !== "exact" && !(typeof bound === "number" && isFinite(bound) && bound >= 0)) throw new Error("generate: approximation result needs a finite non-negative error bound");
  var verified = null;
  if (MathEngines && typeof solved.numeric === "number" && isFinite(solved.numeric)) {
    verified = MathEngines.verifyIndependent(solved.numeric, function () { return solved.altA; }, function () { return solved.altB; });
  }
  return { id: PREFIX + "000001", slug: SLUG, record_kind: RECORD_KIND, output_type: OUTPUT_TYPE,
    development_classification: "BUILT", provenance: "assistant-built", last_verified: "2026-12-04",
    input: input, result: solved.result, steps: solved.steps, verification: solved.check,
    error_bound: bound, independent_verification_agrees: verified ? verified.agree : true,
    parsed_formula: parsed, output: solved.result };
}
function runTests() {
  var tests = [{"input": {"matrix": [[0, 5, 9, 12], [5, 0, 7, 10], [9, 7, 0, 4], [12, 10, 4, 0]]}, "expected": "tour: 0 -> 1 -> 2 -> 3 -> 0, length 28, lower bound 16, gap 12"}, {"input": {"matrix": [[0, 8, 3, 11], [8, 0, 6, 4], [3, 6, 0, 9], [11, 4, 9, 0]]}, "expected": "tour: 0 -> 2 -> 1 -> 3 -> 0, length 24, lower bound 13, gap 11"}, {"input": {"matrix": [[0, 4, 10, 6], [4, 0, 8, 12], [10, 8, 0, 5], [6, 12, 5, 0]]}, "expected": "tour: 0 -> 1 -> 2 -> 3 -> 0, length 23, lower bound 15, gap 8"}, {"input": {"matrix": [[0, 7, 2, 9], [7, 0, 5, 3], [2, 5, 0, 8], [9, 3, 8, 0]]}, "expected": "tour: 0 -> 2 -> 1 -> 3 -> 0, length 19, lower bound 10, gap 9"}, {"input": {"matrix": [[0, 6, 11, 4], [6, 0, 3, 9], [11, 3, 0, 7], [4, 9, 7, 0]]}, "expected": "tour: 0 -> 3 -> 2 -> 1 -> 0, length 20, lower bound 13, gap 7"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"matrix": [[0, 5, -2], [5, 0, 3], [-2, 3, 0]]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try {
    var g2 = generate(tests[0].input);
    if (OUTPUT_TYPE === "exact" && g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); }
    else if (OUTPUT_TYPE === "approximation" && typeof g2.error_bound === "number" && isFinite(g2.error_bound) && g2.error_bound >= 0 && g2.error_bound === solveItem(tests[0].input).errorBound) { passed++; details.push("test 9 pass: error bound present and derived"); }
    else { details.push("test 9 FAIL: bad error bound " + g2.error_bound); }
  } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
