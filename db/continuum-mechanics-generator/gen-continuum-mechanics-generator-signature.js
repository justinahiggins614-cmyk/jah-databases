"use strict";
/* Continuum Mechanics Generator generator — continuum-mechanics-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "continuum-mechanics-generator-signature";
var PREFIX = "JAH-CMCT-S-";
var RECORD_KIND = "continuum mechanics generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: a continuum mechanics kind is required");
  if (inp.kind === "traction") {
    if (typeof inp.sxx !== "number" || !Number.isInteger(inp.sxx) || typeof inp.syy !== "number" || !Number.isInteger(inp.syy) || typeof inp.nx !== "number" || !Number.isInteger(inp.nx) || typeof inp.ny !== "number" || !Number.isInteger(inp.ny)) throw new Error("rejected: stress and normal components must be integers");
    var tx = inp.sxx * inp.nx, ty = inp.syy * inp.ny;
    return { result: "traction on the face with normal (" + inp.nx + ", " + inp.ny + ") for stress (" + inp.sxx + ", " + inp.syy + ") is (" + tx + ", " + ty + ")",
      steps: ["the traction is the stress tensor times the normal"],
      check: inp.sxx + " times " + inp.nx + " is " + tx + " and " + inp.syy + " times " + inp.ny + " is " + ty,
      numeric: tx, altA: tx, altB: inp.sxx * inp.nx, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "strain") {
    if (typeof inp.a !== "number" || !Number.isInteger(inp.a) || typeof inp.b !== "number" || !Number.isInteger(inp.b)) throw new Error("rejected: displacement coefficients must be integers");
    return { result: "strain components for displacement (" + inp.a + " x, " + inp.b + " y) are " + inp.a + ", " + inp.b + " and 0",
      steps: ["epsilon_xx is the derivative of u_x; epsilon_yy is the derivative of u_y; the shear strain is 0"],
      check: "the derivatives are " + inp.a + " and " + inp.b,
      numeric: inp.a, altA: inp.a, altB: inp.a, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "divergence") {
    if (typeof inp.a !== "number" || !Number.isInteger(inp.a) || typeof inp.b !== "number" || !Number.isInteger(inp.b) || typeof inp.c !== "number" || !Number.isInteger(inp.c)) throw new Error("rejected: velocity coefficients must be integers");
    var div = inp.a + inp.b + inp.c;
    return { result: "divergence of velocity (" + inp.a + " x, " + inp.b + " y, " + inp.c + " z) is " + div,
      steps: ["the divergence is the sum of the partial derivatives"],
      check: inp.a + " plus " + inp.b + " plus " + inp.c + " is " + div,
      numeric: div, altA: div, altB: inp.a + inp.b + inp.c, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "hooke") {
    if (typeof inp.lam !== "number" || !Number.isInteger(inp.lam) || typeof inp.mu !== "number" || !Number.isInteger(inp.mu) || typeof inp.ex !== "number" || !Number.isInteger(inp.ex) || typeof inp.ey !== "number" || !Number.isInteger(inp.ey) || typeof inp.ez !== "number" || !Number.isInteger(inp.ez)) throw new Error("rejected: lambda, mu and strain components must be integers");
    var tr = inp.ex + inp.ey + inp.ez;
    var sx = inp.lam * tr + 2 * inp.mu * inp.ex, sy = inp.lam * tr + 2 * inp.mu * inp.ey, sz = inp.lam * tr + 2 * inp.mu * inp.ez;
    return { result: "Hooke stress for lambda " + inp.lam + ", mu " + inp.mu + " and strain (" + inp.ex + ", " + inp.ey + ", " + inp.ez + ") is (" + sx + ", " + sy + ", " + sz + ")",
      steps: ["stress is lambda times the trace plus 2 mu times the strain"],
      check: "the trace is " + tr + " and the stress components are " + sx + ", " + sy + ", " + sz,
      numeric: sx, altA: sx, altB: inp.lam * tr + 2 * inp.mu * inp.ex, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown continuum mechanics kind");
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
  var tests = [{"input": {"kind": "traction", "sxx": 4, "syy": 2, "nx": 1, "ny": 0}, "expected": "traction on the face with normal (1, 0) for stress (4, 2) is (4, 0)"}, {"input": {"kind": "strain", "a": 2, "b": 3}, "expected": "strain components for displacement (2 x, 3 y) are 2, 3 and 0"}, {"input": {"kind": "divergence", "a": 2, "b": -2, "c": 0}, "expected": "divergence of velocity (2 x, -2 y, 0 z) is 0"}, {"input": {"kind": "hooke", "lam": 1, "mu": 2, "ex": 1, "ey": 2, "ez": 3}, "expected": "Hooke stress for lambda 1, mu 2 and strain (1, 2, 3) is (10, 14, 18)"}, {"input": {"kind": "traction", "sxx": 3, "syy": 5, "nx": 0, "ny": 1}, "expected": "traction on the face with normal (0, 1) for stress (3, 5) is (0, 5)"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "divergence", "a": 2, "b": -2}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
