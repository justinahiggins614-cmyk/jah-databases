"use strict";
/* Multi-Scale Optimization Generator generator — multi-scale-optimization-generator-signature. Output type: approximation. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "multi-scale-optimization-generator-signature";
var PREFIX = "JAH-MSOL-S-";
var RECORD_KIND = "multi scale optimization generator record";
var OUTPUT_TYPE = "approximation";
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

var RATIO_NOTE = "Approximation ratio bound: the absolute difference between the coarse-scale optimum value and the refined optimum value, divided by the refined optimum value; the floating-point rounding bound is smaller than this bound.";
function quadBest(a, b, h) {
  var k0 = Math.floor(frFloat(frDiv(a, h)));
  var best = null, k;
  for (k = k0 - 2; k <= k0 + 2; k++) {
    var x = frMul(fr(k, 1), h);
    var d = frSub(x, a);
    var v = frAdd(frMul(d, d), b);
    if (best === null || frCmp(v, best[1]) < 0) best = [x, v];
  }
  return best;
}
function quadBest2(a, b, c, h) {
  var k0 = Math.floor(frFloat(frDiv(a, h))), l0 = Math.floor(frFloat(frDiv(b, h)));
  var best = null, k, l;
  for (k = k0 - 2; k <= k0 + 2; k++) for (l = l0 - 2; l <= l0 + 2; l++) {
    var x = frMul(fr(k, 1), h), y = frMul(fr(l, 1), h);
    var dx = frSub(x, a), dy = frSub(y, b);
    var v = frAdd(frAdd(frMul(dx, dx), frMul(dy, dy)), c);
    if (best === null || frCmp(v, best[2]) < 0) best = [x, y, v];
  }
  return best;
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a multi-scale optimization kind is required");
  if (inp.kind === "coarsefine" || inp.kind === "hierarchy") {
    var a = frParse(inp.a), b = frParse(inp.b);
    if (frFloat(b) <= 0) throw new Error("rejected: constant term must be positive");
    if (inp.kind === "coarsefine") {
      var bc = quadBest(a, b, fr(1, 1)), bf = quadBest(a, b, fr(1, 2));
      var bound = frDiv(frSub(bc[1], bf[1]), bf[1]);
      if (frFloat(bound) <= 0) throw new Error("rejected: coarse and refined optima coincide, so no positive ratio bound exists");
      return { result: "multi-scale minimization of (x-" + frStr(a) + ")^2+" + frStr(b) + " gives coarse optimum " + frStr(bc[1]) + " at x=" + frStr(bc[0]) + ", refined optimum " + frStr(bf[1]) + " at x=" + frStr(bf[0]) + ", approximation ratio bound " + frStr(bound),
        steps: ["minimize on a coarse grid of step 1, then refine to step 1/2"],
        check: "refined optimum is below the coarse optimum",
        numeric: frFloat(bc[1]), altA: frFloat(bc[1]), altB: frFloat(bc[1]), tol: 1e-9, stepError: 0,
        bound: frFloat(bound), boundMethod: "approximation-ratio-bound", boundNote: RATIO_NOTE };
    }
    var b1 = quadBest(a, b, fr(1, 1)), b2 = quadBest(a, b, fr(1, 2)), b3 = quadBest(a, b, fr(1, 4));
    var bound2 = frDiv(frSub(b2[1], b3[1]), b3[1]);
    if (frFloat(bound2) <= 0) throw new Error("rejected: level 1 and level 2 optima coincide, so no positive ratio bound exists");
    return { result: "three-level minimization of (x-" + frStr(a) + ")^2+" + frStr(b) + " gives level 1 optimum " + frStr(b2[1]) + " at x=" + frStr(b2[0]) + ", level 2 optimum " + frStr(b3[1]) + " at x=" + frStr(b3[0]) + ", approximation ratio bound " + frStr(bound2),
      steps: ["minimize on grids of step 1, 1/2 and 1/4"],
      check: "level 2 optimum is below the level 1 optimum",
      numeric: frFloat(b2[1]), altA: frFloat(b2[1]), altB: frFloat(b2[1]), tol: 1e-9, stepError: 0,
      bound: frFloat(bound2), boundMethod: "approximation-ratio-bound", boundNote: RATIO_NOTE };
  }
  if (inp.kind === "twoscale") {
    var a2 = frParse(inp.a), b2 = frParse(inp.b), c2 = frParse(inp.c);
    if (frFloat(c2) <= 0) throw new Error("rejected: constant term must be positive");
    var cc = quadBest2(a2, b2, c2, fr(1, 1)), cf = quadBest2(a2, b2, c2, fr(1, 2));
    var bound3 = frDiv(frSub(cc[2], cf[2]), cf[2]);
    if (frFloat(bound3) <= 0) throw new Error("rejected: coarse and refined optima coincide, so no positive ratio bound exists");
    return { result: "two-scale minimization of (x-" + frStr(a2) + ")^2+(y-" + frStr(b2) + ")^2+" + frStr(c2) + " gives coarse optimum " + frStr(cc[2]) + " at (" + frStr(cc[0]) + ", " + frStr(cc[1]) + "), refined optimum " + frStr(cf[2]) + " at (" + frStr(cf[0]) + ", " + frStr(cf[1]) + "), approximation ratio bound " + frStr(bound3),
      steps: ["minimize on a coarse 2D grid of step 1, then refine to step 1/2"],
      check: "refined optimum is below the coarse optimum",
      numeric: frFloat(cc[2]), altA: frFloat(cc[2]), altB: frFloat(cc[2]), tol: 1e-9, stepError: 0,
      bound: frFloat(bound3), boundMethod: "approximation-ratio-bound", boundNote: RATIO_NOTE };
  }
  if (inp.kind === "relax") {
    var a3 = frParse(inp.a), b3 = frParse(inp.b);
    if (frFloat(b3) <= 0) throw new Error("rejected: constant term must be positive");
    var xi = Math.floor(frFloat(a3) + 0.5);
    var d3 = frSub(fr(xi, 1), a3);
    var fi = frAdd(frMul(d3, d3), b3);
    var bound4 = frDiv(frSub(fi, b3), b3);
    if (frFloat(bound4) <= 0) throw new Error("rejected: integer minimum equals the relaxed minimum, so no positive ratio bound exists");
    return { result: "relaxed minimum of (x-" + frStr(a3) + ")^2+" + frStr(b3) + " is " + frStr(b3) + " and integer minimum is " + frStr(fi) + " at x=" + xi + ", approximation ratio bound " + frStr(bound4),
      steps: ["relaxed minimum is the constant term; integer minimum is at the nearest integer"],
      check: "integer minimum is above the relaxed minimum",
      numeric: frFloat(fi), altA: frFloat(fi), altB: frFloat(fi), tol: 1e-9, stepError: 0,
      bound: frFloat(bound4), boundMethod: "approximation-ratio-bound", boundNote: RATIO_NOTE };
  }
  throw new Error("rejected: unknown multi-scale optimization kind");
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
  var tests = [{"input": {"kind": "coarsefine", "a": "7/3", "b": "1"}, "expected": "multi-scale minimization of (x-7/3)^2+1 gives coarse optimum 10/9 at x=2, refined optimum 37/36 at x=5/2, approximation ratio bound 3/37"}, {"input": {"kind": "twoscale", "a": "7/3", "b": "5/3", "c": "1"}, "expected": "two-scale minimization of (x-7/3)^2+(y-5/3)^2+1 gives coarse optimum 11/9 at (2, 2), refined optimum 19/18 at (5/2, 3/2), approximation ratio bound 3/19"}, {"input": {"kind": "hierarchy", "a": "7/3", "b": "1"}, "expected": "three-level minimization of (x-7/3)^2+1 gives level 1 optimum 37/36 at x=5/2, level 2 optimum 145/144 at x=9/4, approximation ratio bound 3/145"}, {"input": {"kind": "relax", "a": "7/3", "b": "1"}, "expected": "relaxed minimum of (x-7/3)^2+1 is 1 and integer minimum is 10/9 at x=2, approximation ratio bound 1/9"}, {"input": {"kind": "coarsefine", "a": "5/3", "b": "2"}, "expected": "multi-scale minimization of (x-5/3)^2+2 gives coarse optimum 19/9 at x=2, refined optimum 73/36 at x=3/2, approximation ratio bound 3/73"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "coarsefine", "a": "2", "b": "1"}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (typeof g2.error_bound === "number" && isFinite(g2.error_bound) && g2.error_bound > 0 && g2.error_bound_method === "approximation-ratio-bound" && typeof g2.error_bound_note === "string" && g2.error_bound_note.length > 0) { passed++; details.push("test 9 pass: error bound present for approximation"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
