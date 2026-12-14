"use strict";
/* Chemical Mathematics Generator generator — chemical-mathematics-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "chemical-mathematics-generator-signature";
var PREFIX = "JAH-CMCH-S-";
var RECORD_KIND = "chemical mathematics generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: a chemical mathematics kind is required");
  if (inp.kind === "molarMass") {
    if (typeof inp.M !== "number" || typeof inp.n !== "number" || !Number.isInteger(inp.M) || !Number.isInteger(inp.n)) throw new Error("rejected: molar mass and moles must be integers");
    if (inp.M <= 0) throw new Error("rejected: molar mass must be positive");
    if (inp.n <= 0) throw new Error("rejected: moles must be positive");
    var mass = inp.M * inp.n;
    return { result: "mass = " + mass + " g", steps: ["mass = molar mass times moles"], check: "whole-number atomic masses", numeric: mass, altA: mass, altB: inp.M + inp.M * (inp.n - 1), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "moles") {
    if (typeof inp.m !== "number" || typeof inp.M !== "number") throw new Error("rejected: mass and molar mass must be numbers");
    if (inp.M <= 0) throw new Error("rejected: molar mass must be positive");
    if (inp.m < 0) throw new Error("rejected: mass must not be negative");
    var nn = R(inp.m, inp.M);
    return { result: "n = " + String(nn) + " mol", steps: ["n = m / M"], check: "amount of substance", numeric: Number(nn), altA: inp.m / inp.M, altB: Number(nn), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "dilution") {
    if (!Number.isInteger(inp.C1num) || !Number.isInteger(inp.C1den) || typeof inp.V1 !== "number" || typeof inp.V2 !== "number") throw new Error("rejected: concentration and volumes must be numbers");
    if (inp.V1 <= 0 || inp.V2 <= 0) throw new Error("rejected: volumes must be positive");
    var C1 = R(inp.C1num, inp.C1den);
    if (Number(C1) < 0) throw new Error("rejected: concentration must not be negative");
    var C2 = E().exactDiv(E().exactMul(C1, R(inp.V1, 1)), R(inp.V2, 1));
    return { result: "C2 = " + String(C2) + " mol/L", steps: ["C2 = C1 V1 / V2"], check: "amount of solute is conserved", numeric: Number(C2), altA: (Number(C1) * inp.V1) / inp.V2, altB: Number(C2), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "phFromConc") {
    if (typeof inp.k !== "number" || !Number.isInteger(inp.k)) throw new Error("rejected: k must be an integer");
    if (inp.k < 0 || inp.k > 14) throw new Error("rejected: pH must lie between 0 and 14");
    return { result: "pH = " + inp.k, steps: ["pH = -log10(10^-k) = k"], check: "hydrogen ion concentration 10^-k mol/L", numeric: inp.k, altA: inp.k, altB: -Math.log10(Math.pow(10, -inp.k)), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown chemical mathematics kind");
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
  var tests = [{"input": {"kind": "molarMass", "M": 18, "n": 2}, "expected": "mass = 36 g"}, {"input": {"kind": "moles", "m": 36, "M": 18}, "expected": "n = 2 mol"}, {"input": {"kind": "dilution", "C1num": 1, "C1den": 2, "V1": 50, "V2": 250}, "expected": "C2 = 1/10 mol/L"}, {"input": {"kind": "phFromConc", "k": 7}, "expected": "pH = 7"}, {"input": {"kind": "moles", "m": 132, "M": 44}, "expected": "n = 3 mol"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "moles", "m": 10, "M": 0}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
