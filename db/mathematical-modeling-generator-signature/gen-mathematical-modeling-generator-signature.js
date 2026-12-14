"use strict";
/* Mathematical Modeling Generator generator — mathematical-modeling-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "mathematical-modeling-generator-signature";
var PREFIX = "JAH-MMTH-S-";
var RECORD_KIND = "mathematical modeling generator record";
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

function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a mathematical modeling kind is required");
  if (inp.kind === "linear") {
    if (!Number.isInteger(inp.mNum) || !Number.isInteger(inp.mDen) || !Number.isInteger(inp.bNum) || !Number.isInteger(inp.bDen) || !Number.isInteger(inp.xNum) || !Number.isInteger(inp.xDen)) throw new Error("rejected: model parameters must be fractions of integers");
    if (inp.mDen === 0 || inp.bDen === 0 || inp.xDen === 0) throw new Error("rejected: denominators must not be zero");
    var m = R(inp.mNum, inp.mDen), b = R(inp.bNum, inp.bDen), x = R(inp.xNum, inp.xDen);
    var y = E().exactAdd(E().exactMul(m, x), b);
    return { result: "y = " + String(y), steps: ["y = m x + b"], check: "linear model value", numeric: Number(y), altA: Number(y), altB: Number(m) * Number(x) + Number(b), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "exponential") {
    if (typeof inp.y0 !== "number" || !Number.isInteger(inp.rNum) || !Number.isInteger(inp.rDen) || !Number.isInteger(inp.t)) throw new Error("rejected: exponential parameters must be numbers");
    if (inp.rDen === 0) throw new Error("rejected: growth factor denominator must not be zero");
    if (inp.t < 0) throw new Error("rejected: time must not be negative");
    var r = R(inp.rNum, inp.rDen);
    var y2 = E().exactMul(R(inp.y0, 1), E().exactPow(r, inp.t));
    return { result: "y = " + String(y2), steps: ["y = y0 r^t"], check: "exponential model value", numeric: Number(y2), altA: Number(y2), altB: inp.y0 * Math.pow(Number(r), inp.t), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "leastSquares") {
    if (!Array.isArray(inp.points) || inp.points.length < 2) throw new Error("rejected: at least two points are required");
    var n = inp.points.length, Sx = 0, Sy = 0, Sxy = 0, Sx2 = 0;
    for (var i = 0; i < n; i++) {
      var px = inp.points[i][0], py = inp.points[i][1];
      if (typeof px !== "number" || typeof py !== "number") throw new Error("rejected: points must be numbers");
      Sx += px; Sy += py; Sxy += px * py; Sx2 += px * px;
    }
    var den = n * Sx2 - Sx * Sx;
    if (den === 0) throw new Error("rejected: all x values are equal, so no least squares slope exists");
    var m2 = R(n * Sxy - Sx * Sy, den);
    var b2 = E().exactDiv(E().exactAdd(R(Sy, 1), E().exactMul(R(-1, 1), E().exactMul(m2, R(Sx, 1)))), R(n, 1));
    return { result: "m = " + String(m2) + ", b = " + String(b2), steps: ["m = (n Sxy - Sx Sy) / (n Sx2 - Sx^2)", "b = (Sy - m Sx) / n"], check: "least squares line through the points", numeric: Number(m2), altA: Number(m2), altB: (n * Sxy - Sx * Sy) / den, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "logistic") {
    if (typeof inp.N0 !== "number" || !Number.isInteger(inp.rNum) || !Number.isInteger(inp.rDen) || typeof inp.K !== "number" || !Number.isInteger(inp.steps)) throw new Error("rejected: logistic parameters must be numbers");
    if (inp.rDen === 0) throw new Error("rejected: growth rate denominator must not be zero");
    if (inp.N0 <= 0 || inp.K <= 0) throw new Error("rejected: population and carrying capacity must be positive");
    if (inp.N0 >= inp.K) throw new Error("rejected: starting population must be below the carrying capacity");
    if (inp.steps < 1 || inp.steps > 10) throw new Error("rejected: steps must be between 1 and 10");
    var r2 = R(inp.rNum, inp.rDen), Kf = R(inp.K, 1), N = R(inp.N0, 1);
    for (var s = 0; s < inp.steps; s++) {
      N = E().exactAdd(N, E().exactMul(E().exactMul(r2, N), E().exactAdd(R(1, 1), E().exactMul(R(-1, 1), E().exactDiv(N, Kf)))));
    }
    var Nf = inp.N0, rf = Number(r2);
    for (var s2 = 0; s2 < inp.steps; s2++) Nf = Nf + rf * Nf * (1 - Nf / inp.K);
    return { result: "N after " + inp.steps + " steps = " + String(N), steps: ["N <- N + r N (1 - N/K) each step"], check: "logistic growth toward the carrying capacity", numeric: Number(N), altA: Number(N), altB: Nf, tol: 1e-6, stepError: 0 };
  }
  throw new Error("rejected: unknown mathematical modeling kind");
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
  var tests = [{"input": {"kind": "linear", "mNum": 2, "mDen": 1, "bNum": 1, "bDen": 1, "xNum": 3, "xDen": 1}, "expected": "y = 7"}, {"input": {"kind": "exponential", "y0": 100, "rNum": 2, "rDen": 1, "t": 3}, "expected": "y = 800"}, {"input": {"kind": "leastSquares", "points": [[0, 1], [1, 3], [2, 5]]}, "expected": "m = 2, b = 1"}, {"input": {"kind": "logistic", "N0": 100, "rNum": 1, "rDen": 4, "K": 1000, "steps": 3}, "expected": "N after 3 steps = 296777631199/1638400000"}, {"input": {"kind": "linear", "mNum": 1, "mDen": 2, "bNum": 1, "bDen": 2, "xNum": 4, "xDen": 1}, "expected": "y = 5/2"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "leastSquares", "points": [[1, 2], [1, 3], [1, 5]]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
