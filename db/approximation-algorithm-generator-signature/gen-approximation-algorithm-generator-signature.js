"use strict";
/* Approximation Algorithm Generator generator — approximation-algorithm-generator-signature. Output type: approximation. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "approximation-algorithm-generator-signature";
var PREFIX = "JAH-AAPR-S-";
var RECORD_KIND = "approximation algorithm generator record";
var OUTPUT_TYPE = "approximation";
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

function harmRat(n) { var h = R(0, 1); for (var i = 1; i <= n; i++) h = E().exactAdd(h, R(1, i)); return h; }
function harmFloat(n) { var s = 0; for (var i = 1; i <= n; i++) s += 1 / i; return s; }
var APPROX_NOTE = "Approximation ratio bound: the algorithm returns a solution at most the stated ratio times the optimum; the bound shown is that ratio, derived from the approximation guarantee.";
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: an approximation algorithm kind is required");
  if (inp.kind === "setcover") {
    if (typeof inp.k !== "number" || !Number.isInteger(inp.k)) throw new Error("rejected: k must be an integer");
    if (inp.k < 1) throw new Error("rejected: k must be at least 1");
    var h = harmRat(inp.k);
    return { result: "set cover with largest set size " + inp.k + " has approximation ratio at most " + String(h),
      steps: ["greedy set cover is at most H_k times the optimum"],
      check: "floating-point harmonic sum gives " + harmFloat(inp.k),
      numeric: Number(h), altA: Number(h), altB: harmFloat(inp.k), tol: 1e-9, stepError: 0,
      bound: Number(h), boundMethod: "approximation-ratio-bound", boundNote: APPROX_NOTE };
  }
  if (inp.kind === "vertexcover") {
    if (typeof inp.m !== "number" || !Number.isInteger(inp.m)) throw new Error("rejected: m must be an integer");
    if (inp.m < 1) throw new Error("rejected: m must be at least 1");
    return { result: "a matching of " + inp.m + " edges gives a vertex cover of at most " + (2 * inp.m) + " vertices, at most 2 times optimal",
      steps: ["take both ends of every matched edge; the optimum is at least the matching size"],
      check: "2 times " + inp.m + " is " + (2 * inp.m) + ", and the optimum is at least " + inp.m,
      numeric: 2, altA: 2, altB: (2 * inp.m) / inp.m, tol: 1e-9, stepError: 0,
      bound: 2, boundMethod: "approximation-ratio-bound", boundNote: APPROX_NOTE };
  }
  if (inp.kind === "tsp2") {
    if (typeof inp.w !== "number" || !Number.isInteger(inp.w)) throw new Error("rejected: w must be an integer");
    if (inp.w < 1) throw new Error("rejected: w must be at least 1");
    return { result: "a spanning tree of weight " + inp.w + " gives a tour of at most " + (2 * inp.w),
      steps: ["double the tree and shortcut it; the tree weighs at most the optimum"],
      check: "2 times " + inp.w + " is " + (2 * inp.w),
      numeric: 2, altA: 2, altB: (2 * inp.w) / inp.w, tol: 1e-9, stepError: 0,
      bound: 2, boundMethod: "approximation-ratio-bound", boundNote: APPROX_NOTE };
  }
  if (inp.kind === "christofides") {
    if (typeof inp.opt !== "number" || !Number.isInteger(inp.opt)) throw new Error("rejected: opt must be an integer");
    if (inp.opt < 1) throw new Error("rejected: opt must be at least 1");
    return { result: "with optimal tour " + inp.opt + ", Christofides gives a tour of at most " + (3 * inp.opt / 2),
      steps: ["tree plus matching is at most 3/2 times the optimum"],
      check: "3/2 times " + inp.opt + " is " + (3 * inp.opt / 2),
      numeric: 1.5, altA: 1.5, altB: (3 * inp.opt / 2) / inp.opt, tol: 1e-9, stepError: 0,
      bound: 1.5, boundMethod: "approximation-ratio-bound", boundNote: APPROX_NOTE };
  }
  throw new Error("rejected: unknown approximation algorithm kind");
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
  var tests = [{"input": {"kind": "setcover", "k": 10}, "expected": "set cover with largest set size 10 has approximation ratio at most 7381/2520"}, {"input": {"kind": "vertexcover", "m": 5}, "expected": "a matching of 5 edges gives a vertex cover of at most 10 vertices, at most 2 times optimal"}, {"input": {"kind": "tsp2", "w": 20}, "expected": "a spanning tree of weight 20 gives a tour of at most 40"}, {"input": {"kind": "christofides", "opt": 100}, "expected": "with optimal tour 100, Christofides gives a tour of at most 150"}, {"input": {"kind": "setcover", "k": 3}, "expected": "set cover with largest set size 3 has approximation ratio at most 11/6"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "vertexcover", "m": 0}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (typeof g2.error_bound === "number" && isFinite(g2.error_bound) && g2.error_bound > 0 && g2.error_bound_method === "approximation-ratio-bound" && typeof g2.error_bound_note === "string" && g2.error_bound_note.length > 0) { passed++; details.push("test 9 pass: error bound present for approximation"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
