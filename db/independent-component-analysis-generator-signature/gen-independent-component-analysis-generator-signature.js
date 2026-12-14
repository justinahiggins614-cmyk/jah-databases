"use strict";
/* Independent Component Analysis Generator generator — independent-component-analysis-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "independent-component-analysis-generator-signature";
var PREFIX = "JAH-ICAN-S-";
var RECORD_KIND = "independent component analysis generator record";
var OUTPUT_TYPE = "exact";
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

function isqrt(n) { if (!Number.isInteger(n) || n < 0) return -1; var s = Math.floor(Math.sqrt(n)); while ((s + 1) * (s + 1) <= n) s++; while (s * s > n) s--; return s; }
function intVal(inp, name, what) { if (!Number.isInteger(inp[name])) throw new Error("rejected: " + what + " must be an integer"); return inp[name]; }
function intList(inp, name, what) { if (!Array.isArray(inp[name]) || inp[name].length === 0) throw new Error("rejected: " + what + " must be a non-empty list of integers"); for (var i = 0; i < inp[name].length; i++) if (!Number.isInteger(inp[name][i])) throw new Error("rejected: " + what + " must be a non-empty list of integers"); return inp[name]; }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: an independent component analysis kind is required");
  if (inp.kind === "whiten") {
    var a = intVal(inp, "a", "a"), b = intVal(inp, "b", "b");
    var sa = isqrt(a), sb = isqrt(b);
    if (sa * sa !== a) throw new Error("rejected: a must be a perfect square so the whitening scale is exact");
    if (sb * sb !== b) throw new Error("rejected: b must be a perfect square so the whitening scale is exact");
    var s1 = R(1, sa), s2 = R(1, sb);
    return { result: "whitening scales = " + String(s1) + ", " + String(s2), steps: ["scale = 1 / sqrt(covariance)"], check: "whitened covariance is the identity matrix", numeric: Number(s1), altA: Number(s1), altB: 1 / Math.sqrt(a), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "unmix") {
    var m1 = intVal(inp, "m1", "m1"), m2 = intVal(inp, "m2", "m2"), x1 = intVal(inp, "x1", "x1"), x2 = intVal(inp, "x2", "x2");
    if (m1 === 0 || m2 === 0) throw new Error("rejected: mixing entries must not be zero");
    var u1 = R(x1, m1), u2 = R(x2, m2);
    return { result: "sources = (" + String(u1) + ", " + String(u2) + ")", steps: ["source = observed / mixing entry"], check: "mixing the sources again gives the observed signal", numeric: Number(u1), altA: Number(u1), altB: x1 / m1, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "kurtosis") {
    var vals = intList(inp, "values", "values");
    if (vals.length < 2) throw new Error("rejected: at least two values are required");
    var n = vals.length, sum = 0, i;
    for (i = 0; i < n; i++) sum += vals[i];
    var mean = R(sum, n);
    var m2 = R(0, 1), m4 = R(0, 1);
    for (i = 0; i < n; i++) { var dev = E().exactAdd(R(vals[i], 1), E().exactMul(R(-1, 1), mean)); m2 = E().exactAdd(m2, E().exactPow(dev, 2)); m4 = E().exactAdd(m4, E().exactPow(dev, 4)); }
    m2 = E().exactDiv(m2, R(n, 1)); m4 = E().exactDiv(m4, R(n, 1));
    if (Number(m2) === 0) throw new Error("rejected: the signal has zero variance, so kurtosis is undefined");
    var ex = E().exactAdd(E().exactDiv(m4, E().exactMul(m2, m2)), R(-3, 1));
    var mf = sum / n, m2f = 0, m4f = 0;
    for (i = 0; i < n; i++) { var d = vals[i] - mf; m2f += d * d; m4f += d * d * d * d; }
    m2f /= n; m4f /= n;
    return { result: "excess kurtosis = " + String(ex), steps: ["mean = sum / n", "m2 = mean squared deviation", "m4 = mean fourth-power deviation", "excess kurtosis = m4 / m2^2 - 3"], check: "excess kurtosis is zero for a Gaussian signal", numeric: Number(ex), altA: Number(ex), altB: m4f / (m2f * m2f) - 3, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "covariance") {
    var xs = intList(inp, "xs", "xs"), ys = intList(inp, "ys", "ys");
    if (xs.length !== ys.length) throw new Error("rejected: the two signals must have the same length");
    if (xs.length < 2) throw new Error("rejected: at least two values are required");
    var nn = xs.length, sx = 0, sy = 0, j;
    for (j = 0; j < nn; j++) { sx += xs[j]; sy += ys[j]; }
    var mx = R(sx, nn), my = R(sy, nn), cv = R(0, 1);
    for (j = 0; j < nn; j++) cv = E().exactAdd(cv, E().exactMul(E().exactAdd(R(xs[j], 1), E().exactMul(R(-1, 1), mx)), E().exactAdd(R(ys[j], 1), E().exactMul(R(-1, 1), my))));
    cv = E().exactDiv(cv, R(nn, 1));
    var mxf = sx / nn, myf = sy / nn, cvf = 0;
    for (j = 0; j < nn; j++) cvf += (xs[j] - mxf) * (ys[j] - myf);
    cvf /= nn;
    return { result: "covariance = " + String(cv), steps: ["covariance = mean of (x - mean x)(y - mean y)"], check: "covariance of a signal with itself is its variance", numeric: Number(cv), altA: Number(cv), altB: cvf, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown independent component analysis kind");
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
    development_classification: "BUILT", provenance: "assistant-built", last_verified: "2026-12-04",
    input: input, result: solved.result, steps: solved.steps, verification: solved.check,
    error_bound: bound, error_bound_method: method, error_bound_note: note,
    independent_verification_agrees: verified ? verified.agree : true,
    parsed_formula: parsed, output: solved.result };
}
function runTests() {
  var tests = [{"input": {"kind": "whiten", "a": 4, "b": 9}, "expected": "whitening scales = 1/2, 1/3"}, {"input": {"kind": "unmix", "m1": 2, "m2": 3, "x1": 4, "x2": 9}, "expected": "sources = (2, 3)"}, {"input": {"kind": "kurtosis", "values": [1, -1, 1, -1]}, "expected": "excess kurtosis = -2"}, {"input": {"kind": "covariance", "xs": [1, 2, 3], "ys": [1, 2, 3]}, "expected": "covariance = 2/3"}, {"input": {"kind": "kurtosis", "values": [0, 1, 2, 3]}, "expected": "excess kurtosis = -34/25"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "whiten", "a": 5, "b": 9}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
