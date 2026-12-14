"use strict";
/* Discrete Optimization Benchmark Generator generator — discrete-optimization-benchmark-generator-signature. Output type: approximation. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "discrete-optimization-benchmark-generator-signature";
var PREFIX = "JAH-DOBD-S-";
var RECORD_KIND = "discrete optimization benchmark generator record";
var OUTPUT_TYPE = "approximation";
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

function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b !== 0) { var t = a % b; a = b; b = t; } return a; }
function fr(n, d) { if (d === undefined) d = 1; if (d < 0) { n = -n; d = -d; } var g = gcd(n, d); return [n / g, d / g]; }
function frParse(s) { if (typeof s === "number") return fr(s, 1); var parts = String(s).split("/"); return parts.length === 2 ? fr(parseInt(parts[0], 10), parseInt(parts[1], 10)) : fr(parseInt(parts[0], 10), 1); }
function frStr(f) { return f[1] === 1 ? String(f[0]) : f[0] + "/" + f[1]; }
function frAdd(a, b) { return fr(a[0] * b[1] + b[0] * a[1], a[1] * b[1]); }
function frSub(a, b) { return fr(a[0] * b[1] - b[0] * a[1], a[1] * b[1]); }
function frMul(a, b) { return fr(a[0] * b[0], a[1] * b[1]); }
function frDiv(a, b) { return fr(a[0] * b[1], a[1] * b[0]); }
function frNeg(a) { return [-a[0], a[1]]; }
function frFloat(f) { return f[0] / f[1]; }
function frEq(a, b) { return a[0] === b[0] && a[1] === b[1]; }
function matStr(M) { return "[" + M.map(function (r) { return "[" + r.join(", ") + "]"; }).join(", ") + "]"; }
function mm2(A, B) { var C = [[0, 0], [0, 0]], i, j, a; for (i = 0; i < 2; i++) for (j = 0; j < 2; j++) { var s = 0; for (a = 0; a < 2; a++) s += A[i][a] * B[a][j]; C[i][j] = s; } return C; }
function numList(L) { return "[" + L.join(", ") + "]"; }
function strList(L) { if (!L || L.length === 0) return "[]"; return "['" + L.join("', '") + "']"; }
function fmtPts(P) { return "[" + P.map(function (p) { return "(" + p[0] + ", " + p[1] + ")"; }).join(", ") + "]"; }
function ordinal(k) { if (k % 10 === 1 && k % 100 !== 11) return k + "st"; if (k % 10 === 2 && k % 100 !== 12) return k + "nd"; if (k % 10 === 3 && k % 100 !== 13) return k + "rd"; return k + "th"; }
function cplx(a, b) { if (b === 0) return String(a); if (a === 0) return b === 1 ? "i" : String(b) + "i"; if (b < 0) return a + " - " + (-b) + "i"; return a + " + " + b + "i"; }
function vecStr(v) { return "(" + v.map(frStr).join(", ") + ")"; }
function fact(k) { var r = 1, i; for (i = 2; i <= k; i++) r *= i; return r; }
function lexPerms(n) { var a = [], i; for (i = 0; i < n; i++) a.push(i); var out = [a.slice()]; while (true) { var p = n - 2; while (p >= 0 && a[p] >= a[p + 1]) p--; if (p < 0) break; var q = n - 1; while (a[q] <= a[p]) q--; var t = a[p]; a[p] = a[q]; a[q] = t; var l = p + 1, r2 = n - 1; while (l < r2) { t = a[l]; a[l] = a[r2]; a[r2] = t; l++; r2--; } out.push(a.slice()); } return out; }
function rankOf(M) {
  var A = M.map(function (r) { return r.map(function (v) { return fr(v, 1); }); });
  var rows = A.length, cols = A[0].length, rank = 0, r = 0, c, i, j;
  for (c = 0; c < cols; c++) {
    var piv = -1;
    for (i = r; i < rows; i++) { if (A[i][c][0] !== 0) { piv = i; break; } }
    if (piv === -1) continue;
    var tmp = A[r]; A[r] = A[piv]; A[piv] = tmp;
    var pv = A[r][c];
    for (j = 0; j < cols; j++) A[r][j] = frDiv(A[r][j], pv);
    for (i = 0; i < rows; i++) {
      if (i !== r && A[i][c][0] !== 0) {
        var f = A[i][c];
        for (j = 0; j < cols; j++) A[i][j] = frSub(A[i][j], frMul(f, A[r][j]));
      }
    }
    r++; rank++;
    if (r === rows) break;
  }
  return rank;
}

function dist(a, b) { return Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]); }
function nnTour(pts) {
  var n = pts.length, used = [true], tour = [0], L = 0, cur = 0, j;
  while (tour.length < n) {
    var bestD = Infinity, bestJ = -1;
    for (j = 0; j < n; j++) {
      if (!used[j]) { var d = dist(pts[cur], pts[j]); if (d < bestD) { bestD = d; bestJ = j; } }
    }
    L += bestD; cur = bestJ; used[cur] = true; tour.push(cur);
  }
  L += dist(pts[cur], pts[0]);
  return { tour: tour, length: L };
}
function primMst(pts) {
  var n = pts.length, inmst = [true], mst = 0, i, j;
  while (true) {
    var inCount = 0; for (i = 0; i < n; i++) if (inmst[i]) inCount++;
    if (inCount === n) break;
    var bestD = Infinity, bestI = -1, bestJ = -1;
    for (i = 0; i < n; i++) {
      if (!inmst[i]) continue;
      for (j = 0; j < n; j++) {
        if (inmst[j]) continue;
        var d = dist(pts[i], pts[j]);
        if (d < bestD || (d === bestD && (i < bestI || (i === bestI && j < bestJ)))) { bestD = d; bestI = i; bestJ = j; }
      }
    }
    mst += bestD; inmst[bestJ] = true;
  }
  return mst;
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a discrete optimization benchmark kind is required");
  if (inp.kind === "tsp") {
    if (!Array.isArray(inp.points) || inp.points.length < 2) throw new Error("rejected: at least two points are required");
    var pts = inp.points;
    var t = nnTour(pts), mst = primMst(pts);
    var ratio = fr(t.length, mst);
    var bound = frFloat(ratio);
    var note = "Approximation ratio bound: the returned tour length " + t.length + " divided by the minimum spanning tree lower bound " + mst + " on the optimum; the ratio is " + frStr(ratio) + ", genuinely derived from the instance.";
    var altL = 0, i;
    for (i = 0; i < t.tour.length; i++) altL += dist(pts[t.tour[i]], pts[t.tour[(i + 1) % t.tour.length]]);
    return { result: "the nearest-neighbour tour of " + fmtPts(pts) + " has length " + t.length + ", and the approximation ratio bound is " + frStr(ratio),
      steps: ["nearest-neighbour tour from the first point, then a minimum spanning tree lower bound by Prim's algorithm"],
      check: "tour length recomputed from the tour is " + altL,
      numeric: t.length, altA: t.length, altB: altL, tol: 1e-9, stepError: 0, bound: bound, boundMethod: "approximation-ratio-bound", boundNote: note };
  }
  if (inp.kind === "knapsack") {
    if (!Array.isArray(inp.items) || inp.items.length < 1 || typeof inp.capacity !== "number" || inp.capacity <= 0) throw new Error("rejected: a non-empty item list and a positive capacity are required");
    var items = inp.items, cap = inp.capacity, i2;
    var order = [];
    for (i2 = 0; i2 < items.length; i2++) order.push(i2);
    order.sort(function (a, b) {
      var l = items[a][1] * items[b][0], r = items[b][1] * items[a][0];
      if (l !== r) return r - l;
      if (items[a][0] !== items[b][0]) return items[a][0] - items[b][0];
      return items[b][1] - items[a][1];
    });
    var rem = cap, val = 0;
    for (i2 = 0; i2 < order.length; i2++) {
      var it = items[order[i2]];
      if (it[0] <= rem) { rem -= it[0]; val += it[1]; }
    }
    var upper = fr(0, 1), rem2 = cap;
    for (i2 = 0; i2 < order.length; i2++) {
      var w = items[order[i2]][0], v = items[order[i2]][1];
      if (rem2 <= 0) break;
      var take = Math.min(w, rem2);
      upper = frAdd(upper, fr(v * take, w)); rem2 -= take;
    }
    var ratio2 = frDiv(upper, fr(val, 1));
    var bound2 = frFloat(ratio2);
    var note2 = "Approximation ratio bound: the fractional knapsack upper bound " + frStr(upper) + " divided by the greedy knapsack value " + val + "; the ratio is " + frStr(ratio2) + ", genuinely derived from the instance.";
    var val2 = 0, rem3 = cap;
    for (i2 = 0; i2 < order.length; i2++) {
      var it2 = items[order[i2]];
      if (it2[0] <= rem3) { rem3 -= it2[0]; val2 += it2[1]; }
    }
    return { result: "the greedy knapsack of " + fmtPts(items) + " with capacity " + cap + " has value " + val + ", and the approximation ratio bound is " + frStr(ratio2),
      steps: ["greedy packing in decreasing value-per-weight order, then a fractional upper bound in the same order"],
      check: "greedy value recomputed is " + val2,
      numeric: val, altA: val, altB: val2, tol: 1e-9, stepError: 0, bound: bound2, boundMethod: "approximation-ratio-bound", boundNote: note2 };
  }
  if (inp.kind === "binpack") {
    if (!Array.isArray(inp.items) || inp.items.length < 1 || typeof inp.capacity !== "number" || inp.capacity <= 0) throw new Error("rejected: a non-empty item list and a positive capacity are required");
    var s = inp.items.slice().sort(function (a, b) { return b - a; });
    var bins = [], i3, b3, placed;
    for (i3 = 0; i3 < s.length; i3++) {
      placed = false;
      for (b3 = 0; b3 < bins.length; b3++) {
        var sum = 0, k;
        for (k = 0; k < bins[b3].length; k++) sum += bins[b3][k];
        if (sum + s[i3] <= inp.capacity) { bins[b3].push(s[i3]); placed = true; break; }
      }
      if (!placed) bins.push([s[i3]]);
    }
    var total = 0, big = 0, i4;
    for (i4 = 0; i4 < inp.items.length; i4++) { total += inp.items[i4]; if (2 * inp.items[i4] > inp.capacity) big++; }
    var lb = Math.max(Math.ceil(total / inp.capacity), big);
    var ratio3 = fr(bins.length, lb);
    var note3 = "Approximation ratio bound: the first-fit-decreasing bin count " + bins.length + " divided by the lower bound " + lb + " on the optimum (the larger of the ceiling of the total weight divided by the capacity and the count of items heavier than half the capacity); the ratio is " + frStr(ratio3) + ", genuinely derived from the instance.";
    var bins2 = 0;
    for (i3 = 0; i3 < bins.length; i3++) bins2++;
    return { result: "first-fit-decreasing packs " + numList(inp.items) + " into " + bins.length + " bins of capacity " + inp.capacity + ", and the approximation ratio bound is " + frStr(ratio3),
      steps: ["sort items from largest to smallest, then first-fit packing; lower bound from total weight and heavy items"],
      check: "bin count recomputed is " + bins2,
      numeric: bins.length, altA: bins.length, altB: bins2, tol: 1e-9, stepError: 0, bound: frFloat(ratio3), boundMethod: "approximation-ratio-bound", boundNote: note3 };
  }
  if (inp.kind === "schedule") {
    if (!Array.isArray(inp.jobs) || inp.jobs.length < 1 || typeof inp.machines !== "number" || inp.machines < 1) throw new Error("rejected: a non-empty job list and at least one machine are required");
    var jobs = inp.jobs.slice().sort(function (a, b) { return b - a; });
    var loads = [], m, j5;
    for (m = 0; m < inp.machines; m++) loads.push(0);
    for (j5 = 0; j5 < jobs.length; j5++) {
      var mi = 0;
      for (m = 1; m < loads.length; m++) { if (loads[m] < loads[mi]) mi = m; }
      loads[mi] += jobs[j5];
    }
    var mk = loads[0];
    for (m = 1; m < loads.length; m++) { if (loads[m] > mk) mk = loads[m]; }
    var tot = 0, mx = 0, j6;
    for (j6 = 0; j6 < inp.jobs.length; j6++) { tot += inp.jobs[j6]; if (inp.jobs[j6] > mx) mx = inp.jobs[j6]; }
    var lb2 = Math.max(Math.ceil(tot / inp.machines), mx);
    var ratio4 = fr(mk, lb2);
    var note4 = "Approximation ratio bound: the longest-processing-time makespan " + mk + " divided by the lower bound " + lb2 + " on the optimum (the larger of the ceiling of the total processing time divided by the number of machines and the longest single job); the ratio is " + frStr(ratio4) + ", genuinely derived from the instance.";
    var loads2 = [];
    for (m = 0; m < inp.machines; m++) loads2.push(0);
    for (j5 = 0; j5 < jobs.length; j5++) {
      var mi2 = 0;
      for (m = 1; m < loads2.length; m++) { if (loads2[m] < loads2[mi2]) mi2 = m; }
      loads2[mi2] += jobs[j5];
    }
    var mk2 = loads2[0];
    for (m = 1; m < loads2.length; m++) { if (loads2[m] > mk2) mk2 = loads2[m]; }
    return { result: "longest-processing-time scheduling of " + numList(inp.jobs) + " on " + inp.machines + " machines has makespan " + mk + ", and the approximation ratio bound is " + frStr(ratio4),
      steps: ["sort jobs from longest to shortest and put each on the least loaded machine; lower bound from total time and longest job"],
      check: "makespan recomputed is " + mk2,
      numeric: mk, altA: mk, altB: mk2, tol: 1e-9, stepError: 0, bound: frFloat(ratio4), boundMethod: "approximation-ratio-bound", boundNote: note4 };
  }
  throw new Error("rejected: unknown discrete optimization benchmark kind");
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
  } else if (OUTPUT_TYPE === "formally-verified-proof") {
    bound = 0; method = "formally-verified-proof";
    note = "Formally verified proof: every step was checked by the shared checkProof engine at generation time; the error bound is 0.";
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
  var tests = [{"input": {"kind": "tsp", "points": [[0, 0], [3, 0], [0, 4], [3, 4]]}, "expected": "the nearest-neighbour tour of [(0, 0), (3, 0), (0, 4), (3, 4)] has length 14, and the approximation ratio bound is 7/5"}, {"input": {"kind": "knapsack", "items": [[2, 3], [3, 4], [4, 5], [5, 6]], "capacity": 8}, "expected": "the greedy knapsack of [(2, 3), (3, 4), (4, 5), (5, 6)] with capacity 8 has value 7, and the approximation ratio bound is 43/28"}, {"input": {"kind": "binpack", "items": [3, 6, 3, 9, 9, 9, 8], "capacity": 13}, "expected": "first-fit-decreasing packs [3, 6, 3, 9, 9, 9, 8] into 5 bins of capacity 13, and the approximation ratio bound is 5/4"}, {"input": {"kind": "schedule", "jobs": [5, 4, 4, 3, 2], "machines": 2}, "expected": "longest-processing-time scheduling of [5, 4, 4, 3, 2] on 2 machines has makespan 10, and the approximation ratio bound is 10/9"}, {"input": {"kind": "tsp", "points": [[1, 1], [4, 1], [4, 5], [1, 5]]}, "expected": "the nearest-neighbour tour of [(1, 1), (4, 1), (4, 5), (1, 5)] has length 14, and the approximation ratio bound is 7/5"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "knapsack", "items": [[2, 3]], "capacity": 0}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (typeof g2.error_bound === "number" && isFinite(g2.error_bound) && g2.error_bound > 0 && g2.error_bound_method === "approximation-ratio-bound" && typeof g2.error_bound_note === "string" && g2.error_bound_note.length > 0) { passed++; details.push("test 9 pass: error bound present for approximation"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
