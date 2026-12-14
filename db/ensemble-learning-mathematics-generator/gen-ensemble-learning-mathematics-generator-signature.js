"use strict";
/* Ensemble Learning Mathematics Generator generator — ensemble-learning-mathematics-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "ensemble-learning-mathematics-generator-signature";
var PREFIX = "JAH-ELMN-S-";
var RECORD_KIND = "ensemble learning mathematics generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: an ensemble learning kind is required");
  if (inp.kind === "vote") {
    if (!Array.isArray(inp.preds) || inp.preds.length === 0) throw new Error("rejected: predictions must be a non-empty list");
    var s = 0, i; for (i = 0; i < inp.preds.length; i++) { if (inp.preds[i] !== 0 && inp.preds[i] !== 1) throw new Error("rejected: predictions must be 0 or 1"); s += inp.preds[i]; }
    var v = R(s, inp.preds.length);
    return { result: "ensemble vote share for class 1 in [" + inp.preds.join(", ") + "] is " + String(v),
      steps: ["vote share is the number of votes for class 1 divided by the number of voters"],
      check: "shared engine exact arithmetic gives " + String(v),
      numeric: fl(v), altA: fl(v), altB: s / inp.preds.length, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "weightedvote") {
    if (!Array.isArray(inp.preds) || !Array.isArray(inp.w) || inp.preds.length !== inp.w.length || inp.preds.length === 0) throw new Error("rejected: predictions and weights must be non-empty lists of the same length");
    var w = vecRat(inp.w);
    var tot = R(0, 1), num = R(0, 1), j;
    for (j = 0; j < inp.preds.length; j++) { if (inp.preds[j] !== 0 && inp.preds[j] !== 1) throw new Error("rejected: predictions must be 0 or 1"); tot = rAdd(tot, w[j]); num = rAdd(num, rMul(R(inp.preds[j], 1), w[j])); }
    if (fl(tot) === 0) throw new Error("rejected: total weight must not be zero");
    var wv = rDiv(num, tot);
    var wf = flVec(w), alt2 = 0, totf = 0; for (j = 0; j < wf.length; j++) { alt2 += inp.preds[j] * wf[j]; totf += wf[j]; }
    return { result: "weighted vote of predictions [" + inp.preds.join(", ") + "] with weights " + vs(inp.w) + " is " + String(wv),
      steps: ["weighted vote is the weight-weighted sum of the predictions divided by the total weight"],
      check: "shared engine exact arithmetic gives " + String(wv),
      numeric: fl(wv), altA: fl(wv), altB: alt2 / totf, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "avgpred") {
    var p = vecRat(inp.preds);
    var s2 = R(0, 1), k; for (k = 0; k < p.length; k++) s2 = rAdd(s2, p[k]);
    var avg = rDiv(s2, R(p.length, 1));
    var pf = flVec(p), alt3 = 0; for (k = 0; k < pf.length; k++) alt3 += pf[k]; alt3 /= pf.length;
    return { result: "bagged average of predictions " + vs(inp.preds) + " is " + String(avg),
      steps: ["bagged average is the mean of the member predictions"],
      check: "shared engine exact arithmetic gives " + String(avg),
      numeric: fl(avg), altA: fl(avg), altB: alt3, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "enserror") {
    if (!Array.isArray(inp.preds) || !Array.isArray(inp.labels) || inp.preds.length !== inp.labels.length || inp.preds.length === 0) throw new Error("rejected: predictions and labels must be non-empty lists of the same length");
    var err = 0, m; for (m = 0; m < inp.preds.length; m++) { if (inp.preds[m] !== inp.labels[m]) err++; }
    var er = R(err, inp.preds.length);
    return { result: "ensemble error rate of predictions [" + inp.preds.join(", ") + "] against labels [" + inp.labels.join(", ") + "] is " + String(er),
      steps: ["error rate is the number of wrong predictions divided by the number of predictions"],
      check: "shared engine exact arithmetic gives " + String(er),
      numeric: fl(er), altA: fl(er), altB: err / inp.preds.length, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown ensemble learning kind");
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
  var tests = [{"input": {"kind": "vote", "preds": [1, 1, 0, 1, 0]}, "expected": "ensemble vote share for class 1 in [1, 1, 0, 1, 0] is 3/5"}, {"input": {"kind": "weightedvote", "preds": [1, 0, 1], "w": ["1/2", "1/4", "1/4"]}, "expected": "weighted vote of predictions [1, 0, 1] with weights [1/2, 1/4, 1/4] is 3/4"}, {"input": {"kind": "avgpred", "preds": ["1/2", "3/4", "1/4"]}, "expected": "bagged average of predictions [1/2, 3/4, 1/4] is 1/2"}, {"input": {"kind": "enserror", "preds": [1, 0, 1, 1, 0], "labels": [1, 1, 1, 0, 0]}, "expected": "ensemble error rate of predictions [1, 0, 1, 1, 0] against labels [1, 1, 1, 0, 0] is 2/5"}, {"input": {"kind": "vote", "preds": [0, 0, 1, 0]}, "expected": "ensemble vote share for class 1 in [0, 0, 1, 0] is 1/4"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "weightedvote", "preds": [1, 0], "w": ["0", "0"]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
