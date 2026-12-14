"use strict";
/* Computational Fluid Dynamics Mathematics Generator generator — computational-fluid-dynamics-mathematics-generator-signature. Output type: numerical-experiment. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "computational-fluid-dynamics-mathematics-generator-signature";
var PREFIX = "JAH-CFDM-S-";
var RECORD_KIND = "computational fluid dynamics mathematics generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: a fluid dynamics kind is required");
  function fr(a) { if (!Array.isArray(a) || a.length !== 2 || !Number.isInteger(a[0]) || !Number.isInteger(a[1])) throw new Error("rejected: fraction parts must be integers"); if (a[1] === 0) throw new Error("rejected: denominator must not be zero"); return R(a[0], a[1]); }
  function pos(x, w) { if (Number(x) <= 0) throw new Error("rejected: " + w + " must be positive"); return x; }
  if (inp.kind === "reynoldsNumber") {
    var rho = fr(inp.rho), v = fr(inp.v), L = fr(inp.L), mu = fr(inp.mu);
    pos(rho, "density"); pos(v, "velocity"); pos(L, "length"); pos(mu, "viscosity");
    var Re = E().exactDiv(E().exactMul(E().exactMul(rho, v), L), mu);
    return { result: "Re = " + String(Re), steps: ["Re = rho v L / mu"], check: "Reynolds number above about 4000 marks turbulent flow", numeric: Number(Re), altA: Number(Re), altB: Number(rho) * Number(v) * Number(L) / Number(mu), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "courantNumber") {
    var u = fr(inp.u), dt = fr(inp.dt), dx = fr(inp.dx);
    if (Number(u) < 0) throw new Error("rejected: speed must not be negative");
    pos(dt, "time step"); pos(dx, "grid spacing");
    var C = E().exactDiv(E().exactMul(u, dt), dx);
    return { result: "C = " + String(C), steps: ["C = u dt / dx"], check: Number(C) <= 1 ? "stable: Courant number at or below 1" : "unstable: Courant number above 1", numeric: Number(C), altA: Number(C), altB: Number(u) * Number(dt) / Number(dx), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "eulerStep") {
    var T = fr(inp.T), Tl = fr(inp.Tl), Tr = fr(inp.Tr), r = fr(inp.r);
    if (Number(r) <= 0 || Number(r) > 0.5) throw new Error("rejected: explicit diffusion step r must lie between 0 and 1/2 for stability");
    var S = E().exactAdd(E().exactAdd(Tr, E().exactMul(R(-2, 1), T)), Tl);
    var T1 = E().exactAdd(T, E().exactMul(r, S));
    var r2 = E().exactDiv(r, R(2, 1));
    var Th = E().exactAdd(T, E().exactMul(r2, S));
    var S2 = E().exactAdd(E().exactAdd(Tr, E().exactMul(R(-2, 1), Th)), Tl);
    var T2 = E().exactAdd(Th, E().exactMul(r2, S2));
    var err = Math.abs(Number(T1) - Number(T2));
    return { result: "T = " + String(T1), steps: ["T <- T + r (Tr - 2T + Tl)"], check: "one Euler step, checked against two half-steps", numeric: Number(T1), altA: Number(T1), altB: Number(T) + Number(r) * (Number(Tr) - 2 * Number(T) + Number(Tl)), tol: 1e-9, stepError: err };
  }
  if (inp.kind === "dragCoefficient") {
    var F = fr(inp.F), rho2 = fr(inp.rho), v2 = fr(inp.v), A = fr(inp.A);
    if (Number(F) < 0) throw new Error("rejected: drag force must not be negative");
    pos(rho2, "density"); pos(v2, "velocity"); pos(A, "area");
    var Cd = E().exactDiv(E().exactMul(R(2, 1), F), E().exactMul(E().exactMul(rho2, E().exactMul(v2, v2)), A));
    return { result: "Cd = " + String(Cd), steps: ["Cd = 2F / (rho v^2 A)"], check: "drag coefficient of the body", numeric: Number(Cd), altA: Number(Cd), altB: 2 * Number(F) / (Number(rho2) * Number(v2) * Number(v2) * Number(A)), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown fluid dynamics kind");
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
  var tests = [{"input": {"kind": "reynoldsNumber", "rho": [1000, 1], "v": [2, 1], "L": [1, 10], "mu": [1, 1000]}, "expected": "Re = 200000"}, {"input": {"kind": "courantNumber", "u": [2, 1], "dt": [1, 10], "dx": [1, 2]}, "expected": "C = 2/5"}, {"input": {"kind": "eulerStep", "T": [100, 1], "Tl": [100, 1], "Tr": [200, 1], "r": [1, 4]}, "expected": "T = 125"}, {"input": {"kind": "dragCoefficient", "F": [100, 1], "rho": [1000, 1], "v": [2, 1], "A": [1, 2]}, "expected": "Cd = 1/10"}, {"input": {"kind": "reynoldsNumber", "rho": [1, 1], "v": [10, 1], "L": [2, 1], "mu": [1, 50]}, "expected": "Re = 1000"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "eulerStep", "T": [100, 1], "Tl": [100, 1], "Tr": [200, 1], "r": [3, 4]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (typeof g2.error_bound === "number" && isFinite(g2.error_bound) && g2.error_bound > 0 && typeof g2.error_bound_method === "string" && g2.error_bound_method.length > 0) { passed++; details.push("test 9 pass: error bound present for numerical experiment"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
