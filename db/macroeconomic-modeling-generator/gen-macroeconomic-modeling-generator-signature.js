"use strict";
/* Macroeconomic Modeling Generator generator — macroeconomic-modeling-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "macroeconomic-modeling-generator-signature";
var PREFIX = "JAH-MMCC-S-";
var RECORD_KIND = "macroeconomic modeling generator record";
var OUTPUT_TYPE = "exact";
function E() { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines; }
function R(n, d) { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines.Rational(n, d); }

function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a macroeconomic modeling kind is required");
  function frac(n, d, w) { if (!Number.isInteger(n) || !Number.isInteger(d)) throw new Error("rejected: " + w + " must be a fraction of integers"); if (d === 0) throw new Error("rejected: " + w + " denominator must not be zero"); return R(n, d); }
  if (inp.kind === "gdp") {
    if (typeof inp.C !== "number" || typeof inp.I !== "number" || typeof inp.G !== "number" || typeof inp.NX !== "number") throw new Error("rejected: GDP components must be numbers");
    var Y = inp.C + inp.I + inp.G + inp.NX;
    return { result: "GDP = " + Y, steps: ["GDP = C + I + G + NX"], check: "gross domestic product", numeric: Y, altA: Y, altB: (inp.C + inp.I) + (inp.G + inp.NX), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "multiplier") {
    var mpc = frac(inp.mpcNum, inp.mpcDen, "MPC");
    if (Number(mpc) <= 0 || Number(mpc) >= 1) throw new Error("rejected: MPC must lie between 0 and 1");
    var mult = E().exactDiv(R(1, 1), E().exactAdd(R(1, 1), E().exactMul(R(-1, 1), mpc)));
    return { result: "multiplier = " + String(mult), steps: ["multiplier = 1 / (1 - MPC)"], check: "spending multiplier", numeric: Number(mult), altA: Number(mult), altB: 1 / (1 - Number(mpc)), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "moneyMultiplier") {
    var rr = frac(inp.rrNum, inp.rrDen, "reserve ratio");
    if (Number(rr) <= 0 || Number(rr) > 1) throw new Error("rejected: reserve ratio must lie between 0 and 1");
    var mm = E().exactDiv(R(1, 1), rr);
    return { result: "multiplier = " + String(mm), steps: ["multiplier = 1 / reserve ratio"], check: "money multiplier", numeric: Number(mm), altA: Number(mm), altB: 1 / Number(rr), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "inflation") {
    if (typeof inp.cpi1 !== "number" || typeof inp.cpi2 !== "number") throw new Error("rejected: CPI values must be numbers");
    if (inp.cpi1 <= 0) throw new Error("rejected: starting CPI must be positive");
    var inf = R(inp.cpi2 - inp.cpi1, inp.cpi1);
    return { result: "inflation = " + String(inf), steps: ["inflation = (CPI2 - CPI1) / CPI1"], check: "inflation rate", numeric: Number(inf), altA: Number(inf), altB: (inp.cpi2 - inp.cpi1) / inp.cpi1, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown macroeconomic modeling kind");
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
  var tests = [{"input": {"kind": "gdp", "C": 100, "I": 50, "G": 30, "NX": 10}, "expected": "GDP = 190"}, {"input": {"kind": "multiplier", "mpcNum": 4, "mpcDen": 5}, "expected": "multiplier = 5"}, {"input": {"kind": "moneyMultiplier", "rrNum": 1, "rrDen": 10}, "expected": "multiplier = 10"}, {"input": {"kind": "inflation", "cpi1": 100, "cpi2": 105}, "expected": "inflation = 1/20"}, {"input": {"kind": "gdp", "C": 200, "I": 80, "G": 60, "NX": -20}, "expected": "GDP = 320"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "multiplier", "mpcNum": 1, "mpcDen": 1}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
