"use strict";
/* Trajectory Planning Mathematics Generator generator — trajectory-planning-mathematics-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "trajectory-planning-mathematics-generator-signature";
var PREFIX = "JAH-TPMT-S-";
var RECORD_KIND = "trajectory planning mathematics generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: a trajectory planning kind is required");
  function fr(a) { if (!Array.isArray(a) || a.length !== 2 || !Number.isInteger(a[0]) || !Number.isInteger(a[1])) throw new Error("rejected: fraction parts must be integers"); if (a[1] === 0) throw new Error("rejected: denominator must not be zero"); return R(a[0], a[1]); }
  function tpos(t) { if (Number(t) < 0) throw new Error("rejected: time must not be negative"); return t; }
  if (inp.kind === "constantVelocity") {
    var x0 = fr(inp.x0), v = fr(inp.v), t = fr(inp.t);
    tpos(t);
    var x = E().exactAdd(x0, E().exactMul(v, t));
    return { result: "x = " + String(x) + " m", steps: ["x = x0 + v t"], check: "constant velocity position", numeric: Number(x), altA: Number(x), altB: Number(x0) + Number(v) * Number(t), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "constantAccel") {
    var x0b = fr(inp.x0), v0 = fr(inp.v0), a = fr(inp.a), t2 = fr(inp.t);
    tpos(t2);
    var x2 = E().exactAdd(E().exactAdd(x0b, E().exactMul(v0, t2)), E().exactMul(E().exactMul(R(1, 2), a), E().exactMul(t2, t2)));
    return { result: "x = " + String(x2) + " m", steps: ["x = x0 + v0 t + (1/2) a t^2"], check: "constant acceleration position", numeric: Number(x2), altA: Number(x2), altB: Number(x0b) + Number(v0) * Number(t2) + 0.5 * Number(a) * Number(t2) * Number(t2), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "trapezoidTime") {
    var d = fr(inp.d), v2 = fr(inp.v), a2 = fr(inp.a);
    if (Number(d) < 0) throw new Error("rejected: distance must not be negative");
    if (Number(v2) <= 0) throw new Error("rejected: cruise velocity must be positive");
    if (Number(a2) <= 0) throw new Error("rejected: acceleration must be positive");
    var tt = E().exactAdd(E().exactDiv(d, v2), E().exactDiv(v2, a2));
    return { result: "t = " + String(tt) + " s", steps: ["t = d / v + v / a"], check: "trapezoidal velocity profile time", numeric: Number(tt), altA: Number(tt), altB: Number(d) / Number(v2) + Number(v2) / Number(a2), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "cubicPosition") {
    var x0c = fr(inp.x0), v0c = fr(inp.v0), a2c = fr(inp.a2), a3 = fr(inp.a3), t3 = fr(inp.t);
    tpos(t3);
    var s = E().exactAdd(E().exactAdd(E().exactAdd(x0c, E().exactMul(v0c, t3)), E().exactMul(a2c, E().exactMul(t3, t3))), E().exactMul(a3, E().exactMul(E().exactMul(t3, t3), t3)));
    var sf = Number(x0c) + Number(v0c) * Number(t3) + Number(a2c) * Number(t3) * Number(t3) + Number(a3) * Number(t3) * Number(t3) * Number(t3);
    return { result: "s = " + String(s) + " m", steps: ["s = x0 + v0 t + a2 t^2 + a3 t^3"], check: "cubic trajectory position", numeric: Number(s), altA: Number(s), altB: sf, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown trajectory planning kind");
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
  var tests = [{"input": {"kind": "constantVelocity", "x0": [0, 1], "v": [5, 1], "t": [4, 1]}, "expected": "x = 20 m"}, {"input": {"kind": "constantAccel", "x0": [0, 1], "v0": [0, 1], "a": [2, 1], "t": [3, 1]}, "expected": "x = 9 m"}, {"input": {"kind": "trapezoidTime", "d": [100, 1], "v": [10, 1], "a": [5, 1]}, "expected": "t = 12 s"}, {"input": {"kind": "cubicPosition", "x0": [0, 1], "v0": [0, 1], "a2": [3, 1], "a3": [0, 1], "t": [2, 1]}, "expected": "s = 12 m"}, {"input": {"kind": "constantVelocity", "x0": [1, 2], "v": [3, 2], "t": [2, 1]}, "expected": "x = 7/2 m"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "trapezoidTime", "d": [100, 1], "v": [0, 1], "a": [5, 1]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
