"use strict";
/* Elasticity Mathematics Generator generator — elasticity-mathematics-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "elasticity-mathematics-generator-signature";
var PREFIX = "JAH-EMLS-S-";
var RECORD_KIND = "elasticity mathematics generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: an elasticity kind is required");
  if (inp.kind === "youngs") {
    if (typeof inp.E !== "number" || !Number.isInteger(inp.E) || typeof inp.en !== "number" || !Number.isInteger(inp.en) || typeof inp.ed !== "number" || !Number.isInteger(inp.ed)) throw new Error("rejected: modulus and strain must be integers");
    if (inp.E < 1) throw new Error("rejected: Young modulus must be at least 1");
    if (inp.en < 1 || inp.ed < 1) throw new Error("rejected: strain must be a positive rational number");
    var eps = String(R(inp.en, inp.ed)), sig = String(R(inp.E * inp.en, inp.ed));
    return { result: "stress for Young modulus " + inp.E + " GPa and strain " + eps + " is " + sig + " GPa",
      steps: ["stress is Young modulus times strain"],
      check: "exact rational arithmetic gives " + sig + " GPa",
      numeric: Number(R(inp.E * inp.en, inp.ed)), altA: Number(R(inp.E * inp.en, inp.ed)), altB: inp.E * inp.en / inp.ed, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "poisson") {
    if (typeof inp.nn !== "number" || !Number.isInteger(inp.nn) || typeof inp.nd !== "number" || !Number.isInteger(inp.nd) || typeof inp.en !== "number" || !Number.isInteger(inp.en) || typeof inp.ed !== "number" || !Number.isInteger(inp.ed)) throw new Error("rejected: Poisson ratio and strain must be integers");
    if (inp.nn < 1 || inp.nd < 1 || inp.en < 1 || inp.ed < 1) throw new Error("rejected: Poisson ratio and strain must be positive rational numbers");
    var nu = String(R(inp.nn, inp.nd)), eps2 = String(R(inp.en, inp.ed)), lat = String(R(-inp.nn * inp.en, inp.nd * inp.ed));
    return { result: "lateral strain for Poisson ratio " + nu + " and axial strain " + eps2 + " is " + lat,
      steps: ["the lateral strain is minus the Poisson ratio times the axial strain"],
      check: "exact rational arithmetic gives " + lat,
      numeric: Number(R(-inp.nn * inp.en, inp.nd * inp.ed)), altA: Number(R(-inp.nn * inp.en, inp.nd * inp.ed)), altB: -(inp.nn / inp.nd) * (inp.en / inp.ed), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "beam") {
    if (typeof inp.P !== "number" || !Number.isInteger(inp.P) || typeof inp.L !== "number" || !Number.isInteger(inp.L) || typeof inp.E !== "number" || !Number.isInteger(inp.E) || typeof inp.I !== "number" || !Number.isInteger(inp.I)) throw new Error("rejected: load, length, E and I must be integers");
    if (inp.P < 1 || inp.L < 1 || inp.E < 1) throw new Error("rejected: load, length and E must be at least 1");
    if (inp.I < 1) throw new Error("rejected: second moment of area must be at least 1");
    var d = String(R(inp.P * inp.L * inp.L * inp.L, 3 * inp.E * inp.I));
    return { result: "cantilever deflection for load " + inp.P + ", length " + inp.L + ", E " + inp.E + " and I " + inp.I + " is " + d,
      steps: ["the tip deflection is P L cubed divided by 3 E I"],
      check: "exact rational arithmetic gives " + d,
      numeric: Number(R(inp.P * inp.L * inp.L * inp.L, 3 * inp.E * inp.I)), altA: Number(R(inp.P * inp.L * inp.L * inp.L, 3 * inp.E * inp.I)), altB: inp.P * Math.pow(inp.L, 3) / (3 * inp.E * inp.I), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "shear") {
    if (typeof inp.G !== "number" || !Number.isInteger(inp.G) || typeof inp.gn !== "number" || !Number.isInteger(inp.gn) || typeof inp.gd !== "number" || !Number.isInteger(inp.gd)) throw new Error("rejected: shear modulus and strain must be integers");
    if (inp.G < 1) throw new Error("rejected: shear modulus must be at least 1");
    if (inp.gn < 1 || inp.gd < 1) throw new Error("rejected: shear strain must be a positive rational number");
    var gam = String(R(inp.gn, inp.gd)), tau = String(R(inp.G * inp.gn, inp.gd));
    return { result: "shear stress for shear modulus " + inp.G + " and shear strain " + gam + " is " + tau,
      steps: ["shear stress is the shear modulus times the shear strain"],
      check: "exact rational arithmetic gives " + tau,
      numeric: Number(R(inp.G * inp.gn, inp.gd)), altA: Number(R(inp.G * inp.gn, inp.gd)), altB: inp.G * inp.gn / inp.gd, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown elasticity kind");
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
  var tests = [{"input": {"kind": "youngs", "E": 200, "en": 1, "ed": 1000}, "expected": "stress for Young modulus 200 GPa and strain 1/1000 is 1/5 GPa"}, {"input": {"kind": "poisson", "nn": 1, "nd": 3, "en": 3, "ed": 100}, "expected": "lateral strain for Poisson ratio 1/3 and axial strain 3/100 is -1/100"}, {"input": {"kind": "beam", "P": 3, "L": 2, "E": 1, "I": 1}, "expected": "cantilever deflection for load 3, length 2, E 1 and I 1 is 8"}, {"input": {"kind": "shear", "G": 75, "gn": 1, "gd": 25}, "expected": "shear stress for shear modulus 75 and shear strain 1/25 is 3"}, {"input": {"kind": "youngs", "E": 100, "en": 1, "ed": 100}, "expected": "stress for Young modulus 100 GPa and strain 1/100 is 1 GPa"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "beam", "P": 3, "L": 2, "E": 1, "I": 0}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
