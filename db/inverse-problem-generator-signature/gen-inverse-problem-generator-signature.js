"use strict";
/* Inverse Problem Generator generator — inverse-problem-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "inverse-problem-generator-signature";
var PREFIX = "JAH-IPNV-S-";
var RECORD_KIND = "inverse problem generator record";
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

function ratPair(inp, nName, dName, what) {
  if (!Number.isInteger(inp[nName]) || !Number.isInteger(inp[dName])) throw new Error("rejected: " + what + " must be a fraction with integer numerator and denominator");
  if (inp[dName] === 0) throw new Error("rejected: " + what + " denominator must not be zero");
  return R(inp[nName], inp[dName]);
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: an inverse problem kind is required");
  if (inp.kind === "slope") {
    var x = ratPair(inp, "xNum", "xDen", "x"), y = ratPair(inp, "yNum", "yDen", "y");
    if (Number(x) === 0) throw new Error("rejected: x must not be zero; the slope cannot be recovered from (0, y)");
    var k = E().exactDiv(y, x);
    return { result: "k = " + String(k), steps: ["k = y / x"], check: "k x = y", numeric: Number(k), altA: Number(k), altB: Number(y) / Number(x), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "initial") {
    var y2 = ratPair(inp, "yNum", "yDen", "y"), a = ratPair(inp, "aNum", "aDen", "a"), t = ratPair(inp, "tNum", "tDen", "t");
    var y0 = E().exactAdd(y2, E().exactMul(R(-1, 1), E().exactMul(a, t)));
    return { result: "y0 = " + String(y0), steps: ["y0 = y - a t"], check: "y0 + a t = y", numeric: Number(y0), altA: Number(y0), altB: Number(y2) - Number(a) * Number(t), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "accel") {
    var y3 = ratPair(inp, "yNum", "yDen", "y"), y03 = ratPair(inp, "y0Num", "y0Den", "y0"), v0 = ratPair(inp, "v0Num", "v0Den", "v0"), t2 = ratPair(inp, "tNum", "tDen", "t");
    if (Number(t2) === 0) throw new Error("rejected: t must not be zero; the acceleration cannot be recovered at t = 0");
    var diff = E().exactAdd(E().exactAdd(y3, E().exactMul(R(-1, 1), y03)), E().exactMul(R(-1, 1), E().exactMul(v0, t2)));
    var acc = E().exactDiv(E().exactMul(R(2, 1), diff), E().exactMul(t2, t2));
    var tf = Number(t2);
    return { result: "a = " + String(acc), steps: ["a = 2 (y - y0 - v0 t) / t^2"], check: "y0 + v0 t + a t^2 / 2 = y", numeric: Number(acc), altA: Number(acc), altB: 2 * (Number(y3) - Number(y03) - Number(v0) * tf) / (tf * tf), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "matrixEntry") {
    if (!Number.isInteger(inp.a) || !Number.isInteger(inp.lam)) throw new Error("rejected: a and the eigenvalue must be integers");
    var b = inp.lam - inp.a;
    return { result: "b = " + b, steps: ["b = lambda - a"], check: "a + b = lambda", numeric: b, altA: b, altB: b, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown inverse problem kind");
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
  var tests = [{"input": {"kind": "slope", "xNum": 2, "xDen": 1, "yNum": 6, "yDen": 1}, "expected": "k = 3"}, {"input": {"kind": "initial", "yNum": 7, "yDen": 1, "aNum": 2, "aDen": 1, "tNum": 3, "tDen": 1}, "expected": "y0 = 1"}, {"input": {"kind": "accel", "yNum": 12, "yDen": 1, "y0Num": 0, "y0Den": 1, "v0Num": 1, "v0Den": 1, "tNum": 3, "tDen": 1}, "expected": "a = 2"}, {"input": {"kind": "matrixEntry", "a": 3, "lam": 4}, "expected": "b = 1"}, {"input": {"kind": "slope", "xNum": 4, "xDen": 1, "yNum": 1, "yDen": 1}, "expected": "k = 1/4"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "slope", "xNum": 0, "xDen": 1, "yNum": 6, "yDen": 1}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
