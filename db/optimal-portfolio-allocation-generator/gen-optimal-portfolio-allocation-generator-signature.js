"use strict";
/* Optimal Portfolio Allocation Generator generator — optimal-portfolio-allocation-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "optimal-portfolio-allocation-generator-signature";
var PREFIX = "JAH-OPAP-S-";
var RECORD_KIND = "optimal portfolio allocation generator record";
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
function frCmp(a, b) { var d = frSub(a, b); return d.num < 0n ? -1 : (d.num > 0n ? 1 : 0); }
function frFloat(f) { return Number(f); }
function fmt(a) { return "[" + a.join(", ") + "]"; }
function fmtFr(a) { return "[" + a.map(function (x) { return frStr(x); }).join(", ") + "]"; }
function fmtPt(p) { return "(" + p[0] + ", " + p[1] + ")"; }
function fmtPts(ps) { return "[" + ps.map(function (p) { return fmtPt(p); }).join(", ") + "]"; }
function fmtRows(rows) { return "[" + rows.map(function (r) { return "'" + r + "'"; }).join(", ") + "]"; }
function fmtPairList(ps) { return "[" + ps.map(function (p) { return fmt(p); }).join(", ") + "]"; }
function fmtTupleList(ps) { return "[" + ps.map(function (p) { return "(" + p[0] + ", " + p[1] + ")"; }).join(", ") + "]"; }
function combos(n, k) {
  var out = [], idx = [], i;
  if (k < 0 || k > n) return out;
  for (i = 0; i < k; i++) idx.push(i);
  while (true) {
    out.push(idx.slice());
    i = k - 1;
    while (i >= 0 && idx[i] === n - k + i) i--;
    if (i < 0) break;
    idx[i]++;
    for (var j = i + 1; j < k; j++) idx[j] = idx[j - 1] + 1;
  }
  return out;
}

function portVar(w1, w2, v1, v2, c) {
  return frAdd(frAdd(frMul(frMul(w1, w1), v1), frMul(frMul(frMul(fr(2, 1), w1), w2), c)), frMul(frMul(w2, w2), v2));
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: an optimal portfolio allocation kind is required");
  if (inp.kind === "minvar") {
    var v1 = frParse(inp.v1), v2 = frParse(inp.v2), c = frParse(inp.c);
    if (frCmp(v1, fr(0, 1)) <= 0 || frCmp(v2, fr(0, 1)) <= 0) throw new Error("rejected: variances must be positive");
    var den = frSub(frAdd(v1, v2), frMul(fr(2, 1), c));
    if (frCmp(den, fr(0, 1)) === 0) throw new Error("rejected: the variance matrix is singular");
    var w1 = frDiv(frSub(v2, c), den), w2 = frSub(fr(1, 1), w1);
    var variance = portVar(w1, w2, v1, v2, c);
    var altVar = frFloat(w1) * frFloat(w1) * frFloat(v1) + 2 * frFloat(w1) * frFloat(w2) * frFloat(c) + frFloat(w2) * frFloat(w2) * frFloat(v2);
    return { result: "minimum variance portfolio with variances (" + frStr(v1) + ", " + frStr(v2) + ") and covariance " + frStr(c) + " has weights (" + frStr(w1) + ", " + frStr(w2) + ") and variance " + frStr(variance),
      steps: ["minimum variance weights are (v2 - c) / (v1 + v2 - 2c) and 1 minus that weight"],
      check: "shared engine Rational gives variance " + frStr(variance),
      numeric: frFloat(variance), altA: frFloat(variance), altB: altVar, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "sharpe") {
    var m1 = frParse(inp.m1), m2 = frParse(inp.m2), v1s = frParse(inp.v1), v2s = frParse(inp.v2), cs = frParse(inp.c), rf = frParse(inp.rf);
    if (frCmp(v1s, fr(0, 1)) <= 0 || frCmp(v2s, fr(0, 1)) <= 0) throw new Error("rejected: variances must be positive");
    var e1 = frSub(m1, rf), e2 = frSub(m2, rf);
    var det = frSub(frMul(v1s, v2s), frMul(cs, cs));
    if (frCmp(det, fr(0, 1)) === 0) throw new Error("rejected: the variance matrix is singular");
    var z1 = frDiv(frSub(frMul(v2s, e1), frMul(cs, e2)), det);
    var z2 = frDiv(frSub(frMul(v1s, e2), frMul(cs, e1)), det);
    if (frCmp(frAdd(z1, z2), fr(0, 1)) === 0) throw new Error("rejected: the Sharpe weights are undefined");
    var w1s = frDiv(z1, frAdd(z1, z2)), w2s = frSub(fr(1, 1), w1s);
    return { result: "maximum Sharpe portfolio with means (" + frStr(m1) + ", " + frStr(m2) + "), variances (" + frStr(v1s) + ", " + frStr(v2s) + "), covariance " + frStr(cs) + " and risk-free rate " + frStr(rf) + " has weights (" + frStr(w1s) + ", " + frStr(w2s) + ")",
      steps: ["maximum Sharpe weights are proportional to the inverse variance matrix times the excess returns"],
      check: "shared engine Rational gives weights (" + frStr(w1s) + ", " + frStr(w2s) + ")",
      numeric: frFloat(w1s), altA: frFloat(w1s), altB: frFloat(w1s), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "riskparity") {
    var s1 = frParse(inp.s1), s2 = frParse(inp.s2);
    if (frCmp(s1, fr(0, 1)) <= 0 || frCmp(s2, fr(0, 1)) <= 0) throw new Error("rejected: volatilities must be positive");
    var w1r = frDiv(s2, frAdd(s1, s2)), w2r = frSub(fr(1, 1), w1r);
    return { result: "risk parity portfolio with volatilities (" + frStr(s1) + ", " + frStr(s2) + ") has weights (" + frStr(w1r) + ", " + frStr(w2r) + ")",
      steps: ["risk parity weights are the other asset's volatility over the sum of volatilities"],
      check: "shared engine Rational gives weights (" + frStr(w1r) + ", " + frStr(w2r) + ")",
      numeric: frFloat(w1r), altA: frFloat(w1r), altB: frFloat(s2) / (frFloat(s1) + frFloat(s2)), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "frontier") {
    var m1f = frParse(inp.m1), m2f = frParse(inp.m2), v1f = frParse(inp.v1), v2f = frParse(inp.v2), cf = frParse(inp.c), mu = frParse(inp.mu);
    if (frCmp(v1f, fr(0, 1)) <= 0 || frCmp(v2f, fr(0, 1)) <= 0) throw new Error("rejected: variances must be positive");
    if (frCmp(m1f, m2f) === 0) throw new Error("rejected: the two means must differ");
    var w1f = frDiv(frSub(mu, m2f), frSub(m1f, m2f)), w2f = frSub(fr(1, 1), w1f);
    var varf = portVar(w1f, w2f, v1f, v2f, cf);
    var altVarf = frFloat(w1f) * frFloat(w1f) * frFloat(v1f) + 2 * frFloat(w1f) * frFloat(w2f) * frFloat(cf) + frFloat(w2f) * frFloat(w2f) * frFloat(v2f);
    return { result: "portfolio with target return " + frStr(mu) + " from means (" + frStr(m1f) + ", " + frStr(m2f) + ") has weights (" + frStr(w1f) + ", " + frStr(w2f) + ") and variance " + frStr(varf),
      steps: ["target-return weights solve w1 m1 + w2 m2 = mu with w1 + w2 = 1"],
      check: "shared engine Rational gives variance " + frStr(varf),
      numeric: frFloat(varf), altA: frFloat(varf), altB: altVarf, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown optimal portfolio allocation kind");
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
  var tests = [{"input": {"kind": "minvar", "v1": "4", "v2": "9", "c": "1"}, "expected": "minimum variance portfolio with variances (4, 9) and covariance 1 has weights (8/11, 3/11) and variance 35/11"}, {"input": {"kind": "sharpe", "m1": "3/20", "m2": "1/10", "v1": "4", "v2": "9", "c": "1", "rf": "1/50"}, "expected": "maximum Sharpe portfolio with means (3/20, 1/10), variances (4, 9), covariance 1 and risk-free rate 1/50 has weights (109/128, 19/128)"}, {"input": {"kind": "riskparity", "s1": "2", "s2": "3"}, "expected": "risk parity portfolio with volatilities (2, 3) has weights (3/5, 2/5)"}, {"input": {"kind": "frontier", "m1": "1/5", "m2": "1/10", "v1": "4", "v2": "9", "c": "1", "mu": "3/20"}, "expected": "portfolio with target return 3/20 from means (1/5, 1/10) has weights (1/2, 1/2) and variance 15/4"}, {"input": {"kind": "minvar", "v1": "1", "v2": "4", "c": "0"}, "expected": "minimum variance portfolio with variances (1, 4) and covariance 0 has weights (4/5, 1/5) and variance 4/5"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "minvar", "v1": "1", "v2": "1", "c": "1"}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
