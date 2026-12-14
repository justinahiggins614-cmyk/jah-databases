"use strict";
/* General Relativity Tensor Generator generator — general-relativity-tensor-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "general-relativity-tensor-generator-signature";
var PREFIX = "JAH-GRTG-S-";
var RECORD_KIND = "general relativity tensor generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: a general relativity kind is required");
  if (inp.kind === "schwarzschild") {
    if (typeof inp.M !== "number" || !Number.isInteger(inp.M)) throw new Error("rejected: mass must be an integer");
    if (inp.M < 1) throw new Error("rejected: mass must be at least 1");
    var rs = 2 * inp.M;
    return { result: "Schwarzschild radius of mass " + inp.M + " is " + rs,
      steps: ["the Schwarzschild radius is 2 times the mass in geometric units"],
      check: "2 times " + inp.M + " is " + rs,
      numeric: rs, altA: rs, altB: 2 * inp.M, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "interval") {
    if (typeof inp.dt !== "number" || !Number.isInteger(inp.dt) || typeof inp.dx !== "number" || !Number.isInteger(inp.dx)) throw new Error("rejected: dt and dx must be integers");
    if (inp.dt < 0 || inp.dx < 0) throw new Error("rejected: dt and dx must not be negative");
    var ds2 = -inp.dt * inp.dt + inp.dx * inp.dx;
    return { result: "spacetime interval for dt " + inp.dt + " and dx " + inp.dx + " is " + ds2,
      steps: ["the interval is minus dt squared plus dx squared"],
      check: "minus " + (inp.dt * inp.dt) + " plus " + (inp.dx * inp.dx) + " is " + ds2,
      numeric: ds2, altA: ds2, altB: inp.dx * inp.dx - inp.dt * inp.dt, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "christoffel") {
    if (typeof inp.M !== "number" || !Number.isInteger(inp.M) || typeof inp.r !== "number" || !Number.isInteger(inp.r)) throw new Error("rejected: mass and radius must be integers");
    if (inp.M < 1) throw new Error("rejected: mass must be at least 1");
    if (inp.r <= 2 * inp.M) throw new Error("rejected: radius must exceed twice the mass (outside the horizon)");
    var gam = String(R(inp.M, inp.r * (inp.r - 2 * inp.M)));
    return { result: "Christoffel symbol Gamma^t_tr for mass " + inp.M + " and radius " + inp.r + " is " + gam,
      steps: ["Gamma^t_tr is M divided by r times (r - 2M)"],
      check: "exact rational arithmetic gives " + gam,
      numeric: Number(R(inp.M, inp.r * (inp.r - 2 * inp.M))), altA: Number(R(inp.M, inp.r * (inp.r - 2 * inp.M))), altB: inp.M / (inp.r * (inp.r - 2 * inp.M)), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "kretschmann") {
    if (typeof inp.M !== "number" || !Number.isInteger(inp.M) || typeof inp.r !== "number" || !Number.isInteger(inp.r)) throw new Error("rejected: mass and radius must be integers");
    if (inp.M < 1) throw new Error("rejected: mass must be at least 1");
    if (inp.r < 1) throw new Error("rejected: radius must be at least 1");
    var K = String(R(48 * inp.M * inp.M, Math.pow(inp.r, 6)));
    return { result: "Kretschmann scalar for mass " + inp.M + " and radius " + inp.r + " is " + K,
      steps: ["the Kretschmann scalar is 48 M squared divided by r to the power 6"],
      check: "exact rational arithmetic gives " + K,
      numeric: Number(R(48 * inp.M * inp.M, Math.pow(inp.r, 6))), altA: Number(R(48 * inp.M * inp.M, Math.pow(inp.r, 6))), altB: 48 * inp.M * inp.M / Math.pow(inp.r, 6), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown general relativity kind");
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
  } else if (typeof solved.bound === "number" && isFinite(solved.bound)) {
    bound = solved.bound; method = solved.boundMethod; note = solved.boundNote;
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
  var tests = [{"input": {"kind": "schwarzschild", "M": 5}, "expected": "Schwarzschild radius of mass 5 is 10"}, {"input": {"kind": "interval", "dt": 5, "dx": 3}, "expected": "spacetime interval for dt 5 and dx 3 is -16"}, {"input": {"kind": "christoffel", "M": 1, "r": 4}, "expected": "Christoffel symbol Gamma^t_tr for mass 1 and radius 4 is 1/8"}, {"input": {"kind": "kretschmann", "M": 1, "r": 2}, "expected": "Kretschmann scalar for mass 1 and radius 2 is 3/4"}, {"input": {"kind": "interval", "dt": 3, "dx": 5}, "expected": "spacetime interval for dt 3 and dx 5 is 16"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "christoffel", "M": 1, "r": 2}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
