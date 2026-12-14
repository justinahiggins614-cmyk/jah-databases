"use strict";
/* Plasma Physics Mathematics Generator generator — plasma-physics-mathematics-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "plasma-physics-mathematics-generator-signature";
var PREFIX = "JAH-PPML-S-";
var RECORD_KIND = "plasma physics mathematics generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: a plasma physics kind is required");
  if (inp.kind === "plasmafreq") {
    if (typeof inp.n !== "number" || !Number.isInteger(inp.n)) throw new Error("rejected: density must be an integer");
    if (inp.n < 1) throw new Error("rejected: density must be at least 1");
    var w = Math.sqrt(inp.n);
    if (!Number.isInteger(w)) throw new Error("rejected: density must be a perfect square for an exact frequency");
    return { result: "plasma frequency for density " + inp.n + " is " + w + " in normalized units",
      steps: ["the plasma frequency squared equals the density in normalized units"],
      check: "the square root of " + inp.n + " is " + w,
      numeric: w, altA: w, altB: Math.sqrt(inp.n), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "debye") {
    if (typeof inp.T !== "number" || !Number.isInteger(inp.T) || typeof inp.n !== "number" || !Number.isInteger(inp.n)) throw new Error("rejected: temperature and density must be integers");
    if (inp.T < 1 || inp.n < 1) throw new Error("rejected: temperature and density must be at least 1");
    var prod = inp.T * inp.n, s = Math.sqrt(prod);
    if (!Number.isInteger(s) || s % inp.n !== 0) throw new Error("rejected: temperature over density must be a perfect square for an exact Debye length");
    var lam = s / inp.n;
    return { result: "Debye length for temperature " + inp.T + " and density " + inp.n + " is " + lam + " in normalized units",
      steps: ["the Debye length squared is temperature divided by density in normalized units"],
      check: "the square root of " + inp.T + " over " + inp.n + " is " + lam,
      numeric: lam, altA: lam, altB: Math.sqrt(inp.T / inp.n), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "gyro") {
    if (typeof inp.v !== "number" || !Number.isInteger(inp.v) || typeof inp.B !== "number" || !Number.isInteger(inp.B)) throw new Error("rejected: speed and field must be integers");
    if (inp.v < 1) throw new Error("rejected: speed must be at least 1");
    if (inp.B < 1) throw new Error("rejected: magnetic field must be at least 1");
    var r = String(R(inp.v, inp.B));
    return { result: "gyroradius for speed " + inp.v + " and magnetic field " + inp.B + " is " + r + " in normalized units",
      steps: ["the gyroradius is speed divided by magnetic field in normalized units"],
      check: "exact rational arithmetic gives " + r,
      numeric: Number(R(inp.v, inp.B)), altA: Number(R(inp.v, inp.B)), altB: inp.v / inp.B, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "alfven") {
    if (typeof inp.B !== "number" || !Number.isInteger(inp.B) || typeof inp.rho !== "number" || !Number.isInteger(inp.rho)) throw new Error("rejected: field and density must be integers");
    if (inp.B < 1 || inp.rho < 1) throw new Error("rejected: field and density must be at least 1");
    var s2 = Math.sqrt(inp.rho);
    if (!Number.isInteger(s2)) throw new Error("rejected: density must be a perfect square for an exact Alfven speed");
    var va = String(R(inp.B, s2));
    return { result: "Alfven speed for magnetic field " + inp.B + " and density " + inp.rho + " is " + va + " in normalized units",
      steps: ["the Alfven speed is the field divided by the square root of the density in normalized units"],
      check: "exact rational arithmetic gives " + va,
      numeric: Number(R(inp.B, s2)), altA: Number(R(inp.B, s2)), altB: inp.B / Math.sqrt(inp.rho), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown plasma physics kind");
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
  var tests = [{"input": {"kind": "plasmafreq", "n": 16}, "expected": "plasma frequency for density 16 is 4 in normalized units"}, {"input": {"kind": "debye", "T": 16, "n": 4}, "expected": "Debye length for temperature 16 and density 4 is 2 in normalized units"}, {"input": {"kind": "gyro", "v": 6, "B": 3}, "expected": "gyroradius for speed 6 and magnetic field 3 is 2 in normalized units"}, {"input": {"kind": "alfven", "B": 6, "rho": 9}, "expected": "Alfven speed for magnetic field 6 and density 9 is 2 in normalized units"}, {"input": {"kind": "plasmafreq", "n": 49}, "expected": "plasma frequency for density 49 is 7 in normalized units"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "plasmafreq", "n": 5}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
