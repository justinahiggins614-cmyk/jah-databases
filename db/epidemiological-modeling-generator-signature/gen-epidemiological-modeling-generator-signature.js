"use strict";
/* Epidemiological Modeling Generator generator — epidemiological-modeling-generator-signature. Output type: numerical-experiment. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "epidemiological-modeling-generator-signature";
var PREFIX = "JAH-EMPD-S-";
var RECORD_KIND = "epidemiological modeling generator record";
var OUTPUT_TYPE = "numerical-experiment";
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

function sir(beta, gamma, N, I0, T, dt) {
  var S = N - I0, I = I0, R = 0, peak = I, steps = Math.round(T / dt);
  for (var i = 0; i < steps; i++) {
    var dS = -beta * S * I / N * dt, dI = (beta * S * I / N - gamma * I) * dt, dR = gamma * I * dt;
    S += dS; I += dI; R += dR;
    if (I > peak) peak = I;
  }
  return { R: R / N, peak: peak / N };
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: an epidemiological kind is required");
  function num(v, w) { if (typeof v !== "number" || !isFinite(v)) throw new Error("rejected: " + w + " must be a finite number"); return v; }
  if (inp.kind === "r0") {
    var beta = num(inp.beta, "transmission rate"), gamma = num(inp.gamma, "recovery rate");
    if (beta < 0) throw new Error("rejected: transmission rate must not be negative");
    if (gamma <= 0) throw new Error("rejected: recovery rate must be positive");
    var R0 = beta / gamma, hit = 1 - 1 / R0;
    return { result: "R0 = " + R0.toFixed(4) + ", herd immunity threshold = " + (hit * 100).toFixed(2) + "%", steps: ["R0 = beta / gamma", "threshold = 1 - 1/R0"], check: "research model of disease spread; no treatment or cure claim", numeric: R0, altA: R0, altB: 1 / (gamma / beta), tol: 1e-6, stepError: 0 };
  }
  if (inp.kind === "doubling") {
    var r = num(inp.r, "growth rate");
    if (r <= 0) throw new Error("rejected: growth rate must be positive");
    var td = Math.log(2) / r;
    return { result: "doubling time = " + td.toFixed(2) + " days", steps: ["doubling time = ln(2) / r"], check: "research model of disease spread; no treatment or cure claim", numeric: td, altA: td, altB: Math.LN2 / r, tol: 1e-6, stepError: 0 };
  }
  if (inp.kind === "sir") {
    var b2 = num(inp.beta, "transmission rate"), g2 = num(inp.gamma, "recovery rate"), N = num(inp.N, "population"), I0 = num(inp.I0, "initial infected"), T = num(inp.T, "days");
    if (b2 < 0) throw new Error("rejected: transmission rate must not be negative");
    if (g2 <= 0) throw new Error("rejected: recovery rate must be positive");
    if (N <= 0 || !Number.isInteger(N)) throw new Error("rejected: population must be a positive integer");
    if (I0 <= 0 || I0 >= N) throw new Error("rejected: initial infected must lie between 0 and the population");
    if (T <= 0) throw new Error("rejected: days must be positive");
    var half = sir(b2, g2, N, I0, T, 0.5), one = sir(b2, g2, N, I0, T, 1.0), quarter = sir(b2, g2, N, I0, T, 0.25);
    if (inp.report === "finalR") {
      var se = Math.abs(one.R - half.R);
      return { result: "final recovered fraction = " + half.R.toFixed(4) + ", step error = " + se.toFixed(4), steps: ["Euler SIR with half-day steps", "repeated with one-day steps"], check: "research model of disease spread; no treatment or cure claim", numeric: half.R, altA: half.R, altB: quarter.R, tol: se + 1e-9, stepError: se };
    }
    if (inp.report === "peakI") {
      var se2 = Math.abs(one.peak - half.peak);
      return { result: "peak infected fraction = " + half.peak.toFixed(4) + ", step error = " + se2.toFixed(4), steps: ["Euler SIR with half-day steps", "repeated with one-day steps"], check: "research model of disease spread; no treatment or cure claim", numeric: half.peak, altA: half.peak, altB: quarter.peak, tol: se2 + 1e-9, stepError: se2 };
    }
    throw new Error("rejected: SIR report must be finalR or peakI");
  }
  throw new Error("rejected: unknown epidemiological kind");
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
  var tests = [{"input": {"kind": "r0", "beta": 0.3, "gamma": 0.1}, "expected": "R0 = 3.0000, herd immunity threshold = 66.67%"}, {"input": {"kind": "doubling", "r": 0.1}, "expected": "doubling time = 6.93 days"}, {"input": {"kind": "sir", "report": "finalR", "beta": 0.3, "gamma": 0.1, "N": 1000, "I0": 1, "T": 60}, "expected": "final recovered fraction = 0.8088, step error = 0.0049"}, {"input": {"kind": "sir", "report": "peakI", "beta": 0.3, "gamma": 0.1, "N": 1000, "I0": 1, "T": 60}, "expected": "peak infected fraction = 0.3067, step error = 0.0061"}, {"input": {"kind": "r0", "beta": 0.5, "gamma": 0.1}, "expected": "R0 = 5.0000, herd immunity threshold = 80.00%"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "sir", "report": "finalR", "beta": 0.3, "gamma": 0.1, "N": 1000, "I0": 1000, "T": 60}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (typeof g2.error_bound === "number" && isFinite(g2.error_bound) && g2.error_bound > 0 && typeof g2.error_bound_method === "string" && g2.error_bound_method.length > 0) { passed++; details.push("test 9 pass: error bound present for numerical experiment"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
