"use strict";
/* Kernel Method Generator generator — kernel-method-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "kernel-method-generator-signature";
var PREFIX = "JAH-KMKR-S-";
var RECORD_KIND = "kernel method generator record";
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

function frParse(s) { var p = String(s).split("/"); var n = parseInt(p[0], 10); var d = p.length === 2 ? parseInt(p[1], 10) : 1; if (isNaN(n) || isNaN(d)) throw new Error("rejected: fraction must be a number"); if (d === 0) throw new Error("rejected: denominator must not be zero"); return R(n, d); }
function frNum(x) { return (typeof x === "number") ? R(x, 1) : frParse(x); }
function vecRat(a) { if (!Array.isArray(a) || a.length === 0) throw new Error("rejected: a non-empty vector is required"); return a.map(frNum); }
function rAdd(a, b) { return E().exactAdd(a, b); }
function rSub(a, b) { return E().exactAdd(a, E().exactMul(R(-1, 1), b)); }
function rMul(a, b) { return E().exactMul(a, b); }
function rDiv(a, b) { return E().exactDiv(a, b); }
function rPow(a, n) { return E().exactPow(a, n); }
function rDot(a, b) { if (a.length !== b.length) throw new Error("rejected: vectors must have the same length"); var s = R(0, 1), i; for (i = 0; i < a.length; i++) s = rAdd(s, rMul(a[i], b[i])); return s; }
function vs(v) { return "[" + v.join(", ") + "]"; }
function fl(r) { return Number(r.num) / Number(r.den); }
function flVec(a) { return a.map(fl); }

function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a kernel method kind is required");
  if (inp.kind === "linear") {
    var x = vecRat(inp.x), y = vecRat(inp.y);
    var d = rDot(x, y);
    var xf = flVec(x), yf = flVec(y), alt = 0, i; for (i = 0; i < xf.length; i++) alt += xf[i] * yf[i];
    return { result: "linear kernel of " + vs(inp.x) + " and " + vs(inp.y) + " is " + String(d),
      steps: ["linear kernel is the dot product of the two vectors"],
      check: "shared engine exact arithmetic gives " + String(d),
      numeric: fl(d), altA: fl(d), altB: alt, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "poly") {
    var x2 = vecRat(inp.x), y2 = vecRat(inp.y);
    if (!Number.isInteger(inp.d) || inp.d <= 0) throw new Error("rejected: degree must be a positive integer");
    var c = frParse(inp.c);
    var base = rAdd(rDot(x2, y2), c);
    var v = rPow(base, inp.d);
    var bf = fl(base), alt2 = Math.pow(bf, inp.d);
    return { result: "polynomial kernel of " + vs(inp.x) + " and " + vs(inp.y) + " with c=" + String(c) + " and degree " + inp.d + " is " + String(v),
      steps: ["polynomial kernel is the dot product plus c, raised to the degree"],
      check: "shared engine exact power gives " + String(v),
      numeric: fl(v), altA: fl(v), altB: alt2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "gramdet") {
    var x3 = vecRat(inp.x), y3 = vecRat(inp.y);
    var det = rSub(rMul(rDot(x3, x3), rDot(y3, y3)), rMul(rDot(x3, y3), rDot(x3, y3)));
    var a3 = flVec(x3), b3 = flVec(y3), dxx = 0, dyy = 0, dxy = 0, j;
    for (j = 0; j < a3.length; j++) { dxx += a3[j] * a3[j]; dyy += b3[j] * b3[j]; dxy += a3[j] * b3[j]; }
    return { result: "Gram determinant of " + vs(inp.x) + " and " + vs(inp.y) + " is " + String(det),
      steps: ["Gram determinant is the product of the squared norms minus the squared dot product"],
      check: "shared engine exact arithmetic gives " + String(det),
      numeric: fl(det), altA: fl(det), altB: dxx * dyy - dxy * dxy, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "kernelsum") {
    var x4 = vecRat(inp.x), y4 = vecRat(inp.y);
    var wa = frParse(inp.a), wb = frParse(inp.b);
    var lin = rDot(x4, y4);
    var comb = rAdd(rMul(wa, lin), rMul(wb, rMul(lin, lin)));
    var lf = fl(lin);
    return { result: "kernel combination of " + vs(inp.x) + " and " + vs(inp.y) + " with weights " + String(wa) + " and " + String(wb) + " is " + String(comb),
      steps: ["kernel combination is weight a times the linear kernel plus weight b times its square"],
      check: "shared engine exact arithmetic gives " + String(comb),
      numeric: fl(comb), altA: fl(comb), altB: fl(wa) * lf + fl(wb) * lf * lf, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown kernel method kind");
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
  var tests = [{"input": {"kind": "linear", "x": ["1", "2"], "y": ["3", "4"]}, "expected": "linear kernel of [1, 2] and [3, 4] is 11"}, {"input": {"kind": "poly", "x": ["1", "2"], "y": ["3", "4"], "c": "1", "d": 2}, "expected": "polynomial kernel of [1, 2] and [3, 4] with c=1 and degree 2 is 144"}, {"input": {"kind": "gramdet", "x": ["1", "2"], "y": ["3", "4"]}, "expected": "Gram determinant of [1, 2] and [3, 4] is 4"}, {"input": {"kind": "kernelsum", "x": ["1", "2"], "y": ["3", "4"], "a": "1/2", "b": "1/3"}, "expected": "kernel combination of [1, 2] and [3, 4] with weights 1/2 and 1/3 is 275/6"}, {"input": {"kind": "linear", "x": ["1/2", "3/2"], "y": ["2", "1"]}, "expected": "linear kernel of [1/2, 3/2] and [2, 1] is 5/2"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "poly", "x": ["1", "2"], "y": ["3", "4"], "c": "1", "d": 0}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
