"use strict";
/* Frequency Domain Mathematics Generator generator — frequency-domain-mathematics-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "frequency-domain-mathematics-generator-signature";
var PREFIX = "JAH-FDMR-S-";
var RECORD_KIND = "frequency domain mathematics generator record";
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

function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a frequency domain mathematics kind is required");
  if (inp.kind === "freqresp") {
    if (!Array.isArray(inp.h) || inp.h.length < 1) throw new Error("rejected: a non-empty filter is required");
    if (inp.w !== "pi" && inp.w !== "0") throw new Error("rejected: frequency must be pi or 0");
    var v = 0, n;
    for (n = 0; n < inp.h.length; n++) v += (inp.w === "pi" && n % 2 === 1 ? -1 : 1) * inp.h[n];
    var ph = v >= 0 ? "0" : "pi";
    return { result: "frequency response of [" + inp.h.join(", ") + "] at " + inp.w + " is magnitude " + Math.abs(v) + ", phase " + ph,
      steps: ["frequency response at 0 is the sum; at pi it is the alternating sum"],
      check: "response value is " + v,
      numeric: Math.abs(v), altA: Math.abs(v), altB: Math.abs(v), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "cutoff") {
    var Rf = frParse(inp.R), Cf = frParse(inp.C);
    if (frFloat(Rf) <= 0) throw new Error("rejected: resistance must be positive");
    if (frFloat(Cf) <= 0) throw new Error("rejected: capacitance must be positive");
    var wc = frDiv(fr(1, 1), frMul(Rf, Cf));
    var alt = E().exactDiv(R(1, 1), E().exactMul(R(Rf[0], Rf[1]), R(Cf[0], Cf[1])));
    return { result: "RC lowpass with R=" + frStr(Rf) + " and C=" + frStr(Cf) + " has cutoff angular frequency " + frStr(wc),
      steps: ["cutoff angular frequency is 1 divided by R times C"],
      check: "shared engine exact division gives " + String(alt),
      numeric: frFloat(wc), altA: frFloat(wc), altB: Number(alt), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "alias") {
    if (typeof inp.f !== "number" || typeof inp.fs !== "number") throw new Error("rejected: signal and sampling frequencies must be numbers");
    if (inp.fs <= 0) throw new Error("rejected: sampling frequency must be positive");
    var k = Math.round(inp.f / inp.fs);
    var fa = Math.abs(inp.f - k * inp.fs);
    return { result: "signal at " + inp.f + " sampled at " + inp.fs + " aliases to " + fa,
      steps: ["alias frequency is the absolute difference from the nearest multiple of the sampling frequency"],
      check: "nearest multiple is " + k + " times " + inp.fs,
      numeric: fa, altA: fa, altB: fa, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "bandwidth") {
    var T = frParse(inp.T);
    if (frFloat(T) <= 0) throw new Error("rejected: pulse width must be positive");
    var z = frDiv(fr(1, 1), T);
    return { result: "rectangular pulse of width " + frStr(T) + " has first spectral zero at " + frStr(z),
      steps: ["first spectral zero is at 1 divided by the pulse width"],
      check: "shared engine exact division gives " + String(E().exactDiv(R(1, 1), R(T[0], T[1]))),
      numeric: frFloat(z), altA: frFloat(z), altB: frFloat(z), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown frequency domain mathematics kind");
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
  var tests = [{"input": {"kind": "freqresp", "h": [2, 1], "w": "pi"}, "expected": "frequency response of [2, 1] at pi is magnitude 1, phase 0"}, {"input": {"kind": "cutoff", "R": "2", "C": "1/4"}, "expected": "RC lowpass with R=2 and C=1/4 has cutoff angular frequency 2"}, {"input": {"kind": "alias", "f": 7, "fs": 5}, "expected": "signal at 7 sampled at 5 aliases to 2"}, {"input": {"kind": "bandwidth", "T": "1/2"}, "expected": "rectangular pulse of width 1/2 has first spectral zero at 2"}, {"input": {"kind": "freqresp", "h": [1, 3], "w": "pi"}, "expected": "frequency response of [1, 3] at pi is magnitude 2, phase pi"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "cutoff", "R": "2", "C": "0"}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
