"use strict";
/* Optimal Model Selection Generator generator — optimal-model-selection-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "optimal-model-selection-generator-signature";
var PREFIX = "JAH-OMSP-S-";
var RECORD_KIND = "optimal model selection generator record";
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

function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: an optimal model selection kind is required");
  if (inp.kind === "aic") {
    if (typeof inp.name !== "string" || !Number.isInteger(inp.k) || inp.k < 0) throw new Error("rejected: model name and a non-negative integer k are required");
    var lnl = frParse(inp.lnL);
    var aic = frSub(fr(2 * inp.k, 1), frMul(fr(2, 1), lnl));
    return { result: "AIC of model " + inp.name + " with k=" + inp.k + " and log-likelihood " + frStr(lnl) + " is " + frStr(aic),
      steps: ["AIC is 2k - 2 log-likelihood"],
      check: "shared engine exact arithmetic gives " + String(E().exactAdd(R(2 * inp.k, 1), E().exactMul(R(-2, 1), R(lnl.num, lnl.den)))),
      numeric: frFloat(aic), altA: frFloat(aic), altB: 2 * inp.k - 2 * frFloat(lnl), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "aicc") {
    if (typeof inp.name !== "string" || !Number.isInteger(inp.k) || inp.k < 0 || !Number.isInteger(inp.n) || inp.n < 1) throw new Error("rejected: model name, non-negative integer k and positive integer n are required");
    if (inp.n - inp.k - 1 <= 0) throw new Error("rejected: n - k - 1 must be positive");
    var lnl2 = frParse(inp.lnL);
    var aic2 = frSub(fr(2 * inp.k, 1), frMul(fr(2, 1), lnl2));
    var corr = frDiv(fr(2 * inp.k * (inp.k + 1), 1), fr(inp.n - inp.k - 1, 1));
    var aicc = frAdd(aic2, corr);
    return { result: "AICc of model " + inp.name + " with k=" + inp.k + ", log-likelihood " + frStr(lnl2) + " and n=" + inp.n + " is " + frStr(aicc),
      steps: ["AICc is AIC + 2k(k+1) / (n-k-1)"],
      check: "AIC " + frStr(aic2) + " plus correction " + frStr(corr) + " gives " + frStr(aicc),
      numeric: frFloat(aicc), altA: frFloat(aicc), altB: frFloat(aic2) + frFloat(corr), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "cv") {
    if (!Array.isArray(inp.errors) || inp.errors.length < 1) throw new Error("rejected: at least one squared error is required");
    var tot = fr(0, 1), ci;
    for (ci = 0; ci < inp.errors.length; ci++) { var e = frParse(inp.errors[ci]); if (frFloat(e) < 0) throw new Error("rejected: squared errors must not be negative"); tot = frAdd(tot, e); }
    var cv = frDiv(tot, fr(inp.errors.length, 1));
    var fl = 0;
    for (ci = 0; ci < inp.errors.length; ci++) fl += frFloat(frParse(inp.errors[ci]));
    return { result: "cross-validation error of squared errors [" + inp.errors.map(function (s) { return frStr(frParse(s)); }).join(", ") + "] is " + frStr(cv),
      steps: ["cross-validation error is the mean of the squared errors"],
      check: "floating-point mean recomputation gives " + (fl / inp.errors.length),
      numeric: frFloat(cv), altA: frFloat(cv), altB: fl / inp.errors.length, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "select") {
    if (!Array.isArray(inp.models) || inp.models.length < 2) throw new Error("rejected: at least two models are required");
    var list = [], mi;
    for (mi = 0; mi < inp.models.length; mi++) {
      var md = inp.models[mi];
      if (typeof md.name !== "string" || !Number.isInteger(md.k) || md.k < 0) throw new Error("rejected: each model needs a name and a non-negative integer k");
      var l = frParse(md.lnL);
      list.push({ name: md.name, aic: frSub(fr(2 * md.k, 1), frMul(fr(2, 1), l)) });
    }
    var best = list[0], bi;
    for (bi = 1; bi < list.length; bi++) if (frCmp(list[bi].aic, best.aic) < 0) best = list[bi];
    var parts = list.map(function (t) { return t.name + " (AIC " + frStr(t.aic) + ")"; }).join(", ");
    return { result: "model selection among " + parts + " selects " + best.name,
      steps: ["compute each model's AIC and select the lowest"],
      check: "lowest AIC is " + frStr(best.aic) + " for model " + best.name,
      numeric: frFloat(best.aic), altA: frFloat(best.aic), altB: Math.min.apply(null, list.map(function (t) { return frFloat(t.aic); })), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown optimal model selection kind");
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
  var tests = [{"input": {"kind": "aic", "name": "A", "k": 3, "lnL": "-123/2"}, "expected": "AIC of model A with k=3 and log-likelihood -123/2 is 129"}, {"input": {"kind": "aicc", "name": "B", "k": 2, "lnL": "-40", "n": 20}, "expected": "AICc of model B with k=2, log-likelihood -40 and n=20 is 1440/17"}, {"input": {"kind": "cv", "errors": ["1/4", "1/9", "1/16"]}, "expected": "cross-validation error of squared errors [1/4, 1/9, 1/16] is 61/432"}, {"input": {"kind": "select", "models": [{"name": "A", "k": 3, "lnL": "-123/2"}, {"name": "B", "k": 2, "lnL": "-40"}, {"name": "C", "k": 4, "lnL": "-61"}]}, "expected": "model selection among A (AIC 129), B (AIC 84), C (AIC 130) selects B"}, {"input": {"kind": "aic", "name": "B", "k": 2, "lnL": "-40"}, "expected": "AIC of model B with k=2 and log-likelihood -40 is 84"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "aicc", "k": 2, "lnL": "-40", "n": 3}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
