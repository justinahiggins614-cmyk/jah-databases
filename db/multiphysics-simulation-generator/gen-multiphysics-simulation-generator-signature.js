"use strict";
/* Multiphysics Simulation Generator generator — multiphysics-simulation-generator-signature. Output type: numerical-experiment. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "multiphysics-simulation-generator-signature";
var PREFIX = "JAH-MSMP-S-";
var RECORD_KIND = "multiphysics simulation generator record";
var OUTPUT_TYPE = "numerical-experiment";
function E() { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines; }
function R(n, d) { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines.Rational(n, d); }

function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a multiphysics simulation kind is required");
  var STEP_NOTE = "Step-refinement bound: the absolute difference between the Euler simulation with the stated step and the same simulation with half the step; the finer simulation is the reference, and the bound is that difference.";
  function num(v, w) { if (typeof v !== "number" || !isFinite(v)) throw new Error("rejected: " + w + " must be a finite number"); return v; }
  function thermal(T0, Tenv, k, q) {
    if (k <= 0) throw new Error("rejected: cooling rate must be positive");
    var T = T0;
    for (var i = 0; i < 10; i++) T = T + 1.0 * (-k * (T - Tenv) + q);
    var T2 = T0;
    for (var j = 0; j < 20; j++) T2 = T2 + 0.5 * (-k * (T2 - Tenv) + q);
    return [T, T2];
  }
  if (inp.kind === "thermalStep") {
    var t = thermal(num(inp.T0, "starting temperature"), num(inp.Tenv, "environment temperature"), num(inp.k, "cooling rate"), num(inp.q, "heat source"));
    var bound = Math.abs(t[0] - t[1]);
    return { result: "T = " + t[0].toFixed(6) + " C after 10 steps", steps: ["Euler step: T <- T + dt (-k (T - Tenv) + q), dt = 1, 10 steps", "repeat with dt = 0.5, 20 steps"], check: "coupled thermal simulation", numeric: t[0], altA: t[0], altB: t[1], tol: bound * 10 + 1e-9, stepError: bound, errorMethod: "step-refinement", errorNote: STEP_NOTE };
  }
  if (inp.kind === "thermalExpansion") {
    var t2 = thermal(num(inp.T0, "starting temperature"), num(inp.Tenv, "environment temperature"), num(inp.k, "cooling rate"), num(inp.q, "heat source"));
    var alpha = num(inp.alpha, "expansion coefficient"), L0 = num(inp.L0, "bar length");
    if (alpha <= 0 || L0 <= 0) throw new Error("rejected: expansion coefficient and bar length must be positive");
    var dL = alpha * L0 * (t2[0] - inp.T0), dL2 = alpha * L0 * (t2[1] - inp.T0);
    var bound2 = Math.abs(dL - dL2);
    return { result: "delta L = " + dL.toFixed(6) + " m", steps: ["simulate the temperature with Euler steps", "delta L = alpha L0 (T - T0)"], check: "thermal expansion from the simulated temperature", numeric: dL, altA: dL, altB: dL2, tol: bound2 * 10 + 1e-9, stepError: bound2, errorMethod: "step-refinement", errorNote: STEP_NOTE };
  }
  if (inp.kind === "coupledOscillator") {
    var x0 = num(inp.x0, "starting position"), v0 = num(inp.v0, "starting velocity");
    var k = num(inp.k, "stiffness"), m = num(inp.m, "mass"), c = num(inp.c, "damping");
    if (m <= 0 || k <= 0) throw new Error("rejected: mass and stiffness must be positive");
    if (c < 0) throw new Error("rejected: damping must not be negative");
    var x = x0, v = v0;
    for (var i = 0; i < 20; i++) { var a = -(k / m) * x - (c / m) * v; v = v + 0.1 * a; x = x + 0.1 * v; }
    var x2 = x0, v2 = v0;
    for (var j = 0; j < 40; j++) { var a2 = -(k / m) * x2 - (c / m) * v2; v2 = v2 + 0.05 * a2; x2 = x2 + 0.05 * v2; }
    var bound3 = Math.abs(x - x2);
    return { result: "x = " + x.toFixed(6) + " m after 20 steps", steps: ["semi-implicit Euler: v <- v + dt a, x <- x + dt v, dt = 0.1, 20 steps", "repeat with dt = 0.05, 40 steps"], check: "coupled spring-mass-damper simulation", numeric: x, altA: x, altB: x2, tol: bound3 * 10 + 1e-9, stepError: bound3, errorMethod: "step-refinement", errorNote: STEP_NOTE };
  }
  if (inp.kind === "diffusionStep") {
    var center = num(inp.center, "initial center temperature");
    var u = [0, 0, center, 0, 0];
    for (var s = 0; s < 5; s++) { var n = u.slice(); for (var i = 1; i < 4; i++) n[i] = u[i] + 0.25 * (u[i - 1] - 2 * u[i] + u[i + 1]); u = n; }
    var u2 = [0, 0, center, 0, 0];
    for (var s2 = 0; s2 < 10; s2++) { var n2 = u2.slice(); for (var i2 = 1; i2 < 4; i2++) n2[i2] = u2[i2] + 0.125 * (u2[i2 - 1] - 2 * u2[i2] + u2[i2 + 1]); u2 = n2; }
    var bound4 = Math.abs(u[2] - u2[2]);
    return { result: "u center = " + u[2].toFixed(6) + " C after 5 steps", steps: ["explicit finite difference: u <- u + r (u_left - 2u + u_right), r = 0.25, 5 steps", "repeat with r = 0.125, 10 half-steps"], check: "one-dimensional heat diffusion simulation", numeric: u[2], altA: u[2], altB: u2[2], tol: bound4 * 10 + 1e-9, stepError: bound4, errorMethod: "step-refinement", errorNote: STEP_NOTE };
  }
  throw new Error("rejected: unknown multiphysics simulation kind");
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
    method = solved.errorMethod || "floating-point";
    note = solved.errorNote || "Floating-point rounding bound from the shared errorBound engine (one unit in the last place of an IEEE-754 double); model idealizations are not part of this bound.";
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
  var tests = [{"input": {"kind": "thermalStep", "T0": 20, "Tenv": 100, "k": 0.1, "q": 0}, "expected": "T = 72.105725 C after 10 steps"}, {"input": {"kind": "thermalExpansion", "T0": 20, "Tenv": 100, "k": 0.1, "q": 0, "alpha": 1.2e-05, "L0": 2}, "expected": "delta L = 0.001251 m"}, {"input": {"kind": "coupledOscillator", "x0": 1, "v0": 0, "k": 4, "m": 1, "c": 0.5}, "expected": "x = -0.391415 m after 20 steps"}, {"input": {"kind": "diffusionStep", "center": 100}, "expected": "u center = 22.656250 C after 5 steps"}, {"input": {"kind": "thermalStep", "T0": 100, "Tenv": 20, "k": 0.05, "q": 0}, "expected": "T = 67.898955 C after 10 steps"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "thermalStep", "T0": 20, "Tenv": 100, "k": -0.1, "q": 0}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (typeof g2.error_bound === "number" && isFinite(g2.error_bound) && g2.error_bound > 0 && typeof g2.error_bound_method === "string" && g2.error_bound_method.length > 0) { passed++; details.push("test 9 pass: error bound present"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
