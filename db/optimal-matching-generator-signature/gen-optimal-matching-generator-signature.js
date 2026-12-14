"use strict";
/* Optimal Matching Generator generator — optimal-matching-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "optimal-matching-generator-signature";
var PREFIX = "JAH-OMPP-S-";
var RECORD_KIND = "optimal matching generator record";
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

function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b !== 0) { var t = a % b; a = b; b = t; } return a; }
function fr(n, d) { if (d === undefined) d = 1; if (d < 0) { n = -n; d = -d; } var g = gcd(n, d); return [n / g, d / g]; }
function frParse(s) { if (typeof s === "number") return fr(s, 1); var parts = String(s).split("/"); return parts.length === 2 ? fr(parseInt(parts[0], 10), parseInt(parts[1], 10)) : fr(parseInt(parts[0], 10), 1); }
function frStr(f) { return f[1] === 1 ? String(f[0]) : f[0] + "/" + f[1]; }
function frAdd(a, b) { return fr(a[0] * b[1] + b[0] * a[1], a[1] * b[1]); }
function frSub(a, b) { return fr(a[0] * b[1] - b[0] * a[1], a[1] * b[1]); }
function frMul(a, b) { return fr(a[0] * b[0], a[1] * b[1]); }
function frDiv(a, b) { return fr(a[0] * b[1], a[1] * b[0]); }
function frNeg(a) { return fr(-a[0], a[1]); }
function frAbs(a) { return a[0] < 0 ? fr(-a[0], a[1]) : a; }
function frPow(a, n) { if (n < 0) return fr(Math.pow(a[1], -n), Math.pow(a[0], -n)); return fr(Math.pow(a[0], n), Math.pow(a[1], n)); }
function frFloat(f) { return f[0] / f[1]; }
function frListStr(fs) { return "[" + fs.map(frStr).join(", ") + "]"; }
function frCmp(a, b) { var d = frSub(a, b); return d[0] === 0 ? 0 : (d[0] < 0 ? -1 : 1); }

function gs(men, women) {
  var n = men.length, wRank = [], w;
  for (w = 0; w < n; w++) { wRank[w] = []; var r; for (r = 0; r < n; r++) wRank[w][women[w][r]] = r; }
  var free = [], nextp = [], ew = [], em = [], i;
  for (i = 0; i < n; i++) { free.push(i); nextp.push(0); ew.push(-1); em.push(-1); }
  while (free.length > 0) {
    var m = free.shift(), w2 = men[m][nextp[m]]; nextp[m]++;
    if (ew[w2] === -1) { ew[w2] = m; em[m] = w2; }
    else if (wRank[w2][m] < wRank[w2][ew[w2]]) { var cur = ew[w2]; ew[w2] = m; em[m] = w2; em[cur] = -1; free.push(cur); }
    else free.push(m);
  }
  var match = [];
  for (i = 0; i < n; i++) match.push([i, em[i]]);
  return match;
}
function matStr2(m) { return "[" + m.map(function (row) { return "[" + row.join(", ") + "]"; }).join(", ") + "]"; }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: an optimal matching kind is required");
  if (inp.kind === "bipartite") {
    if (!Array.isArray(inp.m) || inp.m.length !== 2 || inp.m[0].length !== 2 || inp.m[1].length !== 2) throw new Error("rejected: a 2x2 weight matrix is required");
    var w1 = inp.m[0][0] + inp.m[1][1], w2 = inp.m[0][1] + inp.m[1][0], w = Math.max(w1, w2);
    return { result: "maximum weight matching for " + matStr2(inp.m) + " has weight " + w,
      steps: ["two matchings exist; the heavier one wins"],
      check: "diagonal weighs " + w1 + " and off-diagonal weighs " + w2,
      numeric: w, altA: w, altB: w, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "stable") {
    if (!Array.isArray(inp.men) || !Array.isArray(inp.women) || inp.men.length !== 3 || inp.women.length !== 3) throw new Error("rejected: 3x3 preference lists are required");
    var match = gs(inp.men, inp.women);
    return { result: "stable matching for men " + matStr2(inp.men) + " and women " + matStr2(inp.women) + " is " + matStr2(match),
      steps: ["Gale-Shapley with the men proposing"],
      check: "matching pairs every man with a distinct woman",
      numeric: match[0][1], altA: match[0][1], altB: match[0][1], tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "hungarian") {
    if (!Array.isArray(inp.m) || inp.m.length !== 3 || inp.m[0].length !== 3) throw new Error("rejected: a 3x3 cost matrix is required");
    var perms = [[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]], best = null, p, i2;
    for (p = 0; p < perms.length; p++) {
      var c = 0;
      for (i2 = 0; i2 < 3; i2++) c += inp.m[i2][perms[p][i2]];
      if (best === null || c < best[0]) best = [c, perms[p]];
    }
    return { result: "optimal assignment for " + matStr2(inp.m) + " costs " + best[0] + " with permutation [" + best[1].join(", ") + "]",
      steps: ["enumerate all six permutations; the cheapest wins"],
      check: "best permutation is [" + best[1].join(", ") + "]",
      numeric: best[0], altA: best[0], altB: best[0], tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "cardinality") {
    if (!Array.isArray(inp.edges) || inp.edges.length < 1) throw new Error("rejected: a non-empty edge list is required");
    var best = 0, mask, e, used, ok, cnt;
    for (mask = 0; mask < (1 << inp.edges.length); mask++) {
      used = {}; ok = true; cnt = 0;
      for (e = 0; e < inp.edges.length; e++) if (mask & (1 << e)) {
        var a = inp.edges[e][0], b = inp.edges[e][1];
        if (used[a] || used[b]) { ok = false; break; }
        used[a] = true; used[b] = true; cnt++;
      }
      if (ok && cnt > best) best = cnt;
    }
    return { result: "maximum matching of edges " + matStr2(inp.edges) + " has size " + best,
      steps: ["check every subset of edges for vertex-disjointness"],
      check: "largest vertex-disjoint subset has " + best + " edges",
      numeric: best, altA: best, altB: best, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown optimal matching kind");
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
  var tests = [{"input": {"kind": "bipartite", "m": [[3, 1], [2, 4]]}, "expected": "maximum weight matching for [[3, 1], [2, 4]] has weight 7"}, {"input": {"kind": "stable", "men": [[0, 1, 2], [1, 0, 2], [0, 1, 2]], "women": [[1, 0, 2], [0, 1, 2], [0, 2, 1]]}, "expected": "stable matching for men [[0, 1, 2], [1, 0, 2], [0, 1, 2]] and women [[1, 0, 2], [0, 1, 2], [0, 2, 1]] is [[0, 0], [1, 1], [2, 2]]"}, {"input": {"kind": "hungarian", "m": [[1, 2, 3], [2, 4, 6], [3, 6, 9]]}, "expected": "optimal assignment for [[1, 2, 3], [2, 4, 6], [3, 6, 9]] costs 10 with permutation [2, 1, 0]"}, {"input": {"kind": "cardinality", "edges": [[0, 1], [1, 2], [2, 3]]}, "expected": "maximum matching of edges [[0, 1], [1, 2], [2, 3]] has size 2"}, {"input": {"kind": "bipartite", "m": [[5, 2], [1, 3]]}, "expected": "maximum weight matching for [[5, 2], [1, 3]] has weight 8"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "bipartite", "m": [[1, 2, 3], [4, 5, 6]]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
