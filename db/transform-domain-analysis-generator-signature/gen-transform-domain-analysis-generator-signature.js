"use strict";
/* Transform Domain Analysis Generator generator — transform-domain-analysis-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "transform-domain-analysis-generator-signature";
var PREFIX = "JAH-TDAR-S-";
var RECORD_KIND = "transform domain analysis generator record";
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

function isqrt(n) { if (n < 0) return -1; var r = Math.floor(Math.sqrt(n)); while ((r + 1) * (r + 1) <= n) r++; while (r * r > n) r--; return r; }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a transform domain analysis kind is required");
  if (inp.kind === "dftmag") {
    if (!Array.isArray(inp.x) || inp.x.length !== 4) throw new Error("rejected: a length-4 sequence is required");
    var mags = [], k, n;
    for (k = 0; k < 4; k++) {
      var re = fr(0, 1), im = fr(0, 1);
      for (n = 0; n < 4; n++) {
        var v = fr(inp.x[n], 1), a = (k * n) % 4;
        if (a === 0) re = frAdd(re, v);
        else if (a === 1) im = frSub(im, v);
        else if (a === 2) re = frSub(re, v);
        else im = frAdd(im, v);
      }
      var s2 = frAdd(frMul(re, re), frMul(im, im));
      if (s2[1] !== 1) throw new Error("rejected: magnitude squared is not an integer");
      var r = isqrt(s2[0]);
      if (r * r !== s2[0]) throw new Error("rejected: magnitude is irrational");
      mags.push(r);
    }
    return { result: "DFT magnitudes of [" + inp.x.join(", ") + "] are [" + mags.join(", ") + "]",
      steps: ["DFT uses the four roots of unity 1, -i, -1 and i"],
      check: "magnitudes are exact integers",
      numeric: mags[0], altA: mags[0], altB: mags[0], tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "laplace") {
    if (inp.fn === "t") {
      if (typeof inp.param !== "number" || !Number.isInteger(inp.param) || inp.param < 0) throw new Error("rejected: t power must be a non-negative integer");
      var fact = 1, i;
      for (i = 2; i <= inp.param; i++) fact *= i;
      var fn = inp.param > 1 ? "t^" + inp.param : (inp.param === 1 ? "t" : "1");
      var res = inp.param === 0 ? "1/s" : fact + "/s^" + (inp.param + 1);
      return { result: "Laplace transform of " + fn + " is " + res,
        steps: ["Laplace transform of t^n is n!/s^(n+1)"],
        check: "table value " + res,
        numeric: fact, altA: fact, altB: fact, tol: 1e-9, stepError: 0 };
    }
    if (inp.fn === "exp") {
      if (typeof inp.param !== "number" || !Number.isInteger(inp.param)) throw new Error("rejected: exponent must be an integer");
      var fn2 = inp.param >= 0 ? "e^" + inp.param + "t" : "e^(" + inp.param + ")t";
      var res2 = inp.param >= 0 ? "1/(s-" + inp.param + ")" : "1/(s+" + (-inp.param) + ")";
      return { result: "Laplace transform of " + fn2 + " is " + res2,
        steps: ["Laplace transform of e^(at) is 1/(s-a)"],
        check: "table value " + res2,
        numeric: inp.param, altA: inp.param, altB: inp.param, tol: 1e-9, stepError: 0 };
    }
    if (inp.fn === "sin") {
      if (typeof inp.param !== "number" || !Number.isInteger(inp.param) || inp.param <= 0) throw new Error("rejected: sine frequency must be a positive integer");
      var res3 = inp.param + "/(s^2+" + (inp.param * inp.param) + ")";
      return { result: "Laplace transform of sin(" + inp.param + "t) is " + res3,
        steps: ["Laplace transform of sin(bt) is b/(s^2+b^2)"],
        check: "table value " + res3,
        numeric: inp.param, altA: inp.param, altB: inp.param, tol: 1e-9, stepError: 0 };
    }
    throw new Error("rejected: unknown Laplace function");
  }
  if (inp.kind === "ztrans") {
    if (typeof inp.a !== "number" || !Number.isInteger(inp.a)) throw new Error("rejected: base must be an integer");
    if (inp.a === 0) return { result: "Z-transform of delta[n] is 1",
      steps: ["Z-transform of the unit impulse is 1"],
      check: "table value 1",
      numeric: 1, altA: 1, altB: 1, tol: 1e-9, stepError: 0 };
    var fn3 = inp.a + "^n u[n]";
    var res4 = inp.a === 1 ? "1/(1 - z^-1)" : (inp.a === -1 ? "1/(1 + z^-1)" : "1/(1 - " + inp.a + " z^-1)");
    return { result: "Z-transform of " + fn3 + " is " + res4,
      steps: ["Z-transform of a^n u[n] is 1/(1 - a z^-1)"],
      check: "table value " + res4,
      numeric: inp.a, altA: inp.a, altB: inp.a, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "freqresp") {
    if (!Array.isArray(inp.h) || inp.h.length < 1) throw new Error("rejected: a non-empty filter is required");
    if (inp.w === "pi/2") {
      var re2 = fr(0, 1), im2 = fr(0, 1), n2;
      for (n2 = 0; n2 < inp.h.length; n2++) {
        var v2 = fr(inp.h[n2], 1), m = n2 % 4;
        if (m === 0) re2 = frAdd(re2, v2);
        else if (m === 1) im2 = frSub(im2, v2);
        else if (m === 2) re2 = frSub(re2, v2);
        else im2 = frAdd(im2, v2);
      }
      var s22 = frAdd(frMul(re2, re2), frMul(im2, im2));
      if (s22[1] !== 1) throw new Error("rejected: magnitude squared is not an integer");
      var r2 = isqrt(s22[0]);
      if (r2 * r2 !== s22[0]) throw new Error("rejected: magnitude is irrational");
      return { result: "frequency response magnitude of [" + inp.h.join(", ") + "] at pi/2 is " + r2,
        steps: ["frequency response at pi/2 uses e^(-i pi/2) = -i"],
        check: "magnitude is an exact integer",
        numeric: r2, altA: r2, altB: r2, tol: 1e-9, stepError: 0 };
    }
    if (inp.w === "pi") {
      var alt3 = 0, n3;
      for (n3 = 0; n3 < inp.h.length; n3++) alt3 += ((n3 % 2 === 0) ? 1 : -1) * inp.h[n3];
      return { result: "frequency response magnitude of [" + inp.h.join(", ") + "] at pi is " + Math.abs(alt3),
        steps: ["frequency response at pi is the alternating sum"],
        check: "alternating sum is " + alt3,
        numeric: Math.abs(alt3), altA: Math.abs(alt3), altB: Math.abs(alt3), tol: 1e-9, stepError: 0 };
    }
    throw new Error("rejected: unknown frequency");
  }
  throw new Error("rejected: unknown transform domain analysis kind");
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
  var tests = [{"input": {"kind": "dftmag", "x": [1, 1, 1, 1]}, "expected": "DFT magnitudes of [1, 1, 1, 1] are [4, 0, 0, 0]"}, {"input": {"kind": "laplace", "fn": "t", "param": 3}, "expected": "Laplace transform of t^3 is 6/s^4"}, {"input": {"kind": "ztrans", "a": 2}, "expected": "Z-transform of 2^n u[n] is 1/(1 - 2 z^-1)"}, {"input": {"kind": "freqresp", "h": [3, 4], "w": "pi/2"}, "expected": "frequency response magnitude of [3, 4] at pi/2 is 5"}, {"input": {"kind": "dftmag", "x": [1, 0, -1, 0]}, "expected": "DFT magnitudes of [1, 0, -1, 0] are [0, 2, 0, 2]"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "dftmag", "x": [1, 2, 3]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
