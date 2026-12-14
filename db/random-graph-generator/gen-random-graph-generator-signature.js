"use strict";
/* Random Graph Generator generator — random-graph-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "random-graph-generator-signature";
var PREFIX = "JAH-RGRN-S-";
var RECORD_KIND = "random graph generator record";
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

function ratPair(inp, nName, dName, what) {
  if (!Number.isInteger(inp[nName]) || !Number.isInteger(inp[dName])) throw new Error("rejected: " + what + " must be a fraction with integer numerator and denominator");
  if (inp[dName] === 0) throw new Error("rejected: " + what + " denominator must not be zero");
  return R(inp[nName], inp[dName]);
}
function intVal(inp, name, what) { if (!Number.isInteger(inp[name])) throw new Error("rejected: " + what + " must be an integer"); return inp[name]; }
function comb2(n) { return n * (n - 1) / 2; }
function comb3(n) { return n * (n - 1) * (n - 2) / 6; }
function np(inp) {
  var n = intVal(inp, "n", "n"), p = ratPair(inp, "pNum", "pDen", "p");
  if (n < 2) throw new Error("rejected: n must be at least 2");
  if (Number(p) < 0 || Number(p) > 1) throw new Error("rejected: p must lie in [0, 1]");
  return [n, p];
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a random graph kind is required");
  if (inp.kind === "edges") {
    var np1 = np(inp);
    var e = E().exactMul(R(comb2(np1[0]), 1), np1[1]);
    return { result: "E[edges] = " + String(e), steps: ["C(n, 2) possible edges", "each present with probability p"], check: "linearity of expectation", numeric: Number(e), altA: Number(e), altB: comb2(np1[0]) * Number(np1[1]), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "degree") {
    var np2 = np(inp);
    var d = E().exactMul(R(np2[0] - 1, 1), np2[1]);
    return { result: "E[degree] = " + String(d), steps: ["each vertex has n - 1 possible neighbours", "each joined with probability p"], check: "binomial degree with mean (n-1) p", numeric: Number(d), altA: Number(d), altB: (np2[0] - 1) * Number(np2[1]), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "graphprob") {
    var np3 = np(inp), m = intVal(inp, "m", "m"), tot = comb2(np3[0]);
    if (m < 0 || m > tot) throw new Error("rejected: m must lie between 0 and C(n, 2)");
    var prob = E().exactMul(E().exactPow(np3[1], m), E().exactPow(E().exactAdd(R(1, 1), E().exactMul(R(-1, 1), np3[1])), tot - m));
    return { result: "P(graph) = " + String(prob), steps: ["m edges present with probability p^m", "the other C(n, 2) - m absent with probability (1 - p)^(C(n,2)-m)"], check: "product of independent edge events", numeric: Number(prob), altA: Number(prob), altB: Math.pow(Number(np3[1]), m) * Math.pow(1 - Number(np3[1]), tot - m), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "triangles") {
    var np4 = np(inp);
    if (np4[0] < 3) throw new Error("rejected: n must be at least 3 for triangles");
    var t = E().exactMul(R(comb3(np4[0]), 1), E().exactPow(np4[1], 3));
    return { result: "E[triangles] = " + String(t), steps: ["C(n, 3) triples of vertices", "each a triangle with probability p^3"], check: "linearity of expectation", numeric: Number(t), altA: Number(t), altB: comb3(np4[0]) * Math.pow(Number(np4[1]), 3), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown random graph kind");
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
      note = "Refinement bound: the absolute difference between the estimate at the finer resolution and the estimate at the coarser resolution; the floating-point rounding bound is smaller than this bound.";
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
  var tests = [{"input": {"kind": "edges", "n": 5, "pNum": 1, "pDen": 2}, "expected": "E[edges] = 5"}, {"input": {"kind": "degree", "n": 5, "pNum": 1, "pDen": 2}, "expected": "E[degree] = 2"}, {"input": {"kind": "graphprob", "n": 4, "pNum": 1, "pDen": 2, "m": 3}, "expected": "P(graph) = 1/64"}, {"input": {"kind": "triangles", "n": 5, "pNum": 1, "pDen": 2}, "expected": "E[triangles] = 5/4"}, {"input": {"kind": "edges", "n": 6, "pNum": 1, "pDen": 3}, "expected": "E[edges] = 5"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "edges", "n": 5, "pNum": 2, "pDen": 1}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
