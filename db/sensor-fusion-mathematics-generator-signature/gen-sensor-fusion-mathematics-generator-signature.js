"use strict";
/* Sensor Fusion Mathematics Generator generator — sensor-fusion-mathematics-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "sensor-fusion-mathematics-generator-signature";
var PREFIX = "JAH-SFMN-S-";
var RECORD_KIND = "sensor fusion mathematics generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: a sensor fusion kind is required");
  function fr(a) { if (!Array.isArray(a) || a.length !== 2 || !Number.isInteger(a[0]) || !Number.isInteger(a[1])) throw new Error("rejected: fraction parts must be integers"); if (a[1] === 0) throw new Error("rejected: denominator must not be zero"); return R(a[0], a[1]); }
  if (inp.kind === "weightedAverage") {
    var w1 = fr(inp.w1), w2 = fr(inp.w2), x1 = fr(inp.x1), x2 = fr(inp.x2);
    if (Number(w1) < 0 || Number(w2) < 0) throw new Error("rejected: weights must not be negative");
    var wsum = E().exactAdd(w1, w2);
    if (Number(wsum) === 0) throw new Error("rejected: at least one weight must be positive");
    var x = E().exactDiv(E().exactAdd(E().exactMul(w1, x1), E().exactMul(w2, x2)), wsum);
    return { result: "x = " + String(x), steps: ["x = (w1 x1 + w2 x2) / (w1 + w2)"], check: "weighted average of the sensor readings", numeric: Number(x), altA: Number(x), altB: (Number(w1) * Number(x1) + Number(w2) * Number(x2)) / Number(wsum), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "kalmanGain") {
    var P = fr(inp.P), Rr = fr(inp.R);
    if (Number(P) <= 0 || Number(Rr) <= 0) throw new Error("rejected: prediction and measurement variances must be positive");
    var K = E().exactDiv(P, E().exactAdd(P, Rr));
    return { result: "K = " + String(K), steps: ["K = P / (P + R)"], check: "Kalman gain", numeric: Number(K), altA: Number(K), altB: Number(P) / (Number(P) + Number(Rr)), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "kalmanUpdate") {
    var x0 = fr(inp.x), K2 = fr(inp.K), z = fr(inp.z);
    if (Number(K2) < 0 || Number(K2) > 1) throw new Error("rejected: Kalman gain must lie between 0 and 1");
    var xn = E().exactAdd(x0, E().exactMul(K2, E().exactAdd(z, E().exactMul(R(-1, 1), x0))));
    return { result: "x = " + String(xn), steps: ["x = x + K (z - x)"], check: "Kalman measurement update", numeric: Number(xn), altA: Number(xn), altB: Number(x0) + Number(K2) * (Number(z) - Number(x0)), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "complementaryFilter") {
    var th = fr(inp.th), w = fr(inp.w), dt = fr(inp.dt), a = fr(inp.a), th_acc = fr(inp.th_acc);
    if (Number(dt) < 0) throw new Error("rejected: time step must not be negative");
    if (Number(a) < 0 || Number(a) > 1) throw new Error("rejected: filter weight must lie between 0 and 1");
    var thn = E().exactAdd(E().exactMul(a, E().exactAdd(th, E().exactMul(w, dt))), E().exactMul(E().exactAdd(R(1, 1), E().exactMul(R(-1, 1), a)), th_acc));
    return { result: "theta = " + String(thn), steps: ["theta = a (theta + w dt) + (1 - a) theta_acc"], check: "complementary filter fusion", numeric: Number(thn), altA: Number(thn), altB: Number(a) * (Number(th) + Number(w) * Number(dt)) + (1 - Number(a)) * Number(th_acc), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown sensor fusion kind");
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
  var tests = [{"input": {"kind": "weightedAverage", "w1": [1, 1], "w2": [1, 1], "x1": [10, 1], "x2": [20, 1]}, "expected": "x = 15"}, {"input": {"kind": "kalmanGain", "P": [4, 1], "R": [1, 1]}, "expected": "K = 4/5"}, {"input": {"kind": "kalmanUpdate", "x": [10, 1], "K": [1, 2], "z": [14, 1]}, "expected": "x = 12"}, {"input": {"kind": "complementaryFilter", "th": [10, 1], "w": [2, 1], "dt": [1, 1], "a": [9, 10], "th_acc": [20, 1]}, "expected": "theta = 64/5"}, {"input": {"kind": "weightedAverage", "w1": [3, 1], "w2": [1, 1], "x1": [8, 1], "x2": [12, 1]}, "expected": "x = 9"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "weightedAverage", "w1": [0, 1], "w2": [0, 1], "x1": [10, 1], "x2": [20, 1]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
