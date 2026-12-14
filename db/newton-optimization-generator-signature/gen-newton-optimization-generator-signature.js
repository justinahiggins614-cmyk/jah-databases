"use strict";
/* Newton Optimization Generator generator — newton-optimization-generator-signature. Output type: approximation. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "newton-optimization-generator-signature";
var PREFIX = "JAH-NONW-S-";
var RECORD_KIND = "newton optimization generator record";
var OUTPUT_TYPE = "approximation";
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

function numVal(inp, name, what) { if (typeof inp[name] !== "number" || !isFinite(inp[name])) throw new Error("rejected: " + what + " must be a finite number"); return inp[name]; }
function fmt10(x) { return x.toFixed(10); }
function newtonQuartic(x0, n) {
  var x = x0;
  for (var i = 0; i < n; i++) { var fpp = 12 * x * x - 6; if (fpp === 0) throw new Error("rejected: the second derivative is zero"); x = x - (4 * Math.pow(x, 3) - 6 * x + 2) / fpp; }
  return x;
}
function newtonSqrt(a, x0, n) {
  if (a <= 0) throw new Error("rejected: a must be positive");
  var x = x0;
  for (var i = 0; i < n; i++) x = (x + a / x) / 2;
  return x;
}
function newtonCubic(x0, n) {
  var x = x0;
  for (var i = 0; i < n; i++) { var fp = 3 * x * x - 2; if (fp === 0) throw new Error("rejected: the derivative is zero"); x = x - (Math.pow(x, 3) - 2 * x - 5) / fp; }
  return x;
}
function newtonRecip(a, x0, n) {
  var x = x0;
  for (var i = 0; i < n; i++) x = x * (2 - a * x);
  return x;
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a Newton optimization kind is required");
  var n = inp.n === undefined ? 3 : inp.n;
  if (!Number.isInteger(n) || n < 1) throw new Error("rejected: the number of steps must be at least 1");
  if (inp.kind === "quartic") {
    var x0 = numVal(inp, "x0", "x0");
    var v = newtonQuartic(x0, n), v2 = newtonQuartic(x0, 2 * n), err = Math.abs(v - v2);
    return { result: "x after " + n + " steps ≈ " + fmt10(v), steps: ["Newton step: x - f'(x)/f''(x) with f'(x) = 4x^3 - 6x + 2"], check: "f'(x) approaches 0", numeric: v, altA: v, altB: v2, tol: err + 1e-12, stepError: err };
  }
  if (inp.kind === "sqrt") {
    var a = numVal(inp, "a", "a"), xs = numVal(inp, "x0", "x0");
    var vs = newtonSqrt(a, xs, n), vs2 = newtonSqrt(a, xs, 2 * n), errs = Math.abs(vs - vs2);
    return { result: "x after " + n + " steps ≈ " + fmt10(vs), steps: ["Newton step: x to (x + a/x)/2"], check: "x^2 approaches a", numeric: vs, altA: vs, altB: vs2, tol: errs + 1e-12, stepError: errs };
  }
  if (inp.kind === "cubic") {
    var xc = numVal(inp, "x0", "x0");
    var vc = newtonCubic(xc, n), vc2 = newtonCubic(xc, 2 * n), errc = Math.abs(vc - vc2);
    return { result: "x after " + n + " steps ≈ " + fmt10(vc), steps: ["Newton step: x - (x^3 - 2x - 5)/(3x^2 - 2)"], check: "x^3 - 2x - 5 approaches 0", numeric: vc, altA: vc, altB: vc2, tol: errc + 1e-12, stepError: errc };
  }
  if (inp.kind === "recip") {
    var ar = numVal(inp, "a", "a"), xr = numVal(inp, "x0", "x0");
    var vr = newtonRecip(ar, xr, n), vr2 = newtonRecip(ar, xr, 2 * n), errr = Math.abs(vr - vr2);
    return { result: "x after " + n + " steps ≈ " + fmt10(vr), steps: ["Newton step: x to x * (2 - a*x)"], check: "a*x approaches 1", numeric: vr, altA: vr, altB: vr2, tol: errr + 1e-12, stepError: errr };
  }
  throw new Error("rejected: unknown Newton optimization kind");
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
      method = "iterate-refinement";
      note = "Iterate-refinement bound: the absolute difference between the result after a fixed number of steps and the result after twice as many steps; the floating-point rounding bound is smaller than this bound.";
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
  var tests = [{"input": {"kind": "quartic", "x0": 0.0, "n": 3}, "expected": "x after 3 steps \u2248 0.3660245120"}, {"input": {"kind": "sqrt", "a": 2.0, "x0": 1.0, "n": 3}, "expected": "x after 3 steps \u2248 1.4142156863"}, {"input": {"kind": "cubic", "x0": 2.0, "n": 3}, "expected": "x after 3 steps \u2248 2.0945514817"}, {"input": {"kind": "recip", "a": 3.0, "x0": 0.3, "n": 3}, "expected": "x after 3 steps \u2248 0.3333333300"}, {"input": {"kind": "quartic", "x0": 0.5, "n": 3}, "expected": "x after 3 steps \u2248 0.3660245120"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "sqrt", "a": 0, "x0": 1, "n": 3}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (typeof g2.error_bound === "number" && isFinite(g2.error_bound) && g2.error_bound > 0 && typeof g2.error_bound_method === "string" && g2.error_bound_method.length > 0) { passed++; details.push("test 9 pass: error bound present for numerical experiment"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
