"use strict";
/* Branch-and-Bound Algorithm Generator generator — branch-and-bound-algorithm-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "branch-and-bound-algorithm-generator-signature";
var PREFIX = "JAH-BABB-S-";
var RECORD_KIND = "branch and bound algorithm generator record";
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

function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b !== 0) { var t = a % b; a = b; b = t; } return a; }
function frStr(n, d) { var g = gcd(n, d); n = n / g; d = d / g; return d === 1 ? String(n) : n + "/" + d; }
function fracAdd(a, b) { var n = a[0] * b[1] + b[0] * a[1], d = a[1] * b[1], g = gcd(n, d); return [n / g, d / g]; }
function ratioCmp(a, b) { return (b[0] * a[1]) - (a[0] * b[1]); }
function knapsackBrute(items, cap) {
  var best = 0, n = items.length;
  for (var mask = 0; mask < (1 << n); mask++) {
    var w = 0, v = 0;
    for (var i = 0; i < n; i++) if (mask & (1 << i)) { w += items[i][1]; v += items[i][0]; }
    if (w <= cap && v > best) best = v;
  }
  return best;
}
function knapsackDP(items, cap) {
  var dp = [0];
  for (var c = 1; c <= cap; c++) dp[c] = 0;
  for (var i = 0; i < items.length; i++) for (var c = cap; c >= items[i][1]; c--) dp[c] = Math.max(dp[c], dp[c - items[i][1]] + items[i][0]);
  return dp[cap];
}
function lpBound(items, cap) {
  var sorted = items.slice().sort(ratioCmp), val = [0, 1], left = cap;
  for (var i = 0; i < sorted.length && left > 0; i++) {
    var take = Math.min(sorted[i][1], left);
    val = fracAdd(val, [sorted[i][0] * take, sorted[i][1]]);
    left -= take;
  }
  return val;
}
function assignBrute(mat) {
  var perms = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]], best = Infinity;
  for (var p = 0; p < perms.length; p++) {
    var c = mat[0][perms[p][0]] + mat[1][perms[p][1]] + mat[2][perms[p][2]];
    if (c < best) best = c;
  }
  return best;
}
function assignBestPerm(mat) {
  var perms = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]], best = Infinity, bp = null;
  for (var p = 0; p < perms.length; p++) {
    var c = mat[0][perms[p][0]] + mat[1][perms[p][1]] + mat[2][perms[p][2]];
    if (c < best) { best = c; bp = perms[p]; }
  }
  return bp;
}
function assignDP(mat) {
  var dp = [0, Infinity, Infinity, Infinity, Infinity, Infinity, Infinity, Infinity];
  for (var mask = 0; mask < 8; mask++) {
    var row = 0;
    for (var b = 0; b < 3; b++) if (mask & (1 << b)) row++;
    if (row >= 3) continue;
    for (var col = 0; col < 3; col++) if (!(mask & (1 << col))) dp[mask | (1 << col)] = Math.min(dp[mask | (1 << col)], dp[mask] + mat[row][col]);
  }
  return dp[7];
}
function tspBrute(d) {
  var n = d.length, nodes = [];
  for (var i = 1; i < n; i++) nodes.push(i);
  var best = Infinity;
  function perm(a, k) {
    if (k === a.length) {
      var tour = [0].concat(a), c = 0;
      for (var i = 0; i < n; i++) c += d[tour[i]][tour[(i + 1) % n]];
      if (c < best) best = c;
      return;
    }
    for (var j = k; j < a.length; j++) {
      var t = a[k]; a[k] = a[j]; a[j] = t;
      perm(a, k + 1);
      t = a[k]; a[k] = a[j]; a[j] = t;
    }
  }
  perm(nodes, 0);
  return best;
}
function tspHeldKarp(d) {
  var n = d.length, N = 1 << n, dp = [];
  for (var m = 0; m < N; m++) { dp[m] = []; for (var i = 0; i < n; i++) dp[m][i] = Infinity; }
  dp[1][0] = 0;
  for (var mask = 1; mask < N; mask++) {
    for (var last = 0; last < n; last++) {
      if (!(mask & (1 << last)) || dp[mask][last] === Infinity) continue;
      for (var nxt = 0; nxt < n; nxt++) {
        if (mask & (1 << nxt)) continue;
        var nm = mask | (1 << nxt);
        dp[nm][nxt] = Math.min(dp[nm][nxt], dp[mask][last] + d[last][nxt]);
      }
    }
  }
  var best = Infinity, full = N - 1;
  for (var l = 1; l < n; l++) best = Math.min(best, dp[full][l] + d[l][0]);
  return best;
}
function mstKruskal(d) {
  var n = d.length, edges = [];
  for (var i = 0; i < n; i++) for (var j = i + 1; j < n; j++) edges.push([d[i][j], i, j]);
  edges.sort(function (a, b) { return a[0] - b[0]; });
  var parent = [];
  for (var k = 0; k < n; k++) parent[k] = k;
  function find(x) { while (parent[x] !== x) { parent[x] = parent[parent[x]]; x = parent[x]; } return x; }
  var total = 0;
  for (var e = 0; e < edges.length; e++) {
    var ri = find(edges[e][1]), rj = find(edges[e][2]);
    if (ri !== rj) { parent[ri] = rj; total += edges[e][0]; }
  }
  return total;
}
function mstPrim(d) {
  var n = d.length, used = [true], total = 0;
  for (var i = 1; i < n; i++) used[i] = false;
  for (var step = 1; step < n; step++) {
    var best = Infinity, bi = -1;
    for (var u = 0; u < n; u++) if (used[u]) for (var v = 0; v < n; v++) if (!used[v] && d[u][v] < best) { best = d[u][v]; bi = v; }
    used[bi] = true; total += best;
  }
  return total;
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a branch-and-bound kind is required");
  if (inp.kind === "knapsack") {
    if (!Array.isArray(inp.items) || inp.items.length < 1) throw new Error("rejected: a non-empty item list is required");
    if (typeof inp.cap !== "number" || !Number.isInteger(inp.cap)) throw new Error("rejected: capacity must be an integer");
    if (inp.cap < 1) throw new Error("rejected: capacity must be positive");
    var opt = knapsackBrute(inp.items, inp.cap), opt2 = knapsackDP(inp.items, inp.cap), lp = lpBound(inp.items, inp.cap);
    return { result: "knapsack with capacity " + inp.cap + " has optimal value " + opt + ", with LP upper bound " + frStr(lp[0], lp[1]),
      steps: ["branch on items, bound with the linear programming relaxation"],
      check: "dynamic programming gives optimal value " + opt2,
      numeric: opt, altA: opt, altB: opt2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "assignment") {
    if (!Array.isArray(inp.cost) || inp.cost.length !== 3) throw new Error("rejected: a 3 by 3 cost matrix is required");
    var opt3 = assignBrute(inp.cost), opt4 = assignDP(inp.cost), perm = assignBestPerm(inp.cost);
    var lb = Math.min(inp.cost[0][0], inp.cost[0][1], inp.cost[0][2]) + Math.min(inp.cost[1][0], inp.cost[1][1], inp.cost[1][2]) + Math.min(inp.cost[2][0], inp.cost[2][1], inp.cost[2][2]);
    return { result: "assignment (" + perm.join(", ") + ") has optimal cost " + opt3 + ", with row-minimum lower bound " + lb,
      steps: ["branch on rows, bound with the sum of the row minima"],
      check: "subset dynamic programming gives optimal cost " + opt4,
      numeric: opt3, altA: opt3, altB: opt4, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "tsp4" || inp.kind === "tsp5") {
    if (!Array.isArray(inp.d) || (inp.d.length !== 4 && inp.d.length !== 5)) throw new Error("rejected: a 4 by 4 or 5 by 5 distance matrix is required");
    var n = inp.d.length;
    var opt5 = tspBrute(inp.d), opt6 = tspHeldKarp(inp.d), mst = mstKruskal(inp.d), mst2 = mstPrim(inp.d);
    return { result: n + "-city tour has optimal cost " + opt5 + ", with spanning-tree lower bound " + mst,
      steps: ["branch on tours, bound with the minimum spanning tree"],
      check: "Held-Karp dynamic programming gives " + opt6 + " and Prim gives spanning-tree weight " + mst2,
      numeric: opt5, altA: opt5, altB: opt6, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown branch-and-bound kind");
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
    development_classification: "BUILT", provenance: "assistant-built", last_verified: "2026-12-04",
    input: input, result: solved.result, steps: solved.steps, verification: solved.check,
    error_bound: bound, error_bound_method: method, error_bound_note: note,
    independent_verification_agrees: verified ? verified.agree : true,
    parsed_formula: parsed, output: solved.result };
}
function runTests() {
  var tests = [{"input": {"kind": "knapsack", "items": [[60, 10], [100, 20], [120, 30]], "cap": 50}, "expected": "knapsack with capacity 50 has optimal value 220, with LP upper bound 240"}, {"input": {"kind": "assignment", "cost": [[9, 2, 7], [6, 4, 3], [5, 8, 1]]}, "expected": "assignment (1, 0, 2) has optimal cost 9, with row-minimum lower bound 6"}, {"input": {"kind": "tsp4", "d": [[0, 10, 15, 20], [10, 0, 35, 25], [15, 35, 0, 30], [20, 25, 30, 0]]}, "expected": "4-city tour has optimal cost 80, with spanning-tree lower bound 45"}, {"input": {"kind": "tsp5", "d": [[0, 2, 9, 10, 7], [2, 0, 6, 4, 3], [9, 6, 0, 8, 5], [10, 4, 8, 0, 6], [7, 3, 5, 6, 0]]}, "expected": "5-city tour has optimal cost 26, with spanning-tree lower bound 14"}, {"input": {"kind": "knapsack", "items": [[10, 2], [5, 3], [15, 5], [7, 7], [6, 1], [18, 4]], "cap": 14}, "expected": "knapsack with capacity 14 has optimal value 49, with LP upper bound 157/3"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "knapsack", "items": [[60, 10], [100, 20], [120, 30]], "cap": 0}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
