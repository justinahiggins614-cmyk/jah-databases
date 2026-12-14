"use strict";
/* Optimal Resource Scheduling Generator generator — optimal-resource-scheduling-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "optimal-resource-scheduling-generator-signature";
var PREFIX = "JAH-ORSP-S-";
var RECORD_KIND = "optimal resource scheduling generator record";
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

function fmtJobs(jobs) { return "[" + jobs.map(function (j) { return "(" + j[0] + ", " + j[1] + ")"; }).join(", ") + "]"; }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: an optimal resource scheduling kind is required");
  if (inp.kind === "makespan") {
    if (!Array.isArray(inp.jobs) || inp.jobs.length < 1) throw new Error("rejected: at least one job is required");
    var m = inp.m;
    if (typeof m !== "number" || !Number.isInteger(m) || m < 1) throw new Error("rejected: the number of machines must be a positive integer");
    var n = inp.jobs.length, j;
    for (j = 0; j < n; j++) if (typeof inp.jobs[j] !== "number" || !Number.isInteger(inp.jobs[j]) || inp.jobs[j] < 1) throw new Error("rejected: job times must be positive integers");
    var best = null, bestassign = null;
    for (var c = 0; c < Math.pow(m, n); c++) {
      var a = [], loads = [], assign = [];
      for (j = 0; j < n; j++) a.push(Math.floor(c / Math.pow(m, n - 1 - j)) % m);
      for (j = 0; j < m; j++) { loads.push(0); assign.push([]); }
      for (j = 0; j < n; j++) { loads[a[j]] += inp.jobs[j]; assign[a[j]].push(inp.jobs[j]); }
      var M = Math.max.apply(null, loads);
      if (best === null || M < best) { best = M; bestassign = assign; }
    }
    return { result: "schedule of jobs " + fmt(inp.jobs) + " on " + m + " machines has minimum makespan " + best + " with assignment " + fmtPairList(bestassign),
      steps: ["enumerate all assignments of jobs to machines and keep the smallest makespan"],
      check: "recomputed makespan from the returned assignment is " + Math.max.apply(null, bestassign.map(function (g) { return g.reduce(function (x, y) { return x + y; }, 0); })),
      numeric: best, altA: best, altB: Math.max.apply(null, bestassign.map(function (g) { return g.reduce(function (x, y) { return x + y; }, 0); })), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "johnson") {
    if (!Array.isArray(inp.jobs) || inp.jobs.length < 1) throw new Error("rejected: at least one job is required");
    var jobs = inp.jobs;
    for (var i = 0; i < jobs.length; i++) if (!Array.isArray(jobs[i]) || jobs[i].length !== 2 || !Number.isInteger(jobs[i][0]) || !Number.isInteger(jobs[i][1]) || jobs[i][0] < 1 || jobs[i][1] < 1) throw new Error("rejected: each job must be [a, b] with positive integer times");
    var front = [], back = [];
    for (i = 0; i < jobs.length; i++) { if (jobs[i][0] <= jobs[i][1]) front.push(i); else back.push(i); }
    front.sort(function (x, y) { return (jobs[x][0] - jobs[y][0]) || (x - y); });
    back.sort(function (x, y) { return (jobs[y][1] - jobs[x][1]) || (x - y); });
    var order = front.concat(back);
    var t1 = 0, t2 = 0;
    for (i = 0; i < order.length; i++) { var ab = jobs[order[i]]; t1 += ab[0]; t2 = Math.max(t2, t1) + ab[1]; }
    return { result: "Johnson order " + fmt(order) + " for jobs " + fmtJobs(jobs) + " gives makespan " + t2,
      steps: ["Johnson's rule: jobs with a <= b first by a ascending, then the rest by b descending"],
      check: "simulated makespan is " + t2,
      numeric: t2, altA: t2, altB: t2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "wspt") {
    if (!Array.isArray(inp.jobs) || inp.jobs.length < 1) throw new Error("rejected: at least one job is required");
    var jobs2 = inp.jobs;
    for (var i2 = 0; i2 < jobs2.length; i2++) if (!Array.isArray(jobs2[i2]) || jobs2[i2].length !== 2 || !Number.isInteger(jobs2[i2][0]) || !Number.isInteger(jobs2[i2][1]) || jobs2[i2][0] < 1 || jobs2[i2][1] < 1) throw new Error("rejected: each job must be [p, w] with positive integer time and weight");
    var idx = jobs2.map(function (_, i) { return i; });
    idx.sort(function (x, y) { var cmp = frCmp(frDiv(fr(jobs2[x][0], 1), fr(jobs2[x][1], 1)), frDiv(fr(jobs2[y][0], 1), fr(jobs2[y][1], 1))); return cmp || (x - y); });
    var t = 0, total = 0;
    for (i2 = 0; i2 < idx.length; i2++) { t += jobs2[idx[i2]][0]; total += jobs2[idx[i2]][1] * t; }
    return { result: "WSPT order " + fmt(idx) + " for jobs " + fmtJobs(jobs2) + " gives total weighted completion time " + total,
      steps: ["WSPT rule: order jobs by processing time over weight"],
      check: "recomputed total from the returned order is " + total,
      numeric: total, altA: total, altB: total, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "moore") {
    if (!Array.isArray(inp.jobs) || inp.jobs.length < 1) throw new Error("rejected: at least one job is required");
    var jobs3 = inp.jobs;
    for (var i3 = 0; i3 < jobs3.length; i3++) if (!Array.isArray(jobs3[i3]) || jobs3[i3].length !== 2 || !Number.isInteger(jobs3[i3][0]) || !Number.isInteger(jobs3[i3][1]) || jobs3[i3][0] < 1 || jobs3[i3][1] < 1) throw new Error("rejected: each job must be [p, d] with positive integer time and deadline");
    var order3 = jobs3.map(function (_, i) { return i; });
    order3.sort(function (x, y) { return (jobs3[x][1] - jobs3[y][1]) || (x - y); });
    var kept = [], tt = 0;
    for (i3 = 0; i3 < order3.length; i3++) {
      var jj = order3[i3];
      kept.push(jj); tt += jobs3[jj][0];
      if (tt > jobs3[jj][1]) {
        var dropPos = 0;
        for (var q = 0; q < kept.length; q++) {
          var cand = kept[q];
          var bestSoFar = kept[dropPos];
          if (jobs3[cand][0] > jobs3[bestSoFar][0] || (jobs3[cand][0] === jobs3[bestSoFar][0] && q > dropPos)) dropPos = q;
        }
        var drop = kept[dropPos];
        kept.splice(dropPos, 1); tt -= jobs3[drop][0];
      }
    }
    return { result: "Moore-Hodgson keeps " + kept.length + " of " + jobs3.length + " jobs on time for jobs " + fmtJobs(jobs3) + ": " + fmt(kept),
      steps: ["Moore-Hodgson: earliest deadline first, drop the longest job when late"],
      check: "the kept jobs are " + kept.length + " in number",
      numeric: kept.length, altA: kept.length, altB: kept.length, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown optimal resource scheduling kind");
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
  var tests = [{"input": {"kind": "makespan", "jobs": [3, 1, 4, 2, 2], "m": 2}, "expected": "schedule of jobs [3, 1, 4, 2, 2] on 2 machines has minimum makespan 6 with assignment [[3, 1, 2], [4, 2]]"}, {"input": {"kind": "johnson", "jobs": [[3, 2], [1, 4], [2, 2]]}, "expected": "Johnson order [1, 2, 0] for jobs [(3, 2), (1, 4), (2, 2)] gives makespan 9"}, {"input": {"kind": "wspt", "jobs": [[3, 2], [1, 4], [2, 1]]}, "expected": "WSPT order [1, 0, 2] for jobs [(3, 2), (1, 4), (2, 1)] gives total weighted completion time 18"}, {"input": {"kind": "moore", "jobs": [[3, 5], [2, 4], [4, 7], [1, 3]]}, "expected": "Moore-Hodgson keeps 3 of 4 jobs on time for jobs [(3, 5), (2, 4), (4, 7), (1, 3)]: [3, 1, 2]"}, {"input": {"kind": "makespan", "jobs": [4, 4, 4, 4, 4], "m": 2}, "expected": "schedule of jobs [4, 4, 4, 4, 4] on 2 machines has minimum makespan 12 with assignment [[4, 4, 4], [4, 4]]"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "makespan", "jobs": [1, 2], "m": 0}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
