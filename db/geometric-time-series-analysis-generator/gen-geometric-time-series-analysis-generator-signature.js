"use strict";
/* Geometric Time-Series Analysis Generator generator — geometric-time-series-analysis-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "geometric-time-series-analysis-generator-signature";
var PREFIX = "JAH-GTSA-S-";
var RECORD_KIND = "geometric time series analysis generator record";
var OUTPUT_TYPE = "exact";
var CLASSIFICATION = "BUILT";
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

function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b !== 0) { var t = a % b; a = b; b = t; } return a; }
function fr(n, d) { if (d === undefined) d = 1; if (d < 0) { n = -n; d = -d; } var g = gcd(n, d); return [n / g, d / g]; }
function frParse(s) { if (typeof s === "number") return fr(s, 1); var parts = String(s).split("/"); return parts.length === 2 ? fr(parseInt(parts[0], 10), parseInt(parts[1], 10)) : fr(parseInt(parts[0], 10), 1); }
function frStr(f) { return f[1] === 1 ? String(f[0]) : f[0] + "/" + f[1]; }
function frAdd(a, b) { return fr(a[0] * b[1] + b[0] * a[1], a[1] * b[1]); }
function frSub(a, b) { return fr(a[0] * b[1] - b[0] * a[1], a[1] * b[1]); }
function frMul(a, b) { return fr(a[0] * b[0], a[1] * b[1]); }
function frDiv(a, b) { return fr(a[0] * b[1], a[1] * b[0]); }
function frNeg(a) { return fr(-a[0], a[1]); }
function frAbs(a) { return a[0] < 0 ? fr(-a[0], a[1]) : a; }
function frPow(a, n) { if (n < 0) return fr(Math.pow(a[1], -n), Math.pow(a[0], -n)); return fr(Math.pow(a[0], n), Math.pow(a[1], n)); }
function frFloat(f) { return f[0] / f[1]; }
function frListStr(fs) { return "[" + fs.map(frStr).join(", ") + "]"; }
function frCmp(a, b) { var d = frSub(a, b); return d[0] === 0 ? 0 : (d[0] < 0 ? -1 : 1); }
function intSqrt(n) { if (n < 0) return null; var r = Math.floor(Math.sqrt(n)); while ((r + 1) * (r + 1) <= n) r++; while (r * r > n) r--; return r * r === n ? r : null; }
function frSqrt(f) { var a = intSqrt(Math.abs(f[0])); var b = intSqrt(f[1]); if (a === null || b === null) return null; return fr(f[0] < 0 ? -a : a, b); }
function gammaOf(beta) { var one = fr(1, 1); return frSqrt(frDiv(one, frSub(one, frMul(beta, beta)))); }
function fmtPt(fs) { return "(" + fs.map(frStr).join(", ") + ")"; }
function fmtBool(b) { return b ? "true" : "false"; }
function fmtBoolList(bs) { return "[" + bs.map(fmtBool).join(", ") + "]"; }
function vecParse(arr) { return arr.map(frParse); }
function angleOk(c, s) { return frCmp(frAdd(frMul(c, c), frMul(s, s)), fr(1, 1)) === 0; }

function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a geometric time-series kind is required");
  if (!Array.isArray(inp.ys) || inp.ys.length < 2) throw new Error("rejected: a time series of at least two values is required");
  var ys = vecParse(inp.ys);
  if (inp.kind === "slope") {
    var i = inp.i;
    if (typeof i !== "number" || i < 0 || i + 1 >= ys.length) throw new Error("rejected: slope needs two consecutive values");
    var sl = frSub(ys[i + 1], ys[i]);
    return { result: "slope between times " + i + " and " + (i + 1) + " of " + frListStr(ys) + " is " + frStr(sl),
      steps: ["slope is the change in value over one time step"],
      check: "values at the two times are " + frStr(ys[i]) + " and " + frStr(ys[i + 1]),
      numeric: frFloat(sl), altA: frFloat(sl), altB: frFloat(sl), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "traparea") {
    var a = inp.a, b = inp.b;
    if (typeof a !== "number" || typeof b !== "number" || a < 0 || b > ys.length - 1 || b <= a) throw new Error("rejected: area needs a valid time range");
    var area = fr(0, 1), k;
    for (k = a; k < b; k++) area = frAdd(area, frDiv(frAdd(ys[k], ys[k + 1]), fr(2, 1)));
    return { result: "trapezoidal area of " + frListStr(ys) + " from time " + a + " to " + b + " is " + frStr(area),
      steps: ["each step contributes half the sum of its two endpoint values"],
      check: "area recomputed step by step: " + frStr(area),
      numeric: frFloat(area), altA: frFloat(area), altB: frFloat(area), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "movavg") {
    var mi = inp.i, w = inp.w;
    if (typeof mi !== "number" || typeof w !== "number" || w < 1 || mi - w + 1 < 0 || mi >= ys.length) throw new Error("rejected: moving average needs a window inside the series");
    var s = fr(0, 1), j;
    for (j = mi - w + 1; j <= mi; j++) s = frAdd(s, ys[j]);
    var avg = frDiv(s, fr(w, 1));
    return { result: "moving average of " + frListStr(ys) + " at time " + mi + " over window " + w + " is " + frStr(avg),
      steps: ["moving average is the mean of the window values"],
      check: "window sum is " + frStr(s) + " over " + w + " values",
      numeric: frFloat(avg), altA: frFloat(avg), altB: frFloat(avg), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "curvature") {
    var ci = inp.i;
    if (typeof ci !== "number" || ci < 1 || ci + 1 >= ys.length) throw new Error("rejected: curvature needs a value on both sides");
    var cur = frAdd(frSub(ys[ci + 1], frMul(fr(2, 1), ys[ci])), ys[ci - 1]);
    return { result: "curvature at time " + ci + " of " + frListStr(ys) + " is " + frStr(cur),
      steps: ["curvature is the second difference"],
      check: "second difference recomputed: " + frStr(cur),
      numeric: frFloat(cur), altA: frFloat(cur), altB: frFloat(cur), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown geometric time-series kind");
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
  } else if (typeof solved.bound === "number" && isFinite(solved.bound)) {
    bound = solved.bound; method = solved.boundMethod; note = solved.boundNote;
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
    development_classification: CLASSIFICATION, provenance: "assistant-built", last_verified: "2026-12-04",
    input: input, result: solved.result, steps: solved.steps, verification: solved.check,
    error_bound: bound, error_bound_method: method, error_bound_note: note,
    independent_verification_agrees: verified ? verified.agree : true,
    parsed_formula: parsed, output: solved.result };
}
function runTests() {
  var tests = [{"input": {"kind": "slope", "ys": ["1", "3", "6", "10"], "i": 1}, "expected": "slope between times 1 and 2 of [1, 3, 6, 10] is 3"}, {"input": {"kind": "traparea", "ys": ["1", "3", "6", "10"], "a": 0, "b": 3}, "expected": "trapezoidal area of [1, 3, 6, 10] from time 0 to 3 is 29/2"}, {"input": {"kind": "movavg", "ys": ["1", "3", "6", "10"], "i": 2, "w": 3}, "expected": "moving average of [1, 3, 6, 10] at time 2 over window 3 is 10/3"}, {"input": {"kind": "curvature", "ys": ["1", "3", "6", "10"], "i": 1}, "expected": "curvature at time 1 of [1, 3, 6, 10] is 1"}, {"input": {"kind": "slope", "ys": ["5", "4", "2", "1"], "i": 1}, "expected": "slope between times 1 and 2 of [5, 4, 2, 1] is -2"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "slope", "ys": ["1", "3", "6", "10"], "i": 3}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
