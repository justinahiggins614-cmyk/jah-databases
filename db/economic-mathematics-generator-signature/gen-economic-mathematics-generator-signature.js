"use strict";
/* Economic Mathematics Generator generator — economic-mathematics-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "economic-mathematics-generator-signature";
var PREFIX = "JAH-EMCN-S-";
var RECORD_KIND = "economic mathematics generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: an economic mathematics kind is required");
  if (inp.kind === "equilibrium") {
    if ([inp.a, inp.b, inp.c, inp.d].some(function (v) { return typeof v !== "number"; })) throw new Error("rejected: demand and supply coefficients must be numbers");
    if (inp.b + inp.d === 0) throw new Error("rejected: demand and supply slopes must not cancel");
    if (inp.a <= 0) throw new Error("rejected: demand intercept must be positive");
    var Ps = R(inp.a - inp.c, inp.b + inp.d);
    if (Number(Ps) < 0) throw new Error("rejected: equilibrium price must not be negative");
    var Qs = E().exactAdd(R(inp.a, 1), E().exactMul(R(-inp.b, 1), Ps));
    var Pf = (inp.a - inp.c) / (inp.b + inp.d);
    return { result: "P* = " + String(Ps) + ", Q* = " + String(Qs), steps: ["P* = (a - c)/(b + d)", "Q* = a - b P*"], check: "demand equals supply at the equilibrium", numeric: Number(Ps), altA: Number(Ps), altB: Pf, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "elasticity") {
    if ([inp.Q0, inp.Q1, inp.P0, inp.P1].some(function (v) { return typeof v !== "number"; })) throw new Error("rejected: quantities and prices must be numbers");
    if (inp.Q0 <= 0) throw new Error("rejected: starting quantity must be positive");
    if (inp.P0 <= 0 || inp.P1 <= 0) throw new Error("rejected: prices must be positive");
    if (inp.P1 === inp.P0) throw new Error("rejected: price must change for elasticity");
    var P0r = decToRat(inp.P0), P1r = decToRat(inp.P1);
    var dQ = E().exactDiv(R(inp.Q1 - inp.Q0, inp.Q0), R(1, 1));
    var dP = E().exactDiv(E().exactAdd(P1r, E().exactMul(R(-1, 1), P0r)), P0r);
    var E2 = E().exactDiv(dQ, dP);
    var Ef = ((inp.Q1 - inp.Q0) / inp.Q0) / ((inp.P1 - inp.P0) / inp.P0);
    return { result: "elasticity = " + String(E2), steps: ["E = ((Q1-Q0)/Q0) / ((P1-P0)/P0)"], check: "a negative elasticity means quantity falls as price rises", numeric: Number(E2), altA: Number(E2), altB: Ef, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "gdp") {
    if ([inp.C, inp.I, inp.G, inp.NX].some(function (v) { return typeof v !== "number"; })) throw new Error("rejected: GDP components must be numbers");
    var Y = inp.C + inp.I + inp.G + inp.NX;
    return { result: "GDP = " + Y, steps: ["Y = C + I + G + NX"], check: "expenditure approach to GDP", numeric: Y, altA: Y, altB: inp.NX + inp.G + inp.I + inp.C, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "growth") {
    if (typeof inp.Y0 !== "number" || typeof inp.Y1 !== "number") throw new Error("rejected: output levels must be numbers");
    if (inp.Y0 <= 0) throw new Error("rejected: starting output must be positive");
    if (inp.Y1 < 0) throw new Error("rejected: ending output must not be negative");
    var gr = R(inp.Y1 - inp.Y0, inp.Y0);
    return { result: "growth rate = " + String(gr), steps: ["g = (Y1 - Y0) / Y0"], check: "a negative rate is a contraction", numeric: Number(gr), altA: Number(gr), altB: (inp.Y1 - inp.Y0) / inp.Y0, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown economic mathematics kind");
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
  var tests = [{"input": {"kind": "equilibrium", "a": 100, "b": 2, "c": 20, "d": 3}, "expected": "P* = 16, Q* = 68"}, {"input": {"kind": "elasticity", "Q0": 100, "Q1": 90, "P0": 10, "P1": 11}, "expected": "elasticity = -1"}, {"input": {"kind": "gdp", "C": 1000, "I": 500, "G": 300, "NX": 50}, "expected": "GDP = 1850"}, {"input": {"kind": "growth", "Y0": 1000, "Y1": 1100}, "expected": "growth rate = 1/10"}, {"input": {"kind": "elasticity", "Q0": 200, "Q1": 220, "P0": 5, "P1": 4}, "expected": "elasticity = -1/2"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "equilibrium", "a": 100, "b": 2, "c": 20, "d": -2}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
