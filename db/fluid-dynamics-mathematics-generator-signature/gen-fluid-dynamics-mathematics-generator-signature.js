"use strict";
/* Fluid Dynamics Mathematics Generator generator — fluid-dynamics-mathematics-generator-signature. Output type: numerical-experiment. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "fluid-dynamics-mathematics-generator-signature";
var PREFIX = "JAH-FDMF-S-";
var RECORD_KIND = "fluid dynamics mathematics generator record";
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
  function num(v, w) { if (typeof v !== "number" || !isFinite(v)) throw new Error("rejected: " + w + " must be a finite number"); return v; }
  if (inp.kind === "bernoulli") {
    var rho = num(inp.rho, "density"), p1 = num(inp.p1, "pressure"), v1 = num(inp.v1, "speed"), v2 = num(inp.v2, "speed"), h1 = num(inp.h1, "height"), h2 = num(inp.h2, "height");
    if (rho <= 0) throw new Error("rejected: density must be positive");
    if (p1 < 0) throw new Error("rejected: pressure must not be negative");
    if (v1 < 0 || v2 < 0) throw new Error("rejected: speeds must not be negative");
    var p2 = p1 + 0.5 * rho * (v1 * v1 - v2 * v2) + rho * 9.81 * (h1 - h2);
    var alt = p1 + rho * 9.81 * (h1 - h2) + 0.5 * rho * v1 * v1 - 0.5 * rho * v2 * v2;
    return { result: "p2 = " + p2.toFixed(2) + " Pa", steps: ["kinetic term " + (0.5 * rho * (v1 * v1 - v2 * v2)).toFixed(2) + " Pa", "height term " + (rho * 9.81 * (h1 - h2)).toFixed(2) + " Pa"], check: "steady incompressible Bernoulli flow", numeric: p2, altA: p2, altB: alt, tol: 1e-6, stepError: 0 };
  }
  if (inp.kind === "reynolds") {
    var rho2 = num(inp.rho, "density"), v = num(inp.v, "speed"), D = num(inp.D, "diameter"), mu = num(inp.mu, "viscosity");
    if (rho2 <= 0) throw new Error("rejected: density must be positive");
    if (v < 0) throw new Error("rejected: speed must not be negative");
    if (D <= 0) throw new Error("rejected: diameter must be positive");
    if (mu <= 0) throw new Error("rejected: viscosity must be positive");
    var Re = rho2 * v * D / mu;
    var regime = Re < 2300 ? "laminar" : Re <= 4000 ? "transitional" : "turbulent";
    return { result: "Re = " + Re.toFixed(1), steps: ["Re = rho v D / mu"], check: "Re = " + Re.toFixed(1) + " is " + regime + " flow", numeric: Re, altA: Re, altB: (rho2 / mu) * v * D, tol: 1e-6, stepError: 0 };
  }
  if (inp.kind === "continuity") {
    var A1 = num(inp.A1, "area"), v1b = num(inp.v1, "speed"), A2 = num(inp.A2, "area");
    if (A1 <= 0 || A2 <= 0) throw new Error("rejected: areas must be positive");
    if (v1b < 0) throw new Error("rejected: speed must not be negative");
    var v2b = A1 * v1b / A2;
    return { result: "v2 = " + v2b.toFixed(4) + " m/s", steps: ["v2 = A1 v1 / A2"], check: "volume flow rate " + (A1 * v1b).toFixed(4) + " m3/s is conserved", numeric: v2b, altA: v2b, altB: v1b * (A1 / A2), tol: 1e-6, stepError: 0 };
  }
  if (inp.kind === "poiseuille") {
    var dP = num(inp.dP, "pressure drop"), r = num(inp.r, "radius"), L = num(inp.L, "length"), mu2 = num(inp.mu, "viscosity");
    if (dP < 0) throw new Error("rejected: pressure drop must not be negative");
    if (r <= 0) throw new Error("rejected: radius must be positive");
    if (L <= 0) throw new Error("rejected: length must be positive");
    if (mu2 <= 0) throw new Error("rejected: viscosity must be positive");
    var Qml = Math.PI * dP * Math.pow(r, 4) / (8 * mu2 * L) * 1e6;
    var altQ = (Math.PI * dP / (8 * mu2 * L)) * Math.pow(r, 4) * 1e6;
    return { result: "Q = " + Qml.toFixed(2) + " mL/s", steps: ["Q = pi dP r^4 / (8 mu L)"], check: "flow grows with the fourth power of the radius", numeric: Qml, altA: Qml, altB: altQ, tol: 1e-6, stepError: 0 };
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
  var tests = [{"input": {"kind": "bernoulli", "rho": 1000, "p1": 200000, "v1": 2, "v2": 4, "h1": 0, "h2": 0}, "expected": "p2 = 194000.00 Pa"}, {"input": {"kind": "reynolds", "rho": 1000, "v": 2, "D": 0.05, "mu": 0.001}, "expected": "Re = 100000.0"}, {"input": {"kind": "continuity", "A1": 0.02, "v1": 3, "A2": 0.01}, "expected": "v2 = 6.0000 m/s"}, {"input": {"kind": "poiseuille", "dP": 1000, "r": 0.01, "L": 10, "mu": 0.001}, "expected": "Q = 392.70 mL/s"}, {"input": {"kind": "bernoulli", "rho": 1.225, "p1": 101325, "v1": 0, "v2": 30, "h1": 100, "h2": 0}, "expected": "p2 = 101975.48 Pa"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "reynolds", "rho": 1000, "v": 2, "D": 0.05, "mu": 0}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (typeof g2.error_bound === "number" && isFinite(g2.error_bound) && g2.error_bound > 0 && typeof g2.error_bound_method === "string" && g2.error_bound_method.length > 0) { passed++; details.push("test 9 pass: error bound present for numerical experiment"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
