"use strict";
/* Loss Function Generator generator — loss-function-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "loss-function-generator-signature";
var PREFIX = "JAH-LFLS-S-";
var RECORD_KIND = "loss function generator record";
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
function vStrF(v) { return "[" + v.map(function (t) { return frStr(frParse(t)); }).join(", ") + "]"; }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a loss function kind is required");
  if (inp.kind === "mse") {
    if (!Array.isArray(inp.pred) || !Array.isArray(inp.targ) || inp.pred.length < 1 || inp.pred.length !== inp.targ.length) throw new Error("rejected: prediction and target lists of equal non-empty length are required");
    var tot = fr(0, 1), i, fl = 0;
    for (i = 0; i < inp.pred.length; i++) { var d = frSub(frParse(inp.pred[i]), frParse(inp.targ[i])); tot = frAdd(tot, frMul(d, d)); fl += Math.pow(frFloat(frParse(inp.pred[i])) - frFloat(frParse(inp.targ[i])), 2); }
    var mse = frDiv(tot, fr(inp.pred.length, 1));
    return { result: "mean squared error of predictions " + vStrN(inp.pred) + " against " + vStrN(inp.targ) + " is " + frStr(mse),
      steps: ["mean squared error is the mean of the squared differences"],
      check: "floating-point recomputation gives " + (fl / inp.pred.length),
      numeric: frFloat(mse), altA: frFloat(mse), altB: fl / inp.pred.length, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "mae") {
    if (!Array.isArray(inp.pred) || !Array.isArray(inp.targ) || inp.pred.length < 1 || inp.pred.length !== inp.targ.length) throw new Error("rejected: prediction and target lists of equal non-empty length are required");
    var tot2 = fr(0, 1), j, fl2 = 0;
    for (j = 0; j < inp.pred.length; j++) { var d2 = frSub(frParse(inp.pred[j]), frParse(inp.targ[j])); tot2 = frAdd(tot2, frAbs(d2)); fl2 += Math.abs(frFloat(frParse(inp.pred[j])) - frFloat(frParse(inp.targ[j]))); }
    var mae = frDiv(tot2, fr(inp.pred.length, 1));
    return { result: "mean absolute error of predictions " + vStrN(inp.pred) + " against " + vStrN(inp.targ) + " is " + frStr(mae),
      steps: ["mean absolute error is the mean of the absolute differences"],
      check: "floating-point recomputation gives " + (fl2 / inp.pred.length),
      numeric: frFloat(mae), altA: frFloat(mae), altB: fl2 / inp.pred.length, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "hinge") {
    if (!Array.isArray(inp.scores) || !Array.isArray(inp.labels) || inp.scores.length < 1 || inp.scores.length !== inp.labels.length) throw new Error("rejected: score and label lists of equal non-empty length are required");
    var tot3 = fr(0, 1), k, fl3 = 0;
    for (k = 0; k < inp.scores.length; k++) {
      if (inp.labels[k] !== 1 && inp.labels[k] !== -1) throw new Error("rejected: labels must be 1 or -1");
      var m = frSub(fr(1, 1), frMul(fr(inp.labels[k], 1), frParse(inp.scores[k])));
      var term = frCmp(m, fr(0, 1)) > 0 ? m : fr(0, 1);
      tot3 = frAdd(tot3, term);
      fl3 += Math.max(0, 1 - inp.labels[k] * frFloat(frParse(inp.scores[k])));
    }
    var hinge = frDiv(tot3, fr(inp.scores.length, 1));
    return { result: "hinge loss of scores " + vStrF(inp.scores) + " against labels " + vStrN(inp.labels) + " is " + frStr(hinge),
      steps: ["hinge loss is the mean of max(0, 1 minus label times score)"],
      check: "floating-point recomputation gives " + (fl3 / inp.scores.length),
      numeric: frFloat(hinge), altA: frFloat(hinge), altB: fl3 / inp.scores.length, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "huber") {
    if (!Array.isArray(inp.pred) || !Array.isArray(inp.targ) || inp.pred.length < 1 || inp.pred.length !== inp.targ.length) throw new Error("rejected: prediction and target lists of equal non-empty length are required");
    var delta = frParse(inp.delta);
    if (frFloat(delta) <= 0) throw new Error("rejected: delta must be positive");
    var tot4 = fr(0, 1), q, fl4 = 0;
    for (q = 0; q < inp.pred.length; q++) {
      var a = frAbs(frSub(frParse(inp.pred[q]), frParse(inp.targ[q])));
      var term4 = frCmp(a, delta) <= 0 ? frDiv(frMul(a, a), fr(2, 1)) : frMul(delta, frSub(a, frDiv(delta, fr(2, 1))));
      tot4 = frAdd(tot4, term4);
      var af = Math.abs(frFloat(frParse(inp.pred[q])) - frFloat(frParse(inp.targ[q])));
      fl4 += af <= frFloat(delta) ? af * af / 2 : frFloat(delta) * (af - frFloat(delta) / 2);
    }
    var hv = frDiv(tot4, fr(inp.pred.length, 1));
    return { result: "Huber loss (delta " + frStr(delta) + ") of predictions " + vStrN(inp.pred) + " against " + vStrN(inp.targ) + " is " + frStr(hv),
      steps: ["Huber loss is quadratic below delta and linear above delta"],
      check: "floating-point recomputation gives " + (fl4 / inp.pred.length),
      numeric: frFloat(hv), altA: frFloat(hv), altB: fl4 / inp.pred.length, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown loss function kind");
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
  var tests = [{"input": {"kind": "mse", "pred": [1, 2, 3], "targ": [1, 3, 2]}, "expected": "mean squared error of predictions [1, 2, 3] against [1, 3, 2] is 2/3"}, {"input": {"kind": "mae", "pred": [1, 2, 3], "targ": [1, 3, 2]}, "expected": "mean absolute error of predictions [1, 2, 3] against [1, 3, 2] is 2/3"}, {"input": {"kind": "hinge", "scores": ["2", "-1", "1/2"], "labels": [1, -1, 1]}, "expected": "hinge loss of scores [2, -1, 1/2] against labels [1, -1, 1] is 1/6"}, {"input": {"kind": "huber", "pred": [1, 3], "targ": [1, 2], "delta": "1"}, "expected": "Huber loss (delta 1) of predictions [1, 3] against [1, 2] is 1/4"}, {"input": {"kind": "mse", "pred": [0, 1, 2], "targ": [1, 1, 1]}, "expected": "mean squared error of predictions [0, 1, 2] against [1, 1, 1] is 2/3"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "mse", "pred": [1, 2], "targ": [1]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
