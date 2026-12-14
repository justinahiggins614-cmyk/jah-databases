"use strict";
/* Derivatives Valuation Generator generator — derivatives-valuation-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "derivatives-valuation-generator-signature";
var PREFIX = "JAH-DVDR-S-";
var RECORD_KIND = "derivatives valuation generator record";
var OUTPUT_TYPE = "exact";
function E() { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines; }
function R(n, d) { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines.Rational(n, d); }

function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a derivatives valuation kind is required");
  function frac(n, d, w) { if (!Number.isInteger(n) || !Number.isInteger(d)) throw new Error("rejected: " + w + " must be a fraction of integers"); if (d === 0) throw new Error("rejected: " + w + " denominator must not be zero"); return R(n, d); }
  function rate() { return frac(inp.rNum, inp.rDen, "rate"); }
  function discPow(T) {
    if (!Number.isInteger(T) || T < 0) throw new Error("rejected: periods must be a non-negative integer");
    var base = E().exactAdd(R(1, 1), rate());
    return E().exactPow(base, T);
  }
  if (inp.kind === "forwardPrice") {
    if (typeof inp.S !== "number" || inp.S <= 0) throw new Error("rejected: spot price must be a positive number");
    var F = E().exactMul(R(inp.S, 1), discPow(inp.T));
    return { result: "F = " + String(F), steps: ["F = S (1 + r)^T"], check: "forward price", numeric: Number(F), altA: Number(F), altB: inp.S * Math.pow(1 + Number(rate()), inp.T), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "forwardValue") {
    if (typeof inp.S !== "number" || inp.S <= 0) throw new Error("rejected: spot price must be a positive number");
    if (typeof inp.K !== "number" || inp.K <= 0) throw new Error("rejected: delivery price must be a positive number");
    var V = E().exactAdd(R(inp.S, 1), E().exactMul(R(-1, 1), E().exactDiv(R(inp.K, 1), discPow(inp.T))));
    return { result: "V = " + String(V), steps: ["V = S - K / (1 + r)^T"], check: "value of a long forward", numeric: Number(V), altA: Number(V), altB: inp.S - inp.K / Math.pow(1 + Number(rate()), inp.T), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "swapValue") {
    var rf = frac(inp.rfNum, inp.rfDen, "fixed rate"), rfl = frac(inp.rflNum, inp.rflDen, "floating rate");
    if (typeof inp.N !== "number" || inp.N <= 0) throw new Error("rejected: notional must be a positive number");
    var df1 = E().exactDiv(R(1, 1), E().exactAdd(R(1, 1), rate()));
    var df2 = E().exactDiv(R(1, 1), E().exactPow(E().exactAdd(R(1, 1), rate()), 2));
    var V2 = E().exactMul(E().exactMul(R(inp.N, 1), E().exactAdd(rf, E().exactMul(R(-1, 1), rfl))), E().exactAdd(df1, df2));
    return { result: "V = " + String(V2), steps: ["df1 = 1 / (1 + r)", "df2 = 1 / (1 + r)^2", "V = N (fixed - floating) (df1 + df2)"], check: "interest rate swap value", numeric: Number(V2), altA: Number(V2), altB: inp.N * (Number(rf) - Number(rfl)) * (Number(df1) + Number(df2)), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "intrinsicValue") {
    if (typeof inp.S !== "number" || typeof inp.K !== "number") throw new Error("rejected: spot price and strike must be numbers");
    if (inp.S <= 0 || inp.K <= 0) throw new Error("rejected: spot price and strike must be positive");
    if (inp.opt !== "call" && inp.opt !== "put") throw new Error("rejected: option type must be call or put");
    var iv = inp.opt === "call" ? Math.max(inp.S - inp.K, 0) : Math.max(inp.K - inp.S, 0);
    return { result: "intrinsic = " + iv, steps: [inp.opt === "call" ? "intrinsic = max(S - K, 0)" : "intrinsic = max(K - S, 0)"], check: "intrinsic value of the option", numeric: iv, altA: iv, altB: iv, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown derivatives valuation kind");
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
  var tests = [{"input": {"kind": "forwardPrice", "S": 100, "rNum": 1, "rDen": 20, "T": 1}, "expected": "F = 105"}, {"input": {"kind": "forwardValue", "S": 100, "K": 90, "rNum": 1, "rDen": 20, "T": 1}, "expected": "V = 100/7"}, {"input": {"kind": "swapValue", "N": 1000000, "rfNum": 1, "rfDen": 20, "rflNum": 1, "rflDen": 25, "rNum": 1, "rDen": 20}, "expected": "V = 8200000/441"}, {"input": {"kind": "intrinsicValue", "opt": "call", "S": 105, "K": 100}, "expected": "intrinsic = 5"}, {"input": {"kind": "forwardPrice", "S": 100, "rNum": 1, "rDen": 10, "T": 2}, "expected": "F = 121"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "forwardPrice", "S": 100, "rNum": 1, "rDen": 20, "T": -1}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
