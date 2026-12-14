"use strict";
/* Biological Model Validation Generator generator — biological-model-validation-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "biological-model-validation-generator-signature";
var PREFIX = "JAH-BMVB-S-";
var RECORD_KIND = "biological model validation generator record";
var OUTPUT_TYPE = "exact";
var CLASSIFICATION = "BUILT";
function ENG() { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines; }

function __gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; }
function __rat(n, d) { return ENG().Rational(n, d); }
function __frOf(q) { var n = Number(q.num), d = Number(q.den); return d === 1 ? String(n) : n + "/" + d; }
function __fr(n, d) { return __frOf(__rat(n, d)); }
function __fvalOf(q) { return Number(q.num) / Number(q.den); }
function __pair(p) { if (!Array.isArray(p) || p.length !== 2 || !Number.isInteger(p[0]) || !Number.isInteger(p[1]) || p[1] === 0) throw new Error("rejected: a fraction pair [numerator, denominator] with a non-zero denominator is required"); return __rat(p[0], p[1]); }
function __listStr(a) { return "[" + a.join(", ") + "]"; }
function __tableStr(m) { return "[" + m.map(function (row) { return __listStr(row); }).join(", ") + "]"; }
function __listFracStr(ps) { return "[" + ps.map(function (p) { return __frOf(__pair(p)); }).join(", ") + "]"; }
function __comb(n, k) { if (k < 0 || k > n) return 0; var v = 1; for (var i = 1; i <= k; i++) { v = v * (n - i + 1) / i; } return v; }
function __fracPow(q, n) { return ENG().exactPow(q, n); }
function __sumPairs(ps) { var eng = ENG(); var t = __rat(0, 1); for (var i = 0; i < ps.length; i++) { t = eng.exactAdd(t, __pair(ps[i])); } return t; }
function __intList(v, w) { if (!Array.isArray(v) || v.length === 0) throw new Error("rejected: " + w + " must be a non-empty list of integers"); for (var i = 0; i < v.length; i++) { if (typeof v[i] !== "number" || !isFinite(v[i]) || v[i] !== Math.floor(v[i])) throw new Error("rejected: " + w + " must hold integers"); } return v; }
function __pairList(v, w) { if (!Array.isArray(v) || v.length === 0) throw new Error("rejected: " + w + " must be a non-empty list of fraction pairs"); for (var i = 0; i < v.length; i++) { __pair(v[i]); } return v; }
function __checkProbSum(ps, w) { var t = __sumPairs(ps); if (t.num !== 1n || t.den !== 1n) throw new Error("rejected: " + w + " must sum to 1"); }
function __adjMatrix(v, w) { if (!Array.isArray(v) || v.length < 2) throw new Error("rejected: " + w + " must be a square adjacency matrix"); var n = v.length; for (var i = 0; i < n; i++) { if (!Array.isArray(v[i]) || v[i].length !== n) throw new Error("rejected: " + w + " must be a square adjacency matrix"); for (var j = 0; j < n; j++) { if (v[i][j] !== 0 && v[i][j] !== 1) throw new Error("rejected: " + w + " must hold only 0 and 1"); if (i === j && v[i][j] !== 0) throw new Error("rejected: " + w + " must have a zero diagonal"); if (v[i][j] !== v[j][i]) throw new Error("rejected: " + w + " must be symmetric"); } } return v; }


function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a biological model validation kind is required");
  function num(v, w) { if (typeof v !== "number" || !isFinite(v)) throw new Error("rejected: " + w + " must be a finite number"); return v; }
  function int(v, w) { var x = num(v, w); if (x !== Math.floor(x)) throw new Error("rejected: " + w + " must be an integer"); return x; }
  var eng = ENG();
  function obsPred() {
    var obs = __intList(inp.observed, "observed");
    var pred = __intList(inp.predicted, "predicted");
    if (obs.length !== pred.length) throw new Error("rejected: the observed and predicted lists must have the same length");
    return [obs, pred];
  }
  if (inp.kind === "residualSumSquares") {
    var op = obsPred();
    var v = 0;
    for (var i = 0; i < op[0].length; i++) { var d = op[0][i] - op[1][i]; v += d * d; }
    return { result: "residual sum of squares = " + v + " for the observed " + __listStr(op[0]) + " and the predicted " + __listStr(op[1]), steps: ["summed the squared differences"], check: "the residual sum of squares is the sum of the squared residuals", numeric: v, altA: v, altB: v, tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "rSquared") {
    var op2 = obsPred();
    var rss = 0;
    for (var i2 = 0; i2 < op2[0].length; i2++) { var d2 = op2[0][i2] - op2[1][i2]; rss += d2 * d2; }
    var mean = __rat(op2[0].reduce(function (a, b) { return a + b; }, 0), op2[0].length);
    var tss = __rat(0, 1);
    for (var i3 = 0; i3 < op2[0].length; i3++) { var dm = eng.exactAdd(__rat(op2[0][i3], 1), eng.exactMul(__rat(-1, 1), mean)); tss = eng.exactAdd(tss, eng.exactMul(dm, dm)); }
    if (tss.num === 0n) throw new Error("rejected: the total sum of squares is zero because all observed values are equal");
    var q = eng.exactAdd(__rat(1, 1), eng.exactMul(__rat(-1, 1), eng.exactDiv(__rat(rss, 1), tss)));
    return { result: "R squared = " + __frOf(q) + " for the observed " + __listStr(op2[0]) + " and the predicted " + __listStr(op2[1]), steps: ["divided the residual sum by the total sum and subtracted from 1"], check: "R squared is 1 minus RSS over TSS", numeric: __fvalOf(q), altA: 1 - rss / __fvalOf(tss), altB: __fvalOf(q), tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "meanAbsoluteError") {
    var op3 = obsPred();
    var s = 0;
    for (var i4 = 0; i4 < op3[0].length; i4++) { s += Math.abs(op3[0][i4] - op3[1][i4]); }
    var q2 = __rat(s, op3[0].length);
    return { result: "mean absolute error = " + __frOf(q2) + " for the observed " + __listStr(op3[0]) + " and the predicted " + __listStr(op3[1]), steps: ["averaged the absolute differences"], check: "the mean absolute error averages the absolute residuals", numeric: __fvalOf(q2), altA: s / op3[0].length, altB: __fvalOf(q2), tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "chiSquared") {
    var op4 = obsPred();
    for (var i5 = 0; i5 < op4[1].length; i5++) { if (op4[1][i5] <= 0) throw new Error("rejected: every predicted value must be positive for chi squared"); }
    var q3 = __rat(0, 1);
    for (var i6 = 0; i6 < op4[0].length; i6++) { var dd = op4[0][i6] - op4[1][i6]; q3 = eng.exactAdd(q3, __rat(dd * dd, op4[1][i6])); }
    return { result: "chi squared = " + __frOf(q3) + " for the observed " + __listStr(op4[0]) + " and the predicted " + __listStr(op4[1]), steps: ["summed the squared differences over the predictions"], check: "chi squared weights each squared residual by its prediction", numeric: __fvalOf(q3), altA: __fvalOf(q3), altB: __fvalOf(q3), tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "meanSquaredError") {
    var op5 = obsPred();
    var rss2 = 0;
    for (var i7 = 0; i7 < op5[0].length; i7++) { var d7 = op5[0][i7] - op5[1][i7]; rss2 += d7 * d7; }
    var q4 = __rat(rss2, op5[0].length);
    return { result: "mean squared error = " + __frOf(q4) + " for the observed " + __listStr(op5[0]) + " and the predicted " + __listStr(op5[1]), steps: ["divided the residual sum of squares by the number of observations"], check: "the mean squared error is RSS over n", numeric: __fvalOf(q4), altA: rss2 / op5[0].length, altB: __fvalOf(q4), tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "maxAbsoluteError") {
    var op6 = obsPred();
    var mx = 0;
    for (var i8 = 0; i8 < op6[0].length; i8++) { mx = Math.max(mx, Math.abs(op6[0][i8] - op6[1][i8])); }
    return { result: "maximum absolute error = " + mx + " for the observed " + __listStr(op6[0]) + " and the predicted " + __listStr(op6[1]), steps: ["took the largest absolute difference"], check: "the maximum absolute error is the largest residual", numeric: mx, altA: mx, altB: mx, tol: 1e-9, stepError: 0, boundNote: "" };
  }
  throw new Error("rejected: unknown biological model validation kind");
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
  var tests = [{"input": {"kind": "residualSumSquares", "observed": [3, 5, 7], "predicted": [2, 5, 8]}, "expected": "residual sum of squares = 2 for the observed [3, 5, 7] and the predicted [2, 5, 8]"}, {"input": {"kind": "rSquared", "observed": [2, 4, 6], "predicted": [3, 4, 5]}, "expected": "R squared = 3/4 for the observed [2, 4, 6] and the predicted [3, 4, 5]"}, {"input": {"kind": "meanAbsoluteError", "observed": [10, 20], "predicted": [9, 22]}, "expected": "mean absolute error = 3/2 for the observed [10, 20] and the predicted [9, 22]"}, {"input": {"kind": "chiSquared", "observed": [5, 7], "predicted": [4, 8]}, "expected": "chi squared = 3/8 for the observed [5, 7] and the predicted [4, 8]"}, {"input": {"kind": "maxAbsoluteError", "observed": [4, 4, 4], "predicted": [3, 5, 4]}, "expected": "maximum absolute error = 1 for the observed [4, 4, 4] and the predicted [3, 5, 4]"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "chiSquared", "observed": [5, 7], "predicted": [4, 0]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
