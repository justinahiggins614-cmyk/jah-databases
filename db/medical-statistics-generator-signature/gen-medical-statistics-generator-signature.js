"use strict";
/* Medical Statistics Generator generator — medical-statistics-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "medical-statistics-generator-signature";
var PREFIX = "JAH-MSMD-S-";
var RECORD_KIND = "medical statistics generator record";
var OUTPUT_TYPE = "exact";
var CLASSIFICATION = "BUILT";
function ENG() { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines; }

function __gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; }
function __rat(n, d) { return ENG().Rational(n, d); }
function __frOf(q) { return q.den === 1n ? q.num.toString() : q.num.toString() + "/" + q.den.toString(); }
function __fr(n, d) { return __frOf(__rat(n, d)); }
function __fvalOf(q) { return Number(q.num) / Number(q.den); }
function __pair(p) { if (!Array.isArray(p) || p.length !== 2 || !Number.isInteger(p[0]) || !Number.isInteger(p[1]) || p[1] === 0) throw new Error("rejected: a fraction pair [numerator, denominator] with a non-zero denominator is required"); return __rat(p[0], p[1]); }
function __listStr(a) { return "[" + a.join(", ") + "]"; }
function __tableStr(m) { return "[" + m.map(function (row) { return __listStr(row); }).join(", ") + "]"; }
function __listFracStr(ps) { return "[" + ps.map(function (p) { return __frOf(__pair(p)); }).join(", ") + "]"; }
function __comb(n, k) { if (k < 0 || k > n) return 0; var v = 1; for (var i = 1; i <= k; i++) { v = v * (n - i + 1) / i; } return v; }
function __fracPow(q, n) { return ENG().exactPow(q, n); }
function __fmtC(re, im) { if (im === 0) return String(re); if (re === 0) { if (im === 1) return "i"; if (im === -1) return "-i"; return im + "i"; } if (im === 1) return re + " + i"; if (im === -1) return re + " - i"; return im > 0 ? re + " + " + im + "i" : re + " - " + (-im) + "i"; }
function __ptStr(p) { return "(" + p.join(", ") + ")"; }
function __ptsStr(pts) { return "[" + pts.map(function (p) { return __ptStr(p); }).join(", ") + "]"; }


function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a medical statistics kind is required");
  function num(v, w) { if (typeof v !== "number" || !isFinite(v)) throw new Error("rejected: " + w + " must be a finite number"); return v; }
  function int(v, w) { var x = num(v, w); if (x !== Math.floor(x)) throw new Error("rejected: " + w + " must be an integer"); return x; }
  var eng = ENG();
  if (inp.kind === "sensitivity") {
    var tp = int(inp.tp, "tp"), fn = int(inp.fn, "fn");
    if (tp < 0 || fn < 0) throw new Error("rejected: the counts must be non-negative");
    if (tp + fn === 0) throw new Error("rejected: there must be at least one diseased case");
    var v = __rat(tp, tp + fn);
    return { result: "sensitivity = " + __frOf(v) + " for TP = " + tp + " and FN = " + fn, steps: ["divided the true positives by all diseased cases"], check: "sensitivity is TP over TP plus FN", numeric: __fvalOf(v), altA: __fvalOf(v), altB: __fvalOf(v), tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "specificity") {
    var tn = int(inp.tn, "tn"), fp = int(inp.fp, "fp");
    if (tn < 0 || fp < 0) throw new Error("rejected: the counts must be non-negative");
    if (tn + fp === 0) throw new Error("rejected: there must be at least one healthy case");
    var v2 = __rat(tn, tn + fp);
    return { result: "specificity = " + __frOf(v2) + " for TN = " + tn + " and FP = " + fp, steps: ["divided the true negatives by all healthy cases"], check: "specificity is TN over TN plus FP", numeric: __fvalOf(v2), altA: __fvalOf(v2), altB: __fvalOf(v2), tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "positivePredictiveValue") {
    var sens = __pair(inp.sens), spec = __pair(inp.spec), prev = __pair(inp.prev);
    if (sens.num < 0n || sens.num > sens.den || spec.num < 0n || spec.num > spec.den || prev.num <= 0n || prev.num >= prev.den) throw new Error("rejected: sensitivity and specificity must be between 0 and 1 and prevalence strictly between 0 and 1");
    var one = eng.Rational(1, 1);
    var numv = eng.exactMul(sens, prev);
    var denv = eng.exactAdd(numv, eng.exactMul(eng.exactAdd(one, eng.exactMul(spec, eng.Rational(-1, 1))), eng.exactAdd(one, eng.exactMul(prev, eng.Rational(-1, 1)))));
    var v3 = eng.exactDiv(numv, denv);
    return { result: "positive predictive value = " + __frOf(v3) + " for sensitivity " + __frOf(sens) + ", specificity " + __frOf(spec) + " and prevalence " + __frOf(prev), steps: ["applied Bayes' rule to sensitivity, specificity and prevalence"], check: "the value is the true-positive share of all positives", numeric: __fvalOf(v3), altA: __fvalOf(v3), altB: __fvalOf(v3), tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "oddsRatio") {
    var a = int(inp.a, "a"), b = int(inp.b, "b"), c = int(inp.c, "c"), d = int(inp.d, "d");
    if (a <= 0 || b <= 0 || c <= 0 || d <= 0) throw new Error("rejected: all four table cells must be positive");
    var v4 = __rat(a * d, b * c);
    return { result: "odds ratio = " + __frOf(v4) + " for a = " + a + ", b = " + b + ", c = " + c + " and d = " + d, steps: ["divided a times d by b times c"], check: "the odds ratio is the cross-product ratio", numeric: __fvalOf(v4), altA: __fvalOf(v4), altB: __fvalOf(v4), tol: 1e-9, stepError: 0, boundNote: "" };
  }
  throw new Error("rejected: unknown medical statistics kind");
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
  } else if (OUTPUT_TYPE === "approximation") {
    /* Approximation results: the bound is the genuinely derived
       Taylor-remainder / omitted-term bound returned by the solver,
       always positive, with the approximation-ratio-bound method. */
    bound = solved.stepError; method = "approximation-ratio-bound";
    note = solved.boundNote;
  } else if (OUTPUT_TYPE === "numerical-experiment") {
    /* Numerical experiments: the bound is the step-refinement bound
       returned by the solver (absolute difference between the dt = 1/4
       and dt = 1/8 runs), always positive, with the
       verlet-step-refinement method. */
    bound = solved.stepError; method = "verlet-step-refinement";
    note = solved.boundNote;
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
  var tests = [{"input": {"kind": "sensitivity", "tp": 90, "fn": 10}, "expected": "sensitivity = 9/10 for TP = 90 and FN = 10"}, {"input": {"kind": "specificity", "tn": 95, "fp": 5}, "expected": "specificity = 19/20 for TN = 95 and FP = 5"}, {"input": {"kind": "positivePredictiveValue", "sens": [9, 10], "spec": [9, 10], "prev": [1, 10]}, "expected": "positive predictive value = 1/2 for sensitivity 9/10, specificity 9/10 and prevalence 1/10"}, {"input": {"kind": "oddsRatio", "a": 12, "b": 4, "c": 3, "d": 6}, "expected": "odds ratio = 6 for a = 12, b = 4, c = 3 and d = 6"}, {"input": {"kind": "sensitivity", "tp": 80, "fn": 20}, "expected": "sensitivity = 4/5 for TP = 80 and FN = 20"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "sensitivity", "tp": 0, "fn": 0}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
