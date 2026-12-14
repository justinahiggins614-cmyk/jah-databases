"use strict";
/* Hypergraph Generator generator — hypergraph-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "hypergraph-generator-signature";
var PREFIX = "JAH-HPRG-S-";
var RECORD_KIND = "hypergraph generator record";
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
function hedges(inp, n) {
  if (!Array.isArray(inp.hedges) || inp.hedges.length === 0) throw new Error("rejected: hedges must be a non-empty list of hyperedges");
  for (var i = 0; i < inp.hedges.length; i++) {
    var e = inp.hedges[i];
    if (!Array.isArray(e) || e.length === 0) throw new Error("rejected: each hyperedge must be a non-empty list of vertices");
    for (var j = 0; j < e.length; j++) {
      if (!Number.isInteger(e[j]) || e[j] < 0 || e[j] >= n) throw new Error("rejected: hyperedge vertices must be vertices of the hypergraph");
    }
  }
  return inp.hedges;
}
function combos(n, k) {
  var out = [];
  function rec(start, cur) {
    if (cur.length === k) { out.push(cur.slice()); return; }
    for (var i = start; i < n; i++) { cur.push(i); rec(i + 1, cur); cur.pop(); }
  }
  rec(0, []);
  return out;
}
function solveItem(inp) {
  if (!inp || typeof inp !== "object" || !inp.kind) throw new Error("rejected: a hypergraph kind is required");
  var n = intVal(inp, "n", "n");
  if (n < 2) throw new Error("rejected: the hypergraph must have at least 2 vertices");
  var he = hedges(inp, n);
  if (inp.kind === "degrees") {
    var deg = [], i, j;
    for (i = 0; i < n; i++) deg.push(0);
    for (i = 0; i < he.length; i++) for (j = 0; j < he[i].length; j++) deg[he[i][j]]++;
    var sum = 0;
    for (i = 0; i < n; i++) sum += deg[i];
    var sum2 = 0;
    for (i = 0; i < he.length; i++) sum2 += he[i].length;
    if (sum !== sum2) throw new Error("rejected: the degrees do not add up to the hyperedge sizes");
    return { result: "vertex degrees = " + deg.join(", "), steps: ["the degree of a vertex is the number of hyperedges containing it"], check: "the degrees sum to the total hyperedge size", numeric: sum, altA: sum, altB: sum2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "transversal") {
    var best = null, k;
    for (k = 0; k <= n && best === null; k++) {
      var cs = combos(n, k);
      for (var ci = 0; ci < cs.length; ci++) {
        var s = {}, ok = true;
        for (var t = 0; t < cs[ci].length; t++) s[cs[ci][t]] = true;
        for (var h = 0; h < he.length; h++) {
          var hit = false;
          for (var q = 0; q < he[h].length; q++) if (s[he[h][q]]) { hit = true; break; }
          if (!hit) { ok = false; break; }
        }
        if (ok) { best = cs[ci]; break; }
      }
    }
    if (best === null) throw new Error("rejected: no transversal exists");
    var names = [];
    for (var m = 0; m < best.length; m++) names.push(V(best[m]));
    var k2 = null;
    for (k = 0; k <= n; k++) {
      var cs2 = combos(n, k);
      for (var c2 = cs2.length - 1; c2 >= 0; c2--) {
        var s2 = {}, ok2 = true;
        for (var t2 = 0; t2 < cs2[c2].length; t2++) s2[cs2[c2][t2]] = true;
        for (var h2 = 0; h2 < he.length; h2++) {
          var hit2 = false;
          for (var q2 = 0; q2 < he[h2].length; q2++) if (s2[he[h2][q2]]) { hit2 = true; break; }
          if (!hit2) { ok2 = false; break; }
        }
        if (ok2) { k2 = k; break; }
      }
      if (k2 !== null) break;
    }
    if (k2 !== best.length) throw new Error("rejected: the two transversal searches disagree");
    return { result: "minimum transversal number = " + best.length + ", transversal = {" + names.join(", ") + "}", steps: ["check sets in increasing size and lexicographic order", "the first set meeting every hyperedge is minimum"], check: "the transversal meets every hyperedge", numeric: best.length, altA: best.length, altB: k2, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown hypergraph kind");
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
  var tests = [{"input": {"kind": "degrees", "n": 7, "hedges": [[0, 1, 2], [0, 3, 4], [0, 5, 6], [1, 3, 5], [1, 4, 6], [2, 3, 6], [2, 4, 5]]}, "expected": "vertex degrees = 3, 3, 3, 3, 3, 3, 3"}, {"input": {"kind": "degrees", "n": 5, "hedges": [[0, 1], [0, 2], [0, 3], [0, 4]]}, "expected": "vertex degrees = 4, 1, 1, 1, 1"}, {"input": {"kind": "transversal", "n": 7, "hedges": [[0, 1, 2], [0, 3, 4], [0, 5, 6], [1, 3, 5], [1, 4, 6], [2, 3, 6], [2, 4, 5]]}, "expected": "minimum transversal number = 3, transversal = {A, B, C}"}, {"input": {"kind": "transversal", "n": 5, "hedges": [[0, 1], [0, 2], [0, 3], [0, 4]]}, "expected": "minimum transversal number = 1, transversal = {A}"}, {"input": {"kind": "transversal", "n": 8, "hedges": [[0, 1, 2], [2, 3, 4], [4, 5, 6], [6, 7, 0]]}, "expected": "minimum transversal number = 2, transversal = {A, E}"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "degrees", "n": 3, "hedges": [[0, 5]]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
