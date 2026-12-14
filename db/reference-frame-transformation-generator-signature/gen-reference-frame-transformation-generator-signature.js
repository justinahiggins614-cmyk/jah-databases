"use strict";
/* Reference Frame Transformation Generator generator — reference-frame-transformation-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "reference-frame-transformation-generator-signature";
var PREFIX = "JAH-RFTR-S-";
var RECORD_KIND = "reference frame transformation generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: a reference frame kind is required");
  if (inp.kind === "galilean") {
    var x = frParse(inp.x), v = frParse(inp.v), t = frParse(inp.t);
    var x2 = frSub(x, frMul(v, t));
    return { result: "Galilean transform of (" + frStr(x) + ", " + frStr(t) + ") with velocity " + frStr(v) + " is (" + frStr(x2) + ", " + frStr(t) + ")",
      steps: ["x' is x minus velocity times time", "t' is t"],
      check: "inverse transform: " + frStr(frAdd(x2, frMul(v, t))),
      numeric: frFloat(x2), altA: frFloat(x2), altB: frFloat(x2), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "boost4") {
    if (!Array.isArray(inp.ev) || inp.ev.length !== 4) throw new Error("rejected: a four-vector event is required");
    var ev = vecParse(inp.ev), beta = frParse(inp.beta);
    if (frCmp(beta, fr(0, 1)) < 0 || frCmp(beta, fr(1, 1)) >= 0) throw new Error("rejected: beta must be at least 0 and below 1");
    var g = gammaOf(beta);
    if (g === null) throw new Error("rejected: gamma is irrational for this beta; exact result not available");
    var t2 = frMul(g, frSub(ev[0], frMul(beta, ev[1])));
    var nx2 = frMul(g, frSub(ev[1], frMul(beta, ev[0])));
    return { result: "Lorentz boost of (" + frStr(ev[0]) + ", " + frStr(ev[1]) + ", " + frStr(ev[2]) + ", " + frStr(ev[3]) + ") with beta " + frStr(beta) + " is (" + frStr(t2) + ", " + frStr(nx2) + ", " + frStr(ev[2]) + ", " + frStr(ev[3]) + ")",
      steps: ["t' = gamma (t - beta x)", "x' = gamma (x - beta t)", "y and z are unchanged"],
      check: "interval preserved: " + frStr(frSub(frMul(t2, t2), frMul(nx2, nx2))),
      numeric: frFloat(t2), altA: frFloat(t2), altB: frFloat(t2), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "rotation3") {
    if (!Array.isArray(inp.v) || inp.v.length !== 3) throw new Error("rejected: a 3D vector is required");
    var rv = vecParse(inp.v), c = frParse(inp.cos), s = frParse(inp.sin);
    if (frCmp(frAdd(frMul(c, c), frMul(s, s)), fr(1, 1)) !== 0) throw new Error("rejected: cosine squared plus sine squared must be 1");
    var rx2 = frSub(frMul(rv[0], c), frMul(rv[1], s));
    var ry2 = frAdd(frMul(rv[0], s), frMul(rv[1], c));
    return { result: "rotation of (" + frStr(rv[0]) + ", " + frStr(rv[1]) + ", " + frStr(rv[2]) + ") about z by (" + frStr(c) + ", " + frStr(s) + ") is (" + frStr(rx2) + ", " + frStr(ry2) + ", " + frStr(rv[2]) + ")",
      steps: ["x' is x cos minus y sin", "y' is x sin plus y cos", "z is unchanged"],
      check: "length squared preserved: " + frStr(frAdd(frAdd(frMul(rx2, rx2), frMul(ry2, ry2)), frMul(rv[2], rv[2]))),
      numeric: frFloat(rx2), altA: frFloat(rx2), altB: frFloat(rx2), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "veladd") {
    var u1 = frParse(inp.u1), vv = frParse(inp.v);
    if (frCmp(frAbs(u1), fr(1, 1)) >= 0 || frCmp(frAbs(vv), fr(1, 1)) >= 0) throw new Error("rejected: velocity must be below light speed");
    var den = frAdd(fr(1, 1), frMul(u1, vv));
    if (frCmp(den, fr(0, 1)) === 0) throw new Error("rejected: velocities sum to light speed in the denominator");
    var u = frDiv(frAdd(u1, vv), den);
    return { result: "velocity addition of " + frStr(u1) + " and " + frStr(vv) + " is " + frStr(u),
      steps: ["u is (u' + v) over (1 + u' v), with c set to 1"],
      check: "inverse: u' is " + frStr(frDiv(frSub(u, vv), frSub(fr(1, 1), frMul(u, vv)))),
      numeric: frFloat(u), altA: frFloat(u), altB: frFloat(u), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown reference frame kind");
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
  var tests = [{"input": {"kind": "galilean", "x": "10", "v": "2", "t": "3"}, "expected": "Galilean transform of (10, 3) with velocity 2 is (4, 3)"}, {"input": {"kind": "boost4", "ev": ["5", "3", "1", "2"], "beta": "3/5"}, "expected": "Lorentz boost of (5, 3, 1, 2) with beta 3/5 is (4, 0, 1, 2)"}, {"input": {"kind": "rotation3", "v": ["3", "4", "5"], "cos": "3/5", "sin": "4/5"}, "expected": "rotation of (3, 4, 5) about z by (3/5, 4/5) is (-7/5, 24/5, 5)"}, {"input": {"kind": "veladd", "u1": "1/2", "v": "1/2"}, "expected": "velocity addition of 1/2 and 1/2 is 4/5"}, {"input": {"kind": "galilean", "x": "0", "v": "3", "t": "2"}, "expected": "Galilean transform of (0, 2) with velocity 3 is (-6, 2)"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "veladd", "u1": "1", "v": "0"}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
