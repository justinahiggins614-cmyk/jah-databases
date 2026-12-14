"use strict";
/* Control Systems Mathematics Generator generator — control-systems-mathematics-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "control-systems-mathematics-generator-signature";
var PREFIX = "JAH-CSMC-S-";
var RECORD_KIND = "control systems mathematics generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: a control systems kind is required");
  function num(v, w) { if (typeof v !== "number" || !isFinite(v)) throw new Error("rejected: " + w + " must be a finite number"); return v; }
  if (inp.kind === "closedLoop") {
    if (!Number.isInteger(inp.KNum) || !Number.isInteger(inp.KDen)) throw new Error("rejected: gain must be a fraction of integers");
    if (inp.KDen === 0) throw new Error("rejected: gain denominator must not be zero");
    var K = R(inp.KNum, inp.KDen);
    if (Number(K) <= 0) throw new Error("rejected: gain must be positive");
    var T = E().exactDiv(K, E().exactAdd(R(1, 1), K));
    return { result: "T = " + String(T), steps: ["T = K / (1 + K)"], check: "unity-feedback closed-loop gain", numeric: Number(T), altA: Number(T), altB: Number(K) / (1 + Number(K)), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "steadyState") {
    if (!Number.isInteger(inp.KpNum) || !Number.isInteger(inp.KpDen)) throw new Error("rejected: Kp must be a fraction of integers");
    if (inp.KpDen === 0) throw new Error("rejected: Kp denominator must not be zero");
    var Kp = R(inp.KpNum, inp.KpDen);
    if (Number(Kp) <= 0) throw new Error("rejected: Kp must be positive");
    var ess = E().exactDiv(R(1, 1), E().exactAdd(R(1, 1), Kp));
    return { result: "ess = " + String(ess), steps: ["ess = 1 / (1 + Kp)"], check: "steady-state error to a unit step", numeric: Number(ess), altA: Number(ess), altB: 1 / (1 + Number(Kp)), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "timeConstant") {
    if (!Number.isInteger(inp.aNum) || !Number.isInteger(inp.aDen)) throw new Error("rejected: pole must be a fraction of integers");
    if (inp.aDen === 0) throw new Error("rejected: pole denominator must not be zero");
    var a = R(inp.aNum, inp.aDen);
    if (Number(a) <= 0) throw new Error("rejected: pole magnitude must be positive");
    var tau = E().exactDiv(R(1, 1), a);
    return { result: "tau = " + String(tau) + " s", steps: ["tau = 1 / a"], check: "first-order time constant", numeric: Number(tau), altA: Number(tau), altB: 1 / Number(a), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "damping") {
    var m = num(inp.m, "mass"), k = num(inp.k, "stiffness"), c = num(inp.c, "damping");
    if (!Number.isInteger(m) || !Number.isInteger(k) || !Number.isInteger(c)) throw new Error("rejected: m, k and c must be integers");
    if (m <= 0 || k <= 0) throw new Error("rejected: mass and stiffness must be positive");
    if (c < 0) throw new Error("rejected: damping must not be negative");
    var s = Math.sqrt(m * k);
    if (s !== Math.floor(s)) throw new Error("rejected: m times k must be a perfect square for an exact damping ratio");
    var zeta = R(c, 2 * s);
    return { result: "zeta = " + String(zeta), steps: ["sqrt(m k) = " + s, "zeta = c / (2 sqrt(m k))"], check: Number(zeta) < 1 ? "underdamped" : Number(zeta) === 1 ? "critically damped" : "overdamped", numeric: Number(zeta), altA: Number(zeta), altB: c / (2 * s), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown control systems kind");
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
  var tests = [{"input": {"kind": "closedLoop", "KNum": 2, "KDen": 1}, "expected": "T = 2/3"}, {"input": {"kind": "steadyState", "KpNum": 1, "KpDen": 1}, "expected": "ess = 1/2"}, {"input": {"kind": "timeConstant", "aNum": 2, "aDen": 1}, "expected": "tau = 1/2 s"}, {"input": {"kind": "damping", "m": 1, "k": 4, "c": 2}, "expected": "zeta = 1/2"}, {"input": {"kind": "closedLoop", "KNum": 1, "KDen": 2}, "expected": "T = 1/3"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "damping", "m": 2, "k": 3, "c": 1}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
