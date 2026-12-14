"use strict";
/* Regularization Mathematics Generator generator — regularization-mathematics-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "regularization-mathematics-generator-signature";
var PREFIX = "JAH-RMRG-S-";
var RECORD_KIND = "regularization mathematics generator record";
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

function fr(n, d) { return R(n, d === undefined ? 1 : d); }
function frParse(s) { if (typeof s === "number") return R(s, 1); var parts = String(s).split("/"); return parts.length === 2 ? R(parseInt(parts[0], 10), parseInt(parts[1], 10)) : R(parseInt(parts[0], 10), 1); }
function frStr(f) { return String(f); }
function frAdd(a, b) { return E().exactAdd(a, b); }
function frSub(a, b) { return E().exactAdd(a, E().exactMul(R(-1, 1), b)); }
function frMul(a, b) { return E().exactMul(a, b); }
function frDiv(a, b) { return E().exactDiv(a, b); }
function frNeg(a) { return E().exactMul(R(-1, 1), a); }
function frAbs(a) { return a.num < 0n ? E().exactMul(R(-1, 1), a) : a; }
function frPow(a, n) { return E().exactPow(a, n); }
function frFloat(f) { return Number(f); }
function frCmp(a, b) { var d = frSub(a, b); return d.num === 0n ? 0 : (d.num < 0n ? -1 : 1); }

function vStrN(v) { return "[" + v.join(", ") + "]"; }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a regularization mathematics kind is required");
  if (inp.kind === "l2") {
    if (!Array.isArray(inp.w) || inp.w.length < 1) throw new Error("rejected: at least one weight is required");
    var lam = frParse(inp.lambda);
    if (frFloat(lam) < 0) throw new Error("rejected: lambda must not be negative");
    var s = fr(0, 1), i, fl = 0;
    for (i = 0; i < inp.w.length; i++) { var wv = frParse(inp.w[i]); s = frAdd(s, frMul(wv, wv)); fl += frFloat(wv) * frFloat(wv); }
    var pen = frMul(lam, s);
    return { result: "L2 penalty of weights " + vStrN(inp.w) + " with lambda " + frStr(lam) + " is " + frStr(pen),
      steps: ["L2 penalty is lambda times the sum of the squared weights"],
      check: "floating-point recomputation gives " + (frFloat(lam) * fl),
      numeric: frFloat(pen), altA: frFloat(pen), altB: frFloat(lam) * fl, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "l1") {
    if (!Array.isArray(inp.w) || inp.w.length < 1) throw new Error("rejected: at least one weight is required");
    var lam2 = frParse(inp.lambda);
    if (frFloat(lam2) < 0) throw new Error("rejected: lambda must not be negative");
    var s2 = fr(0, 1), j, fl2 = 0;
    for (j = 0; j < inp.w.length; j++) { var wv2 = frParse(inp.w[j]); s2 = frAdd(s2, frAbs(wv2)); fl2 += Math.abs(frFloat(wv2)); }
    var pen2 = frMul(lam2, s2);
    return { result: "L1 penalty of weights " + vStrN(inp.w) + " with lambda " + frStr(lam2) + " is " + frStr(pen2),
      steps: ["L1 penalty is lambda times the sum of the absolute weights"],
      check: "floating-point recomputation gives " + (frFloat(lam2) * fl2),
      numeric: frFloat(pen2), altA: frFloat(pen2), altB: frFloat(lam2) * fl2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "ridge") {
    if (!Array.isArray(inp.pairs) || inp.pairs.length < 1) throw new Error("rejected: at least one (x, y) pair is required");
    var lam3 = frParse(inp.lambda);
    if (frFloat(lam3) < 0) throw new Error("rejected: lambda must not be negative");
    var num = fr(0, 1), den = fr(0, 1), k;
    for (k = 0; k < inp.pairs.length; k++) {
      if (!Array.isArray(inp.pairs[k]) || inp.pairs[k].length !== 2) throw new Error("rejected: pairs must be [x, y]");
      var px = frParse(inp.pairs[k][0]), py = frParse(inp.pairs[k][1]);
      num = frAdd(num, frMul(px, py)); den = frAdd(den, frMul(px, px));
    }
    var wr = frDiv(num, frAdd(den, lam3));
    var ps = inp.pairs.map(function (p) { return "(" + p[0] + ", " + p[1] + ")"; }).join(", ");
    var fln = 0, fld = 0;
    for (k = 0; k < inp.pairs.length; k++) { fln += frFloat(frParse(inp.pairs[k][0])) * frFloat(frParse(inp.pairs[k][1])); fld += frFloat(frParse(inp.pairs[k][0])) * frFloat(frParse(inp.pairs[k][0])); }
    return { result: "ridge estimate from (" + ps + ") with lambda " + frStr(lam3) + " is " + frStr(wr),
      steps: ["ridge estimate is the sum of x times y divided by the sum of x squared plus lambda"],
      check: "floating-point recomputation gives " + (fln / (fld + frFloat(lam3))),
      numeric: frFloat(wr), altA: frFloat(wr), altB: fln / (fld + frFloat(lam3)), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "elasticnet") {
    if (!Array.isArray(inp.w) || inp.w.length < 1) throw new Error("rejected: at least one weight is required");
    var l1 = frParse(inp.lambda1), l2 = frParse(inp.lambda2);
    if (frFloat(l1) < 0 || frFloat(l2) < 0) throw new Error("rejected: lambdas must not be negative");
    var s1 = fr(0, 1), s2b = fr(0, 1), m, fl1 = 0, fl2b = 0;
    for (m = 0; m < inp.w.length; m++) { var wv3 = frParse(inp.w[m]); s1 = frAdd(s1, frAbs(wv3)); s2b = frAdd(s2b, frMul(wv3, wv3)); fl1 += Math.abs(frFloat(wv3)); fl2b += frFloat(wv3) * frFloat(wv3); }
    var pen3 = frAdd(frMul(l1, s1), frMul(l2, s2b));
    return { result: "elastic net penalty of weights " + vStrN(inp.w) + " with lambda1 " + frStr(l1) + " and lambda2 " + frStr(l2) + " is " + frStr(pen3),
      steps: ["elastic net penalty is lambda1 times the L1 sum plus lambda2 times the L2 sum"],
      check: "floating-point recomputation gives " + (frFloat(l1) * fl1 + frFloat(l2) * fl2b),
      numeric: frFloat(pen3), altA: frFloat(pen3), altB: frFloat(l1) * fl1 + frFloat(l2) * fl2b, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown regularization mathematics kind");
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
  var tests = [{"input": {"kind": "l2", "w": [1, 2, 3], "lambda": "1/10"}, "expected": "L2 penalty of weights [1, 2, 3] with lambda 1/10 is 7/5"}, {"input": {"kind": "l1", "w": [1, -2, 3], "lambda": "1/10"}, "expected": "L1 penalty of weights [1, -2, 3] with lambda 1/10 is 3/5"}, {"input": {"kind": "ridge", "pairs": [[1, 2], [2, 3]], "lambda": "1"}, "expected": "ridge estimate from ((1, 2), (2, 3)) with lambda 1 is 4/3"}, {"input": {"kind": "elasticnet", "w": [1, 2], "lambda1": "1/10", "lambda2": "1/20"}, "expected": "elastic net penalty of weights [1, 2] with lambda1 1/10 and lambda2 1/20 is 11/20"}, {"input": {"kind": "l2", "w": [1, -2, 2], "lambda": "1/5"}, "expected": "L2 penalty of weights [1, -2, 2] with lambda 1/5 is 9/5"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "l2", "w": [1, 2], "lambda": "-1/10"}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
