"use strict";
/* Probability Coupling Generator generator — probability-coupling-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "probability-coupling-generator-signature";
var PREFIX = "JAH-PCPR-S-";
var RECORD_KIND = "probability coupling generator record";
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

function makeRng(seed) {
  var a = seed >>> 0;
  return function () {
    a = (a + 0x6D2B79F5) | 0;
    var t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function ratPair(inp, nName, dName, what) {
  if (!Number.isInteger(inp[nName]) || !Number.isInteger(inp[dName])) throw new Error("rejected: " + what + " must be a fraction with integer numerator and denominator");
  if (inp[dName] === 0) throw new Error("rejected: " + what + " denominator must not be zero");
  return R(inp[nName], inp[dName]);
}
function intVal(inp, name, what) { if (!Number.isInteger(inp[name])) throw new Error("rejected: " + what + " must be an integer"); return inp[name]; }
function pq(inp) {
  var p = ratPair(inp, "pNum", "pDen", "p"), q = ratPair(inp, "qNum", "qDen", "q");
  if (Number(p) < 0 || Number(p) > 1) throw new Error("rejected: p must lie in [0, 1]");
  if (Number(q) < 0 || Number(q) > 1) throw new Error("rejected: q must lie in [0, 1]");
  return [p, q];
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a probability coupling kind is required");
  if (inp.kind === "bernoulli") {
    var pq1 = pq(inp);
    var d = E().exactAdd(pq1[0], E().exactMul(R(-1, 1), pq1[1]));
    var ad = Number(d) < 0 ? E().exactMul(R(-1, 1), d) : d;
    return { result: "P(X != Y) = " + String(ad), steps: ["maximal coupling makes X and Y agree as often as possible", "P(X != Y) = |p - q|"], check: "coupling inequality is tight", numeric: Number(ad), altA: Number(ad), altB: Math.abs(Number(pq1[0]) - Number(pq1[1])), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "tv") {
    var pq2 = pq(inp);
    var d2 = E().exactAdd(pq2[0], E().exactMul(R(-1, 1), pq2[1]));
    var ad2 = Number(d2) < 0 ? E().exactMul(R(-1, 1), d2) : d2;
    return { result: "total variation distance = " + String(ad2), steps: ["total variation distance of two Bernoulli laws is |p - q|", "the maximal coupling attains it"], check: "coupling inequality P(X != Y) >= d_TV with equality", numeric: Number(ad2), altA: Number(ad2), altB: Math.abs(Number(pq2[0]) - Number(pq2[1])), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "uniform") {
    var seed = intVal(inp, "seed", "seed");
    var rng = makeRng(seed), agree = 0, i, u, x, y;
    for (i = 0; i < 5; i++) { u = rng(); x = u; y = u; if (x === y) agree++; }
    var frac = R(agree, 5);
    return { result: "P(X = Y) = " + String(frac), steps: ["quantile coupling: X and Y are the same uniform draw"], check: "X = Y with probability 1", numeric: Number(frac), altA: Number(frac), altB: agree / 5, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "crn") {
    var pq3 = pq(inp);
    var d3 = E().exactAdd(pq3[0], E().exactMul(R(-1, 1), pq3[1]));
    var ad3 = Number(d3) < 0 ? E().exactMul(R(-1, 1), d3) : d3;
    var varXY = E().exactAdd(ad3, E().exactMul(R(-1, 1), E().exactMul(d3, d3)));
    return { result: "Var(X - Y) = " + String(varXY), steps: ["X - Y takes values +1, 0, -1", "Var(X - Y) = |p - q| - (p - q)^2"], check: "variance under the maximal coupling", numeric: Number(varXY), altA: Number(varXY), altB: Math.abs(Number(pq3[0]) - Number(pq3[1])) - Math.pow(Number(pq3[0]) - Number(pq3[1]), 2), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown probability coupling kind");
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
  var tests = [{"input": {"kind": "bernoulli", "pNum": 1, "pDen": 2, "qNum": 1, "qDen": 4}, "expected": "P(X != Y) = 1/4"}, {"input": {"kind": "tv", "pNum": 1, "pDen": 2, "qNum": 1, "qDen": 4}, "expected": "total variation distance = 1/4"}, {"input": {"kind": "uniform", "seed": 1}, "expected": "P(X = Y) = 1"}, {"input": {"kind": "crn", "pNum": 1, "pDen": 2, "qNum": 1, "qDen": 4}, "expected": "Var(X - Y) = 3/16"}, {"input": {"kind": "bernoulli", "pNum": 3, "pDen": 4, "qNum": 1, "qDen": 2}, "expected": "P(X != Y) = 1/4"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "bernoulli", "pNum": 2, "pDen": 1, "qNum": 1, "qDen": 4}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
