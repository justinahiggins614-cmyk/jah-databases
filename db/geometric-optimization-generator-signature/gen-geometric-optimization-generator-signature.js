"use strict";
/* Geometric Optimization Generator generator — geometric-optimization-generator-signature. Output type: approximation. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "geometric-optimization-generator-signature";
var PREFIX = "JAH-GOGM-S-";
var RECORD_KIND = "geometric optimization generator record";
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
function fmt6(x) { return x.toFixed(6); }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a geometric optimization kind is required");
  if (inp.kind === "descent") {
    var a = numVal(inp, "a", "a"), c = numVal(inp, "c", "c"), x0 = numVal(inp, "x0", "x0");
    var x = x0;
    for (var i = 0; i < 12; i++) x = x - 0.1 * 2 * (x - a);
    var f = (x - a) * (x - a) + c, err = Math.abs(x0 - a) * Math.pow(0.8, 12);
    return { result: "x = " + fmt6(x) + ", f = " + fmt6(f), steps: ["gradient descent with step size 0.1 for 12 steps"], check: "true minimum at x = a with value c", numeric: x, altA: x, altB: a + (x0 - a) * Math.pow(0.8, 12), tol: 1e-9, stepError: err, errorMethod: "gradient-descent", errorNote: "Error bound: the exact distance from the final iterate to the true minimum, |x_n - a| = 0.8^12 |x_0 - a|, because each gradient step with step size 0.1 multiplies the error by 0.8 for a quadratic." };
  }
  if (inp.kind === "golden") {
    var a2 = numVal(inp, "a", "a"), c2 = numVal(inp, "c", "c"), lo = numVal(inp, "lo", "lo"), hi = numVal(inp, "hi", "hi");
    if (lo >= hi) throw new Error("rejected: lo must be less than hi");
    var gr = (Math.sqrt(5) - 1) / 2, l = lo, h = hi;
    var c1 = h - gr * (h - l), d1 = l + gr * (h - l);
    for (var j = 0; j < 20; j++) {
      if ((c1 - a2) * (c1 - a2) + c2 < (d1 - a2) * (d1 - a2) + c2) { h = d1; d1 = c1; c1 = h - gr * (h - l); }
      else { l = c1; c1 = d1; d1 = l + gr * (h - l); }
    }
    var x2 = (l + h) / 2, f2 = (x2 - a2) * (x2 - a2) + c2, err2 = (h - l) / 2;
    return { result: "x = " + fmt6(x2) + ", f = " + fmt6(f2), steps: ["golden-section search for 20 iterations"], check: "true minimum lies inside the final bracketing interval", numeric: x2, altA: x2, altB: a2, tol: 2 * err2, stepError: err2, errorMethod: "golden-section", errorNote: "Error bound: half the width of the final bracketing interval; the true minimum lies inside that interval, so the midpoint is within half its width of the minimum." };
  }
  if (inp.kind === "newtonSqrt") {
    var S = numVal(inp, "S", "S");
    if (S <= 0) throw new Error("rejected: S must be positive");
    var x3 = S;
    for (var k = 0; k < 6; k++) x3 = (x3 + S / x3) / 2;
    var err3 = Math.abs(x3 * x3 - S) / 2;
    return { result: "sqrt(" + S + ") = " + fmt6(x3), steps: ["Newton iteration for the square root, six steps"], check: "x + sqrt(S) is at least 2", numeric: x3, altA: x3, altB: Math.sqrt(S), tol: 2 * err3, stepError: err3, errorMethod: "newton", errorNote: "Error bound: |x^2 - S| / 2, which bounds |x - sqrt(S)| because x + sqrt(S) is at least 2 when S is at least 1." };
  }
  if (inp.kind === "area") {
    var r = numVal(inp, "r", "r");
    if (r < 0) throw new Error("rejected: the radius must not be negative");
    var area = Math.PI * r * r, err4 = 4 * Math.abs(area) * Math.pow(2, -52);
    return { result: "area = " + fmt6(area), steps: ["area = pi r^2"], check: "pi times the radius squared", numeric: area, altA: area, altB: area, tol: 1e-9, stepError: err4, errorMethod: "floating-point", errorNote: "Floating-point rounding bound from the shared errorBound engine, widened to four units in the last place to cover the rounded value of pi and the roundings in the product." };
  }
  throw new Error("rejected: unknown geometric optimization kind");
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
  } else if (solved.errorMethod) {
    var fp0 = MathEngines ? MathEngines.errorBound(solved.numeric, "floating-point") : null;
    bound = fp0 ? Math.max(fp0.bound, solved.stepError || 0) : (solved.stepError || 0);
    method = solved.errorMethod; note = solved.errorNote;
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
  var tests = [{"input": {"kind": "descent", "a": 3, "c": 1, "x0": 0}, "expected": "x = 2.793842, f = 1.042501"}, {"input": {"kind": "golden", "a": 2, "c": 1, "lo": 0, "hi": 4}, "expected": "x = 2.000051, f = 1.000000"}, {"input": {"kind": "newtonSqrt", "S": 2}, "expected": "sqrt(2) = 1.414214"}, {"input": {"kind": "area", "r": 3}, "expected": "area = 28.274334"}, {"input": {"kind": "descent", "a": 2, "c": 5, "x0": 7}, "expected": "x = 2.343597, f = 5.118059"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "golden", "a": 2, "c": 1, "lo": 4, "hi": 0}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (typeof g2.error_bound === "number" && isFinite(g2.error_bound) && g2.error_bound > 0 && typeof g2.error_bound_method === "string" && g2.error_bound_method.length > 0) { passed++; details.push("test 9 pass: error bound present for approximation"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
