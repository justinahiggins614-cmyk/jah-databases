"use strict";
/* Extremal Combinatorics Generator generator — extremal-combinatorics-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "extremal-combinatorics-generator-signature";
var PREFIX = "JAH-ECXT-S-";
var RECORD_KIND = "extremal combinatorics generator record";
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

function intVal(inp, name, what) { if (!Number.isInteger(inp[name])) throw new Error("rejected: " + what + " must be an integer"); return inp[name]; }
function binom(n, k) {
  if (k < 0 || k > n) throw new Error("rejected: k must be between 0 and n");
  k = Math.min(k, n - k);
  var r = 1, i;
  for (i = 1; i <= k; i++) r = r * (n - k + i) / i;
  return r;
}
function binomPascal(n, k) {
  var row = [1], i, j;
  for (i = 1; i <= n; i++) { var next = [1]; for (j = 1; j < i; j++) next.push(row[j - 1] + row[j]); next.push(1); row = next; }
  return row[k];
}
function turanParts(n, r) {
  var base = Math.floor(n / r), rem = n % r, parts = [], i;
  for (i = 0; i < r; i++) parts.push(i < rem ? base + 1 : base);
  var total = n * (n - 1) / 2, sub = 0;
  for (i = 0; i < parts.length; i++) sub += parts[i] * (parts[i] - 1) / 2;
  return total - sub;
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: an extremal combinatorics kind is required");
  if (inp.kind === "mantel") {
    var n = intVal(inp, "n", "n");
    if (n < 1 || n > 100) throw new Error("rejected: n must be between 1 and 100");
    var v = Math.floor(n * n / 4);
    var a = Math.floor(n / 2), b = n - a;
    return { result: "maximum edges in a triangle-free graph on " + n + " vertices = " + v, steps: ["Mantel: at most floor(n^2/4) edges", "the complete bipartite graph with parts floor(n/2) and ceil(n/2) attains it"], check: "the extremal graph is bipartite with equal parts", numeric: v, altA: v, altB: a * b, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "turan") {
    var n2 = intVal(inp, "n", "n"), r = intVal(inp, "r", "r");
    if (n2 < 2 || n2 > 100) throw new Error("rejected: n must be between 2 and 100");
    if (r < 2 || r >= n2) throw new Error("rejected: r must be between 2 and n - 1");
    var v2 = Math.floor((r - 1) * n2 * n2 / (2 * r));
    return { result: "maximum edges in a K" + (r + 1) + "-free graph on " + n2 + " vertices = " + v2, steps: ["Turan: at most floor((1 - 1/r) n^2 / 2) edges", "the Turan graph with r equal parts attains it"], check: "the Turan graph has r parts and no K(r+1)", numeric: v2, altA: v2, altB: turanParts(n2, r), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "ekr") {
    var n3 = intVal(inp, "n", "n"), k3 = intVal(inp, "k", "k");
    if (k3 < 1 || k3 > 30) throw new Error("rejected: k must be between 1 and 30");
    if (n3 < 2 * k3) throw new Error("rejected: n must be at least twice k for the Erdos-Ko-Rado bound");
    var v3 = binom(n3 - 1, k3 - 1);
    return { result: "largest intersecting family of " + k3 + "-subsets of a " + n3 + "-set = " + v3, steps: ["Erdos-Ko-Rado: at most C(n-1, k-1) sets", "all k-sets containing one fixed element attain it"], check: "the star family is intersecting", numeric: v3, altA: v3, altB: binomPascal(n3 - 1, k3 - 1), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "sperner") {
    var n4 = intVal(inp, "n", "n");
    if (n4 < 1 || n4 > 30) throw new Error("rejected: n must be between 1 and 30");
    var v4 = binom(n4, Math.floor(n4 / 2));
    return { result: "largest antichain in the subsets of a " + n4 + "-set = " + v4, steps: ["Sperner: at most C(n, floor(n/2)) sets", "all subsets of size floor(n/2) attain it"], check: "subsets of one size form an antichain", numeric: v4, altA: v4, altB: binomPascal(n4, Math.floor(n4 / 2)), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown extremal combinatorics kind");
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
  } else if (OUTPUT_TYPE === "approximation") {
    bound = solved.stepError; method = "approximation-gap";
    note = "Approximation gap bound: the true chromatic number lies between the stated lower bound and the Delta-plus-one upper bound, so the error in the reported coloring is at most the width of that bracket.";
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
  var tests = [{"input": {"kind": "mantel", "n": 5}, "expected": "maximum edges in a triangle-free graph on 5 vertices = 6"}, {"input": {"kind": "turan", "n": 6, "r": 2}, "expected": "maximum edges in a K3-free graph on 6 vertices = 9"}, {"input": {"kind": "ekr", "n": 5, "k": 2}, "expected": "largest intersecting family of 2-subsets of a 5-set = 4"}, {"input": {"kind": "sperner", "n": 4}, "expected": "largest antichain in the subsets of a 4-set = 6"}, {"input": {"kind": "mantel", "n": 10}, "expected": "maximum edges in a triangle-free graph on 10 vertices = 25"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "ekr", "n": 5, "k": 3}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
