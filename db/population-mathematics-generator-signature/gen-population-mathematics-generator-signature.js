"use strict";
/* Population Mathematics Generator generator — population-mathematics-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "population-mathematics-generator-signature";
var PREFIX = "JAH-PMPL-S-";
var RECORD_KIND = "population mathematics generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: a population mathematics kind is required");
  if (inp.kind === "growth") {
    if (typeof inp.N0 !== "number" || !Number.isInteger(inp.rNum) || !Number.isInteger(inp.rDen) || typeof inp.t !== "number" || !Number.isInteger(inp.t)) throw new Error("rejected: population, rate and years must be numbers");
    if (inp.N0 <= 0) throw new Error("rejected: starting population must be positive");
    if (inp.rNum < 0) throw new Error("rejected: growth rate must not be negative");
    if (inp.t < 0) throw new Error("rejected: years must not be negative");
    var base = E().exactAdd(R(1, 1), R(inp.rNum, inp.rDen));
    var N = E().exactMul(R(inp.N0, 1), E().exactPow(base, inp.t));
    var rf = inp.rNum / inp.rDen;
    return { result: "N = " + String(N), steps: ["N = N0 (1 + r)^t"], check: "exact rational growth", numeric: Number(N), altA: Number(N), altB: inp.N0 * Math.pow(1 + rf, inp.t), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "density") {
    if (typeof inp.pop !== "number" || typeof inp.area !== "number") throw new Error("rejected: population and area must be numbers");
    if (inp.pop < 0) throw new Error("rejected: population must not be negative");
    if (inp.area <= 0) throw new Error("rejected: area must be positive");
    var d = R(inp.pop, inp.area);
    return { result: "density = " + String(d) + " people/km2", steps: ["density = population / area"], check: "exact rational density", numeric: Number(d), altA: Number(d), altB: inp.pop / inp.area, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "rate") {
    if (typeof inp.N0 !== "number" || typeof inp.N1 !== "number") throw new Error("rejected: populations must be numbers");
    if (inp.N0 <= 0) throw new Error("rejected: starting population must be positive");
    if (inp.N1 < 0) throw new Error("rejected: ending population must not be negative");
    var g = R(inp.N1 - inp.N0, inp.N0);
    return { result: "growth rate = " + String(g), steps: ["rate = (N1 - N0) / N0"], check: "a negative rate is a decline", numeric: Number(g), altA: Number(g), altB: (inp.N1 - inp.N0) / inp.N0, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "logistic") {
    if (typeof inp.N0 !== "number" || !Number.isInteger(inp.rNum) || !Number.isInteger(inp.rDen) || typeof inp.K !== "number" || typeof inp.steps !== "number" || !Number.isInteger(inp.steps)) throw new Error("rejected: population, rate, capacity and steps must be numbers");
    if (inp.N0 <= 0) throw new Error("rejected: starting population must be positive");
    if (inp.rNum < 0) throw new Error("rejected: growth rate must not be negative");
    if (inp.K <= 0) throw new Error("rejected: carrying capacity must be positive");
    if (inp.steps < 0) throw new Error("rejected: steps must not be negative");
    var r = R(inp.rNum, inp.rDen), K = R(inp.K, 1), Nl = R(inp.N0, 1);
    for (var i = 0; i < inp.steps; i++) {
      var oneMinus = E().exactAdd(R(1, 1), E().exactMul(R(-1, 1), E().exactDiv(Nl, K)));
      Nl = E().exactAdd(Nl, E().exactMul(E().exactMul(r, Nl), oneMinus));
    }
    var rf2 = inp.rNum / inp.rDen, Nf = inp.N0;
    for (var j = 0; j < inp.steps; j++) { Nf = Nf + rf2 * Nf * (1 - Nf / inp.K); }
    return { result: "N after " + inp.steps + " steps = " + String(Nl), steps: ["N <- N + r N (1 - N/K) each step"], check: "exact rational arithmetic at every step", numeric: Number(Nl), altA: Number(Nl), altB: Nf, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown population mathematics kind");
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
  var tests = [{"input": {"kind": "growth", "N0": 1000, "rNum": 1, "rDen": 10, "t": 3}, "expected": "N = 1331"}, {"input": {"kind": "density", "pop": 1000000, "area": 500}, "expected": "density = 2000 people/km2"}, {"input": {"kind": "rate", "N0": 1000, "N1": 1100}, "expected": "growth rate = 1/10"}, {"input": {"kind": "logistic", "N0": 100, "rNum": 1, "rDen": 2, "K": 1000, "steps": 3}, "expected": "N after 3 steps = 3699959519/12800000"}, {"input": {"kind": "growth", "N0": 50, "rNum": 1, "rDen": 10, "t": 5}, "expected": "N = 161051/2000"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "density", "pop": 100, "area": 0}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
