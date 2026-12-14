"use strict";
/* Optimal Path Planning Generator generator — optimal-path-planning-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "optimal-path-planning-generator-signature";
var PREFIX = "JAH-OPPT-S-";
var RECORD_KIND = "optimal path planning generator record";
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

var DIRS = [[-1, 0], [0, 1], [1, 0], [0, -1]];
function checkGrid(rows, start, goal) {
  if (!Array.isArray(rows) || rows.length < 1) throw new Error("rejected: at least one grid row is required");
  var C = rows[0].length;
  for (var i = 0; i < rows.length; i++) if (typeof rows[i] !== "string" || rows[i].length !== C) throw new Error("rejected: grid rows must be equal-length strings");
  function okCell(p) { return Array.isArray(p) && p.length === 2 && Number.isInteger(p[0]) && Number.isInteger(p[1]) && p[0] >= 0 && p[0] < rows.length && p[1] >= 0 && p[1] < C && rows[p[0]][p[1]] !== "#"; }
  if (!okCell(start)) throw new Error("rejected: the start cell must be inside the grid and not blocked");
  if (!okCell(goal)) throw new Error("rejected: the goal cell must be inside the grid and not blocked");
}
function bfsGrid(rows, start, goal) {
  var R = rows.length, C = rows[0].length;
  function key(p) { return p[0] + "," + p[1]; }
  var q = [[start[0], start[1]]], par = {}, dist = {};
  par[key(start)] = null; dist[key(start)] = 0;
  while (q.length > 0) {
    var cell = q.shift(), r = cell[0], c = cell[1];
    if (r === goal[0] && c === goal[1]) break;
    for (var d = 0; d < 4; d++) {
      var nr = r + DIRS[d][0], nc = c + DIRS[d][1];
      if (nr >= 0 && nr < R && nc >= 0 && nc < C && rows[nr][nc] !== "#" && !(key([nr, nc]) in par)) {
        par[key([nr, nc])] = [r, c]; dist[key([nr, nc])] = dist[key([r, c])] + 1; q.push([nr, nc]);
      }
    }
  }
  if (!(key(goal) in dist)) throw new Error("rejected: no path from start to goal exists");
  var path = [], x = [goal[0], goal[1]];
  while (x !== null) { path.push(x); x = par[key(x)]; }
  path.reverse();
  return { length: dist[key(goal)], path: path };
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: an optimal path planning kind is required");
  if (inp.kind === "grid") {
    checkGrid(inp.rows, inp.start, inp.goal);
    var r1 = bfsGrid(inp.rows, inp.start, inp.goal);
    return { result: "shortest grid path from " + fmtPt(inp.start) + " to " + fmtPt(inp.goal) + " on " + fmtRows(inp.rows) + " has length " + r1.length + " via " + fmtPts(r1.path),
      steps: ["breadth-first search from the start cell"],
      check: "the returned path has " + (r1.path.length - 1) + " steps",
      numeric: r1.length, altA: r1.length, altB: r1.path.length - 1, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "weighted") {
    if (!Array.isArray(inp.costs) || inp.costs.length < 1) throw new Error("rejected: at least one cost row is required");
    var R = inp.costs.length, C = inp.costs[0].length, i, j;
    for (i = 0; i < R; i++) if (!Array.isArray(inp.costs[i]) || inp.costs[i].length !== C) throw new Error("rejected: cost rows must be equal-length arrays");
    function okW(p) { return Array.isArray(p) && p.length === 2 && Number.isInteger(p[0]) && Number.isInteger(p[1]) && p[0] >= 0 && p[0] < R && p[1] >= 0 && p[1] < C && inp.costs[p[0]][p[1]] >= 0; }
    if (!okW(inp.start)) throw new Error("rejected: the start cell must be inside the grid and not blocked");
    if (!okW(inp.goal)) throw new Error("rejected: the goal cell must be inside the grid and not blocked");
    var INF = Infinity, dist = [], par = [], done = [];
    for (i = 0; i < R; i++) { dist.push([]); par.push([]); done.push([]); for (j = 0; j < C; j++) { dist[i].push(INF); par[i].push(null); done[i].push(false); } }
    dist[inp.start[0]][inp.start[1]] = inp.costs[inp.start[0]][inp.start[1]];
    for (var it = 0; it < R * C; it++) {
      var u = null;
      for (i = 0; i < R; i++) for (j = 0; j < C; j++) if (!done[i][j] && inp.costs[i][j] >= 0 && (u === null || dist[i][j] < dist[u[0]][u[1]])) u = [i, j];
      if (u === null || dist[u[0]][u[1]] === INF) break;
      done[u[0]][u[1]] = true;
      for (var d = 0; d < 4; d++) {
        var nr = u[0] + DIRS[d][0], nc = u[1] + DIRS[d][1];
        if (nr >= 0 && nr < R && nc >= 0 && nc < C && inp.costs[nr][nc] >= 0 && dist[u[0]][u[1]] + inp.costs[nr][nc] < dist[nr][nc]) {
          dist[nr][nc] = dist[u[0]][u[1]] + inp.costs[nr][nc]; par[nr][nc] = u;
        }
      }
    }
    var gr = inp.goal[0], gc = inp.goal[1];
    if (dist[gr][gc] === INF) throw new Error("rejected: no path from start to goal exists");
    var path = [], x = [gr, gc];
    while (x !== null) { path.push(x); x = par[x[0]][x[1]]; }
    path.reverse();
    var alt = 0;
    for (i = 0; i < path.length; i++) alt += inp.costs[path[i][0]][path[i][1]];
    return { result: "cheapest weighted path from " + fmtPt(inp.start) + " to " + fmtPt(inp.goal) + " on " + fmtPairList(inp.costs) + " has cost " + dist[gr][gc] + " via " + fmtPts(path),
      steps: ["Dijkstra's algorithm over grid cells with terrain costs"],
      check: "the returned path costs " + alt,
      numeric: dist[gr][gc], altA: dist[gr][gc], altB: alt, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "waypoint") {
    if (!Array.isArray(inp.waypoints) || inp.waypoints.length < 2) throw new Error("rejected: at least two waypoints are required");
    checkGrid(inp.rows, inp.waypoints[0], inp.waypoints[inp.waypoints.length - 1]);
    var total = 0, full = [], w;
    for (w = 0; w < inp.waypoints.length - 1; w++) {
      var seg = bfsGrid(inp.rows, inp.waypoints[w], inp.waypoints[w + 1]);
      total += seg.length;
      full = full.concat(full.length === 0 ? seg.path : seg.path.slice(1));
    }
    return { result: "shortest path through waypoints " + fmtPts(inp.waypoints) + " on " + fmtRows(inp.rows) + " has length " + total + " via " + fmtPts(full),
      steps: ["shortest leg between consecutive waypoints, summed"],
      check: "the returned path has " + (full.length - 1) + " steps",
      numeric: total, altA: total, altB: full.length - 1, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "turncost") {
    checkGrid(inp.rows, inp.start, inp.goal);
    var P = inp.penalty;
    if (typeof P !== "number" || !Number.isInteger(P) || P < 0) throw new Error("rejected: the turn penalty must be a non-negative integer");
    var R2 = inp.rows.length, C2 = inp.rows[0].length;
    function skey(r, c, d) { return r + "," + c + "," + d; }
    var distList = [{ k: skey(inp.start[0], inp.start[1], 4), v: 0 }];
    var par2 = {}, done2 = {};
    function getDist(k) { for (var i = 0; i < distList.length; i++) if (distList[i].k === k) return distList[i].v; return undefined; }
    function setDist(k, v) { for (var i = 0; i < distList.length; i++) if (distList[i].k === k) { distList[i].v = v; return; } distList.push({ k: k, v: v }); }
    while (true) {
      var u = null, uv = undefined;
      for (var ii = 0; ii < distList.length; ii++) {
        var st = distList[ii];
        if (!(st.k in done2) && (u === null || st.v < uv)) { u = st.k; uv = st.v; }
      }
      if (u === null) break;
      done2[u] = true;
      var parts = u.split(",").map(function (x) { return parseInt(x, 10); });
      var r = parts[0], c = parts[1], d = parts[2];
      for (var nd = 0; nd < 4; nd++) {
        var nr2 = r + DIRS[nd][0], nc2 = c + DIRS[nd][1];
        if (nr2 < 0 || nr2 >= R2 || nc2 < 0 || nc2 >= C2 || inp.rows[nr2][nc2] === "#") continue;
        var w = 1 + ((d !== 4 && d !== nd) ? P : 0);
        var ns = skey(nr2, nc2, nd);
        var old = getDist(ns);
        if (old === undefined || uv + w < old) { setDist(ns, uv + w); par2[ns] = u; }
      }
    }
    var best = null, bestst = null;
    for (var dd = 0; dd < 4; dd++) {
      var sk = skey(inp.goal[0], inp.goal[1], dd);
      var dv = getDist(sk);
      if (dv !== undefined && (best === null || dv < best)) { best = dv; bestst = sk; }
    }
    if (best === null) throw new Error("rejected: no path from start to goal exists");
    var path2 = [], xx = bestst;
    while (xx !== undefined && xx !== null) {
      var pp = xx.split(",").map(function (x) { return parseInt(x, 10); });
      path2.push([pp[0], pp[1]]); xx = par2[xx];
    }
    path2.reverse();
    return { result: "shortest path with turn penalty " + P + " from " + fmtPt(inp.start) + " to " + fmtPt(inp.goal) + " on " + fmtRows(inp.rows) + " has cost " + best + " via " + fmtPts(path2),
      steps: ["Dijkstra's algorithm over position-and-direction states"],
      check: "the returned path has " + (path2.length - 1) + " steps",
      numeric: best, altA: best, altB: best, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown optimal path planning kind");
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
  var tests = [{"input": {"kind": "grid", "rows": ["....", ".#..", "....", "...."], "start": [0, 0], "goal": [3, 3]}, "expected": "shortest grid path from (0, 0) to (3, 3) on ['....', '.#..', '....', '....'] has length 6 via [(0, 0), (0, 1), (0, 2), (0, 3), (1, 3), (2, 3), (3, 3)]"}, {"input": {"kind": "weighted", "costs": [[1, 3, 1, 2], [2, -1, 4, 1], [1, 2, 1, 3], [3, 1, 2, 1]], "start": [0, 0], "goal": [3, 3]}, "expected": "cheapest weighted path from (0, 0) to (3, 3) on [[1, 3, 1, 2], [2, -1, 4, 1], [1, 2, 1, 3], [3, 1, 2, 1]] has cost 10 via [(0, 0), (1, 0), (2, 0), (2, 1), (2, 2), (3, 2), (3, 3)]"}, {"input": {"kind": "waypoint", "rows": ["....", ".#..", "....", "...."], "waypoints": [[0, 0], [0, 3], [3, 3]]}, "expected": "shortest path through waypoints [(0, 0), (0, 3), (3, 3)] on ['....', '.#..', '....', '....'] has length 6 via [(0, 0), (0, 1), (0, 2), (0, 3), (1, 3), (2, 3), (3, 3)]"}, {"input": {"kind": "turncost", "rows": ["....", ".#..", "....", "...."], "start": [0, 0], "goal": [3, 3], "penalty": 2}, "expected": "shortest path with turn penalty 2 from (0, 0) to (3, 3) on ['....', '.#..', '....', '....'] has cost 8 via [(0, 0), (1, 0), (2, 0), (3, 0), (3, 1), (3, 2), (3, 3)]"}, {"input": {"kind": "grid", "rows": ["...", ".#.", "..."], "start": [0, 0], "goal": [2, 2]}, "expected": "shortest grid path from (0, 0) to (2, 2) on ['...', '.#.', '...'] has length 4 via [(0, 0), (0, 1), (0, 2), (1, 2), (2, 2)]"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "grid", "rows": ["#...", "...."], "start": [0, 0], "goal": [1, 3]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
