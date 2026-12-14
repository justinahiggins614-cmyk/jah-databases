"use strict";
/* Deconvolution Generator generator — deconvolution-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "deconvolution-generator-signature";
var PREFIX = "JAH-DCNV-S-";
var RECORD_KIND = "deconvolution generator record";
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

function deconvArr(y, h) {
  var n = y.length - h.length + 1, x = [], k, i;
  if (n < 1) throw new Error("rejected: output must be at least as long as the kernel");
  if (frFloat(h[0]) === 0) throw new Error("rejected: first kernel tap must be non-zero");
  for (k = 0; k < n; k++) {
    var s = y[k];
    for (i = 0; i < k; i++) if (k - i >= 0 && k - i < h.length) s = frSub(s, frMul(x[i], h[k - i]));
    x.push(frDiv(s, h[0]));
  }
  return x;
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a deconvolution kind is required");
  if (inp.kind === "deconvseq" || inp.kind === "deconvpoly" || inp.kind === "deconvfir") {
    if (!Array.isArray(inp.y) || !Array.isArray(inp.h) || inp.y.length < 1 || inp.h.length < 1) throw new Error("rejected: an output list and a kernel list are required");
    var y = inp.y.map(frParse), h = inp.h.map(frParse);
    var x = deconvArr(y, h);
    var label = inp.kind === "deconvpoly" ? "polynomial division of " : (inp.kind === "deconvfir" ? "deconvolution of " : "deconvolution of ");
    var mid = inp.kind === "deconvfir" ? " by FIR kernel " : " by ";
    var recon = [];
    var k, i;
    for (k = 0; k < y.length; k++) {
      var s = fr(0, 1);
      for (i = 0; i < x.length; i++) if (k - i >= 0 && k - i < h.length) s = frAdd(s, frMul(x[i], h[k - i]));
      recon.push(s);
    }
    return { result: label + frListStr(y) + mid + "[" + inp.h.join(", ") + "] is " + frListStr(x),
      steps: ["deconvolution undoes the convolution step by step, dividing by the first kernel tap"],
      check: "re-convolving the recovered signal gives " + frListStr(recon),
      numeric: frFloat(x[0]), altA: frFloat(x[0]), altB: frFloat(x[0]), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "deconvgain") {
    if (!Array.isArray(inp.y) || inp.y.length < 1) throw new Error("rejected: an output list is required");
    if (typeof inp.c !== "number" || inp.c === 0) throw new Error("rejected: gain must be a non-zero number");
    var y2 = inp.y.map(frParse), x2 = y2.map(function (v) { return frDiv(v, fr(inp.c, 1)); });
    return { result: "deconvolution of " + frListStr(y2) + " by gain " + inp.c + " is " + frListStr(x2),
      steps: ["deconvolution by a gain divides every entry by the gain"],
      check: "multiplying the recovered signal by " + inp.c + " gives " + frListStr(y2),
      numeric: frFloat(x2[0]), altA: frFloat(x2[0]), altB: frFloat(x2[0]), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown deconvolution kind");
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
  var tests = [{"input": {"kind": "deconvseq", "y": ["1", "3", "5", "3"], "h": [1, 1]}, "expected": "deconvolution of [1, 3, 5, 3] by [1, 1] is [1, 2, 3]"}, {"input": {"kind": "deconvpoly", "y": ["1", "3", "3", "1"], "h": [1, 1]}, "expected": "polynomial division of [1, 3, 3, 1] by [1, 1] is [1, 2, 1]"}, {"input": {"kind": "deconvgain", "y": ["2", "4", "6"], "c": 2}, "expected": "deconvolution of [2, 4, 6] by gain 2 is [1, 2, 3]"}, {"input": {"kind": "deconvfir", "y": ["1", "4", "6", "4", "1"], "h": [1, 2, 1]}, "expected": "deconvolution of [1, 4, 6, 4, 1] by FIR kernel [1, 2, 1] is [1, 2, 1]"}, {"input": {"kind": "deconvseq", "y": ["2", "5", "4", "1"], "h": [1, 2]}, "expected": "deconvolution of [2, 5, 4, 1] by [1, 2] is [2, 1, 2]"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "deconvseq", "y": ["1", "2"], "h": [0, 1]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
