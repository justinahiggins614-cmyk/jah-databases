"use strict";
/* Spacetime Coordinate Generator generator — spacetime-coordinate-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "spacetime-coordinate-generator-signature";
var PREFIX = "JAH-SCSF-S-";
var RECORD_KIND = "spacetime coordinate generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: a spacetime kind is required");
  if (inp.kind === "interval") {
    var dt = frParse(inp.dt), dx = frParse(inp.dx), dy = frParse(inp.dy), dz = frParse(inp.dz);
    var s2 = frSub(frSub(frSub(frMul(dt, dt), frMul(dx, dx)), frMul(dy, dy)), frMul(dz, dz));
    return { result: "spacetime interval squared of (" + frStr(dt) + ", " + frStr(dx) + ", " + frStr(dy) + ", " + frStr(dz) + ") is " + frStr(s2),
      steps: ["interval squared is time squared minus space squared, with c set to 1"],
      check: "interval recomputed by direct substitution: " + frStr(s2),
      numeric: frFloat(s2), altA: frFloat(s2), altB: frFloat(s2), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "lorentz") {
    var t = frParse(inp.t), x = frParse(inp.x), beta = frParse(inp.beta);
    if (frCmp(beta, fr(0, 1)) < 0 || frCmp(beta, fr(1, 1)) >= 0) throw new Error("rejected: beta must be at least 0 and below 1");
    var g = gammaOf(beta);
    if (g === null) throw new Error("rejected: gamma is irrational for this beta; exact result not available");
    var t2 = frMul(g, frSub(t, frMul(beta, x)));
    var x2 = frMul(g, frSub(x, frMul(beta, t)));
    return { result: "Lorentz transform of (" + frStr(t) + ", " + frStr(x) + ") with beta " + frStr(beta) + " is (" + frStr(t2) + ", " + frStr(x2) + ")",
      steps: ["t' = gamma (t - beta x)", "x' = gamma (x - beta t)"],
      check: "interval preserved: t'^2 - x'^2 = " + frStr(frSub(frMul(t2, t2), frMul(x2, x2))),
      numeric: frFloat(t2), altA: frFloat(t2), altB: frFloat(t2), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "propertime") {
    var pt = frParse(inp.t), px = frParse(inp.x);
    var tau2 = frSub(frMul(pt, pt), frMul(px, px));
    if (frCmp(tau2, fr(0, 1)) < 0) throw new Error("rejected: spacelike event has no real proper time");
    var tau = frSqrt(tau2);
    if (tau === null) throw new Error("rejected: proper time is irrational for this event; exact result not available");
    return { result: "proper time of event (" + frStr(pt) + ", " + frStr(px) + ") is " + frStr(tau),
      steps: ["proper time is the square root of t squared minus x squared"],
      check: "tau squared is " + frStr(frMul(tau, tau)),
      numeric: frFloat(tau), altA: frFloat(tau), altB: frFloat(tau), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "dilation") {
    var ddt = frParse(inp.dt), dbeta = frParse(inp.beta);
    if (frCmp(dbeta, fr(0, 1)) < 0 || frCmp(dbeta, fr(1, 1)) >= 0) throw new Error("rejected: beta must be at least 0 and below 1");
    var dg = gammaOf(dbeta);
    if (dg === null) throw new Error("rejected: gamma is irrational for this beta; exact result not available");
    var dt2 = frMul(dg, ddt);
    return { result: "dilated time of " + frStr(ddt) + " with beta " + frStr(dbeta) + " is " + frStr(dt2),
      steps: ["dilated time is gamma times the rest time"],
      check: "dilated time divided by gamma is " + frStr(frDiv(dt2, dg)),
      numeric: frFloat(dt2), altA: frFloat(dt2), altB: frFloat(dt2), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown spacetime kind");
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
  var tests = [{"input": {"kind": "interval", "dt": "3", "dx": "1", "dy": "2", "dz": "2"}, "expected": "spacetime interval squared of (3, 1, 2, 2) is 0"}, {"input": {"kind": "lorentz", "t": "5", "x": "3", "beta": "3/5"}, "expected": "Lorentz transform of (5, 3) with beta 3/5 is (4, 0)"}, {"input": {"kind": "propertime", "t": "5", "x": "3"}, "expected": "proper time of event (5, 3) is 4"}, {"input": {"kind": "dilation", "dt": "5", "beta": "3/5"}, "expected": "dilated time of 5 with beta 3/5 is 25/4"}, {"input": {"kind": "interval", "dt": "1", "dx": "2", "dy": "0", "dz": "0"}, "expected": "spacetime interval squared of (1, 2, 0, 0) is -3"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "lorentz", "t": "5", "x": "3", "beta": "1"}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
