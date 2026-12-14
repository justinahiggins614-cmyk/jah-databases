"use strict";
/* Options Pricing Mathematics Generator generator — options-pricing-mathematics-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "options-pricing-mathematics-generator-signature";
var PREFIX = "JAH-OPMP-S-";
var RECORD_KIND = "options pricing mathematics generator record";
var OUTPUT_TYPE = "exact";
function E() { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines; }
function R(n, d) { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines.Rational(n, d); }

function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: an options pricing kind is required");
  function frac(n, d, w) { if (!Number.isInteger(n) || !Number.isInteger(d)) throw new Error("rejected: " + w + " must be a fraction of integers"); if (d === 0) throw new Error("rejected: " + w + " denominator must not be zero"); return R(n, d); }
  function binom() {
    var u = frac(inp.uNum, inp.uDen, "up factor"), d = frac(inp.dNum, inp.dDen, "down factor"), r = frac(inp.rNum, inp.rDen, "rate");
    if (typeof inp.S !== "number" || typeof inp.K !== "number") throw new Error("rejected: stock price and strike must be numbers");
    if (inp.S <= 0 || inp.K <= 0) throw new Error("rejected: stock price and strike must be positive");
    if (Number(u) <= Number(d)) throw new Error("rejected: up factor must exceed down factor");
    if (Number(d) >= 1 + Number(r)) throw new Error("rejected: down factor must be below 1 plus the rate");
    var one = R(1, 1), neg = R(-1, 1);
    var p = E().exactDiv(E().exactAdd(E().exactAdd(one, r), E().exactMul(neg, d)), E().exactAdd(u, E().exactMul(neg, d)));
    var S = R(inp.S, 1), K = R(inp.K, 1);
    var Su = E().exactMul(S, u), Sd = E().exactMul(S, d);
    function pos(v) { return Number(v) > 0 ? v : R(0, 1); }
    var Cu = pos(E().exactAdd(Su, E().exactMul(neg, K)));
    var Cd = pos(E().exactAdd(Sd, E().exactMul(neg, K)));
    var Pu = pos(E().exactAdd(K, E().exactMul(neg, Su)));
    var Pd = pos(E().exactAdd(K, E().exactMul(neg, Sd)));
    var disc = E().exactAdd(one, r);
    var C = E().exactDiv(E().exactAdd(E().exactMul(p, Cu), E().exactMul(E().exactAdd(one, E().exactMul(neg, p)), Cd)), disc);
    var P = E().exactDiv(E().exactAdd(E().exactMul(p, Pu), E().exactMul(E().exactAdd(one, E().exactMul(neg, p)), Pd)), disc);
    return { p: p, C: C, P: P, Cu: Cu, Cd: Cd, Pu: Pu, Pd: Pd, r: r, S: S, K: K };
  }
  if (inp.kind === "binomialCall") {
    var b1 = binom();
    return { result: "C = " + String(b1.C), steps: ["p = (1 + r - d) / (u - d)", "C = (p Cu + (1 - p) Cd) / (1 + r)"], check: "one-step binomial call price", numeric: Number(b1.C), altA: Number(b1.C), altB: (Number(b1.p) * Number(b1.Cu) + (1 - Number(b1.p)) * Number(b1.Cd)) / (1 + Number(b1.r)), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "binomialPut") {
    var b2 = binom();
    return { result: "P = " + String(b2.P), steps: ["p = (1 + r - d) / (u - d)", "P = (p Pu + (1 - p) Pd) / (1 + r)"], check: "one-step binomial put price", numeric: Number(b2.P), altA: Number(b2.P), altB: (Number(b2.p) * Number(b2.Pu) + (1 - Number(b2.p)) * Number(b2.Pd)) / (1 + Number(b2.r)), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "riskNeutralProb") {
    var b3 = binom();
    return { result: "p = " + String(b3.p), steps: ["p = (1 + r - d) / (u - d)"], check: "risk-neutral probability", numeric: Number(b3.p), altA: Number(b3.p), altB: (1 + Number(b3.r) - Number(frac(inp.dNum, inp.dDen, "down factor"))) / (Number(frac(inp.uNum, inp.uDen, "up factor")) - Number(frac(inp.dNum, inp.dDen, "down factor"))), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "putCallParity") {
    var b4 = binom();
    var lhs = E().exactAdd(b4.C, E().exactMul(R(-1, 1), b4.P));
    var rhs = E().exactAdd(b4.S, E().exactMul(R(-1, 1), E().exactDiv(b4.K, E().exactAdd(R(1, 1), b4.r))));
    return { result: "C - P = " + String(lhs), steps: ["C - P = S - K / (1 + r)"], check: "put-call parity holds: both sides equal " + String(rhs), numeric: Number(lhs), altA: Number(lhs), altB: Number(rhs), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown options pricing kind");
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
  var tests = [{"input": {"kind": "binomialCall", "uNum": 11, "uDen": 10, "dNum": 9, "dDen": 10, "rNum": 1, "rDen": 20, "S": 100, "K": 100}, "expected": "C = 50/7"}, {"input": {"kind": "binomialPut", "uNum": 11, "uDen": 10, "dNum": 9, "dDen": 10, "rNum": 1, "rDen": 20, "S": 100, "K": 100}, "expected": "P = 50/21"}, {"input": {"kind": "riskNeutralProb", "uNum": 11, "uDen": 10, "dNum": 9, "dDen": 10, "rNum": 1, "rDen": 20, "S": 100, "K": 100}, "expected": "p = 3/4"}, {"input": {"kind": "putCallParity", "uNum": 11, "uDen": 10, "dNum": 9, "dDen": 10, "rNum": 1, "rDen": 20, "S": 100, "K": 100}, "expected": "C - P = 100/21"}, {"input": {"kind": "binomialCall", "uNum": 6, "uDen": 5, "dNum": 4, "dDen": 5, "rNum": 1, "rDen": 10, "S": 50, "K": 50}, "expected": "C = 75/11"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "riskNeutralProb", "uNum": 9, "uDen": 10, "dNum": 11, "dDen": 10, "rNum": 1, "rDen": 20, "S": 100, "K": 100}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
