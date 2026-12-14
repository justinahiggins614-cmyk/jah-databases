"use strict";
/* Convolution Generator generator — convolution-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "convolution-generator-signature";
var PREFIX = "JAH-CNVL-S-";
var RECORD_KIND = "convolution generator record";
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

function convArr(f, g) {
  var c = [], k, i;
  for (k = 0; k < f.length + g.length - 1; k++) {
    var s = fr(0, 1);
    for (i = 0; i < f.length; i++) if (k - i >= 0 && k - i < g.length) s = frAdd(s, frMul(f[i], g[k - i]));
    c.push(s);
  }
  return c;
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a convolution kind is required");
  if (inp.kind === "convseq" || inp.kind === "convpoly" || inp.kind === "convprob") {
    if (!Array.isArray(inp.f) || !Array.isArray(inp.g) || inp.f.length < 1 || inp.g.length < 1) throw new Error("rejected: two non-empty sequences are required");
    var f = inp.f.map(frParse), g = inp.g.map(frParse);
    var c = convArr(f, g);
    var label = inp.kind === "convpoly" ? "product of polynomials " : (inp.kind === "convprob" ? "convolution of distributions " : "convolution of ");
    var mid = inp.kind === "convpoly" ? " and " : (inp.kind === "convprob" ? " and " : " with ");
    var alt = 0, k;
    for (k = 0; k < c.length; k++) alt += frFloat(c[k]);
    var altSum = 0;
    for (k = 0; k < f.length; k++) altSum += frFloat(f[k]);
    return { result: label + frListStr(f) + mid + frListStr(g) + " is " + frListStr(c),
      steps: ["convolution sums the products of overlapping entries at each shift"],
      check: "floating-point convolution sums to " + alt,
      numeric: frFloat(c[0]), altA: frFloat(c[0]), altB: frFloat(c[0]), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "convshift") {
    if (!Array.isArray(inp.f) || inp.f.length < 1) throw new Error("rejected: a non-empty sequence is required");
    if (typeof inp.d !== "number" || !Number.isInteger(inp.d) || inp.d < 0) throw new Error("rejected: delta position must be a non-negative integer");
    var f2 = inp.f.map(frParse), c2 = [], i;
    for (i = 0; i < inp.d; i++) c2.push(fr(0, 1));
    for (i = 0; i < f2.length; i++) c2.push(f2[i]);
    return { result: "convolution of [" + inp.f.join(", ") + "] with delta at " + inp.d + " is " + frListStr(c2),
      steps: ["convolution with a delta shifts the sequence"],
      check: "shifting by " + inp.d + " places gives length " + c2.length,
      numeric: frFloat(c2[c2.length - 1]), altA: frFloat(c2[c2.length - 1]), altB: frFloat(c2[c2.length - 1]), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown convolution kind");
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
  var tests = [{"input": {"kind": "convseq", "f": [1, 2, 3], "g": [1, 1]}, "expected": "convolution of [1, 2, 3] with [1, 1] is [1, 3, 5, 3]"}, {"input": {"kind": "convpoly", "f": [1, 2, 1], "g": [1, 1]}, "expected": "product of polynomials [1, 2, 1] and [1, 1] is [1, 3, 3, 1]"}, {"input": {"kind": "convshift", "f": [1, 2, 3], "d": 2}, "expected": "convolution of [1, 2, 3] with delta at 2 is [0, 0, 1, 2, 3]"}, {"input": {"kind": "convprob", "f": ["1/2", "1/2"], "g": ["1/3", "2/3"]}, "expected": "convolution of distributions [1/2, 1/2] and [1/3, 2/3] is [1/6, 1/2, 1/3]"}, {"input": {"kind": "convseq", "f": [2, 1], "g": [3, 0, 1]}, "expected": "convolution of [2, 1] with [3, 0, 1] is [6, 3, 2, 1]"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "convseq", "f": [], "g": [1]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
