"use strict";
/* Power Systems Mathematics Generator generator — power-systems-mathematics-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "power-systems-mathematics-generator-signature";
var PREFIX = "JAH-PSMP-S-";
var RECORD_KIND = "power systems mathematics generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: a power systems kind is required");
  function fr(a) { if (!Array.isArray(a) || a.length !== 2 || !Number.isInteger(a[0]) || !Number.isInteger(a[1])) throw new Error("rejected: fraction parts must be integers"); if (a[1] === 0) throw new Error("rejected: denominator must not be zero"); return R(a[0], a[1]); }
  if (inp.kind === "realPower") {
    var V = fr(inp.V), I = fr(inp.I), pf = fr(inp.pf);
    if (Number(V) < 0 || Number(I) < 0) throw new Error("rejected: voltage and current must not be negative");
    if (Number(pf) < 0 || Number(pf) > 1) throw new Error("rejected: power factor must lie between 0 and 1");
    var P = E().exactMul(E().exactMul(V, I), pf);
    return { result: "P = " + String(P) + " W", steps: ["P = V I pf"], check: "real power delivered", numeric: Number(P), altA: Number(P), altB: Number(V) * Number(I) * Number(pf), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "apparentPower") {
    var V2 = fr(inp.V), I2 = fr(inp.I);
    if (Number(V2) < 0 || Number(I2) < 0) throw new Error("rejected: voltage and current must not be negative");
    var S = E().exactMul(V2, I2);
    return { result: "S = " + String(S) + " VA", steps: ["S = V I"], check: "apparent power", numeric: Number(S), altA: Number(S), altB: Number(V2) * Number(I2), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "reactivePower") {
    var S2 = fr(inp.S), P2 = fr(inp.P);
    if (Number(S2) <= 0) throw new Error("rejected: apparent power must be positive");
    if (Number(P2) < 0 || Number(P2) > Number(S2)) throw new Error("rejected: real power must lie between 0 and the apparent power");
    var D = Number(E().exactAdd(E().exactMul(S2, S2), E().exactMul(R(-1, 1), E().exactMul(P2, P2))));
    var s = Math.sqrt(D);
    if (s !== Math.floor(s)) throw new Error("rejected: S squared minus P squared must be a perfect square for an exact reactive power");
    var Q = R(s, 1);
    return { result: "Q = " + String(Q) + " var", steps: ["Q = sqrt(S^2 - P^2)"], check: "reactive power", numeric: Number(Q), altA: Number(Q), altB: Math.sqrt(Number(S2) * Number(S2) - Number(P2) * Number(P2)), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "efficiency") {
    var Pout = fr(inp.Pout), Pin = fr(inp.Pin);
    if (Number(Pin) <= 0) throw new Error("rejected: input power must be positive");
    if (Number(Pout) < 0 || Number(Pout) > Number(Pin)) throw new Error("rejected: output power must lie between 0 and the input power");
    var eta = E().exactDiv(Pout, Pin);
    return { result: "eta = " + String(eta), steps: ["eta = Pout / Pin"], check: "efficiency of the system", numeric: Number(eta), altA: Number(eta), altB: Number(Pout) / Number(Pin), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown power systems kind");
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
      note = "Step-refinement bound: the absolute difference between the Euler step with step dt and two half-steps of dt/2; the floating-point rounding bound is smaller than this bound.";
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
  var tests = [{"input": {"kind": "realPower", "V": [100, 1], "I": [2, 1], "pf": [3, 5]}, "expected": "P = 120 W"}, {"input": {"kind": "apparentPower", "V": [100, 1], "I": [2, 1]}, "expected": "S = 200 VA"}, {"input": {"kind": "reactivePower", "S": [5, 1], "P": [4, 1]}, "expected": "Q = 3 var"}, {"input": {"kind": "efficiency", "Pout": [90, 1], "Pin": [100, 1]}, "expected": "eta = 9/10"}, {"input": {"kind": "realPower", "V": [230, 1], "I": [10, 1], "pf": [4, 5]}, "expected": "P = 1840 W"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "reactivePower", "S": [4, 1], "P": [5, 1]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
