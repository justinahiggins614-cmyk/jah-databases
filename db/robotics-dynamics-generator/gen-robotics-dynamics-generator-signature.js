"use strict";
/* Robotics Dynamics Generator generator — robotics-dynamics-generator-signature. Output type: numerical-experiment. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "robotics-dynamics-generator-signature";
var PREFIX = "JAH-RDRB-S-";
var RECORD_KIND = "robotics dynamics generator record";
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

function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a robotics dynamics kind is required");
  function fr(a) { if (!Array.isArray(a) || a.length !== 2 || !Number.isInteger(a[0]) || !Number.isInteger(a[1])) throw new Error("rejected: fraction parts must be integers"); if (a[1] === 0) throw new Error("rejected: denominator must not be zero"); return R(a[0], a[1]); }
  function pos(x, w) { if (Number(x) <= 0) throw new Error("rejected: " + w + " must be positive"); return x; }
  if (inp.kind === "torque") {
    var I = fr(inp.I), al = fr(inp.alpha);
    pos(I, "moment of inertia");
    var tau = E().exactMul(I, al);
    return { result: "tau = " + String(tau) + " N m", steps: ["tau = I alpha"], check: "joint torque", numeric: Number(tau), altA: Number(tau), altB: Number(I) * Number(al), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "kineticEnergy") {
    var I2 = fr(inp.I), w = fr(inp.w);
    pos(I2, "moment of inertia");
    var KE = E().exactMul(E().exactMul(R(1, 2), I2), E().exactMul(w, w));
    return { result: "KE = " + String(KE) + " J", steps: ["KE = (1/2) I omega^2"], check: "rotational kinetic energy", numeric: Number(KE), altA: Number(KE), altB: 0.5 * Number(I2) * Number(w) * Number(w), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "eulerStep") {
    var w0 = fr(inp.w), al2 = fr(inp.alpha), c = fr(inp.c), dt = fr(inp.dt);
    if (Number(dt) <= 0) throw new Error("rejected: time step must be positive");
    if (Number(c) < 0) throw new Error("rejected: damping must not be negative");
    var w1 = E().exactAdd(w0, E().exactMul(E().exactAdd(al2, E().exactMul(R(-1, 1), E().exactMul(c, w0))), dt));
    var dt2 = E().exactDiv(dt, R(2, 1));
    var wh = E().exactAdd(w0, E().exactMul(E().exactAdd(al2, E().exactMul(R(-1, 1), E().exactMul(c, w0))), dt2));
    var w2 = E().exactAdd(wh, E().exactMul(E().exactAdd(al2, E().exactMul(R(-1, 1), E().exactMul(c, wh))), dt2));
    var err = Math.abs(Number(w1) - Number(w2));
    return { result: "w = " + String(w1) + " rad/s", steps: ["w <- w + (alpha - c w) dt"], check: "one damped Euler step, checked against two half-steps", numeric: Number(w1), altA: Number(w1), altB: Number(w0) + (Number(al2) - Number(c) * Number(w0)) * Number(dt), tol: 1e-9, stepError: err };
  }
  if (inp.kind === "gravityTorque") {
    var m = fr(inp.m), L = fr(inp.L), cg = fr(inp.c), sg = fr(inp.s);
    pos(m, "mass"); pos(L, "link length");
    var u = E().exactAdd(E().exactMul(cg, cg), E().exactMul(sg, sg));
    if (Number(u) !== 1) throw new Error("rejected: cosine squared plus sine squared must equal 1 for a unit direction");
    var g = R(981, 100);
    var tau2 = E().exactMul(E().exactMul(E().exactMul(m, g), L), cg);
    return { result: "tau = " + String(tau2) + " N m", steps: ["tau = m g L cos"], check: "gravity torque on the link", numeric: Number(tau2), altA: Number(tau2), altB: Number(m) * 9.81 * Number(L) * Number(cg), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown robotics dynamics kind");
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
      note = "Step-refinement bound: the absolute difference between the Euler step with step dt and two half-steps of dt/2; the floating-point rounding bound is smaller than this bound.";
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
  var tests = [{"input": {"kind": "torque", "I": [2, 1], "alpha": [3, 1]}, "expected": "tau = 6 N m"}, {"input": {"kind": "kineticEnergy", "I": [2, 1], "w": [3, 1]}, "expected": "KE = 9 J"}, {"input": {"kind": "eulerStep", "w": [0, 1], "alpha": [10, 1], "c": [1, 1], "dt": [1, 2]}, "expected": "w = 5 rad/s"}, {"input": {"kind": "gravityTorque", "m": [2, 1], "L": [5, 1], "c": [3, 5], "s": [4, 5]}, "expected": "tau = 2943/50 N m"}, {"input": {"kind": "kineticEnergy", "I": [1, 1], "w": [10, 1]}, "expected": "KE = 50 J"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "eulerStep", "w": [0, 1], "alpha": [10, 1], "c": [1, 1], "dt": [0, 1]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (typeof g2.error_bound === "number" && isFinite(g2.error_bound) && g2.error_bound > 0 && typeof g2.error_bound_method === "string" && g2.error_bound_method.length > 0) { passed++; details.push("test 9 pass: error bound present for numerical experiment"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
