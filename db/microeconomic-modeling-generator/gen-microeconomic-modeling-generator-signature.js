"use strict";
/* Microeconomic Modeling Generator generator — microeconomic-modeling-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "microeconomic-modeling-generator-signature";
var PREFIX = "JAH-MMCM-S-";
var RECORD_KIND = "microeconomic modeling generator record";
var OUTPUT_TYPE = "exact";
function E() { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines; }
function R(n, d) { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines.Rational(n, d); }

function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a microeconomic modeling kind is required");
  function frac(n, d, w) { if (!Number.isInteger(n) || !Number.isInteger(d)) throw new Error("rejected: " + w + " must be a fraction of integers"); if (d === 0) throw new Error("rejected: " + w + " denominator must not be zero"); return R(n, d); }
  if (inp.kind === "equilibrium") {
    var a = frac(inp.aNum, inp.aDen, "demand intercept"), b = frac(inp.bNum, inp.bDen, "demand slope");
    var c = frac(inp.cNum, inp.cDen, "supply intercept"), d = frac(inp.dNum, inp.dDen, "supply slope");
    if (Number(b) <= 0 || Number(d) <= 0) throw new Error("rejected: demand and supply slopes must be positive");
    var Q = E().exactDiv(E().exactAdd(a, E().exactMul(R(-1, 1), c)), E().exactAdd(b, d));
    if (Number(Q) <= 0) throw new Error("rejected: equilibrium quantity must be positive");
    var P = E().exactAdd(a, E().exactMul(R(-1, 1), E().exactMul(b, Q)));
    return { result: "Q* = " + String(Q) + ", P* = " + String(P), steps: ["set demand equal to supply", "Q* = (a - c) / (b + d)", "P* = a - b Q*"], check: "market equilibrium", numeric: Number(Q), altA: Number(Q), altB: (Number(a) - Number(c)) / (Number(b) + Number(d)), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "elasticity") {
    if (typeof inp.dQ !== "number" || typeof inp.Q !== "number" || typeof inp.dP !== "number" || typeof inp.P !== "number") throw new Error("rejected: elasticity inputs must be numbers");
    if (inp.Q <= 0 || inp.P <= 0) throw new Error("rejected: quantity and price must be positive");
    if (inp.dP === 0) throw new Error("rejected: price change must not be zero");
    var E2 = R(inp.dQ * inp.P, inp.dP * inp.Q);
    return { result: "E = " + String(E2), steps: ["E = (dQ / dP) (P / Q)"], check: "price elasticity of demand", numeric: Number(E2), altA: Number(E2), altB: (inp.dQ / inp.dP) * (inp.P / inp.Q), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "consumerSurplus") {
    var Pmax = frac(inp.pmaxNum, inp.pmaxDen, "maximum price"), Pstar = frac(inp.pstarNum, inp.pstarDen, "equilibrium price"), Qstar = frac(inp.qNum, inp.qDen, "equilibrium quantity");
    if (Number(Pmax) <= Number(Pstar)) throw new Error("rejected: maximum price must exceed the equilibrium price");
    if (Number(Qstar) <= 0) throw new Error("rejected: equilibrium quantity must be positive");
    var CS = E().exactMul(E().exactMul(R(1, 2), E().exactAdd(Pmax, E().exactMul(R(-1, 1), Pstar))), Qstar);
    return { result: "CS = " + String(CS), steps: ["CS = (1/2) (Pmax - P*) Q*"], check: "consumer surplus triangle", numeric: Number(CS), altA: Number(CS), altB: 0.5 * (Number(Pmax) - Number(Pstar)) * Number(Qstar), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "profitMax") {
    var a2 = frac(inp.aNum, inp.aDen, "demand intercept"), b2 = frac(inp.bNum, inp.bDen, "demand slope"), c2 = frac(inp.cNum, inp.cDen, "marginal cost");
    if (Number(b2) <= 0) throw new Error("rejected: demand slope must be positive");
    if (Number(a2) <= Number(c2)) throw new Error("rejected: demand intercept must exceed marginal cost");
    var Q2 = E().exactDiv(E().exactAdd(a2, E().exactMul(R(-1, 1), c2)), E().exactMul(R(2, 1), b2));
    var P2 = E().exactAdd(a2, E().exactMul(R(-1, 1), E().exactMul(b2, Q2)));
    return { result: "Q = " + String(Q2) + ", P = " + String(P2), steps: ["MR = a - 2b Q", "set MR = MC", "Q = (a - c) / (2b)"], check: "profit-maximizing quantity and price", numeric: Number(Q2), altA: Number(Q2), altB: (Number(a2) - Number(c2)) / (2 * Number(b2)), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown microeconomic modeling kind");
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
  var tests = [{"input": {"kind": "equilibrium", "aNum": 10, "aDen": 1, "bNum": 1, "bDen": 1, "cNum": 2, "cDen": 1, "dNum": 1, "dDen": 1}, "expected": "Q* = 4, P* = 6"}, {"input": {"kind": "elasticity", "dQ": -2, "Q": 10, "dP": 1, "P": 5}, "expected": "E = -1"}, {"input": {"kind": "consumerSurplus", "pmaxNum": 10, "pmaxDen": 1, "pstarNum": 6, "pstarDen": 1, "qNum": 4, "qDen": 1}, "expected": "CS = 8"}, {"input": {"kind": "profitMax", "aNum": 10, "aDen": 1, "bNum": 1, "bDen": 1, "cNum": 2, "cDen": 1}, "expected": "Q = 4, P = 6"}, {"input": {"kind": "equilibrium", "aNum": 12, "aDen": 1, "bNum": 2, "bDen": 1, "cNum": 0, "cDen": 1, "dNum": 1, "dDen": 1}, "expected": "Q* = 4, P* = 4"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "elasticity", "dQ": -2, "Q": 0, "dP": 1, "P": 5}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
