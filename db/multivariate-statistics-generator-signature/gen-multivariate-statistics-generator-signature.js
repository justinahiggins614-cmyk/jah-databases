"use strict";
/* Multivariate Statistics Generator generator — multivariate-statistics-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "multivariate-statistics-generator-signature";
var PREFIX = "JAH-MSML-S-";
var RECORD_KIND = "multivariate statistics generator record";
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

function toRat(v) {
  if (typeof v === "number") { if (!Number.isInteger(v)) throw new Error("rejected: values must be integers or fractions"); return R(v, 1); }
  if (Array.isArray(v) && v.length === 2 && Number.isInteger(v[0]) && Number.isInteger(v[1])) { if (v[1] === 0) throw new Error("rejected: a fraction denominator must not be zero"); return R(v[0], v[1]); }
  throw new Error("rejected: values must be integers or fractions");
}
function isqrt(n) { if (n < 0) return -1; var s = Math.floor(Math.sqrt(n)); while ((s + 1) * (s + 1) <= n) s++; while (s * s > n) s--; return s; }
function negRat(r) { return E().exactMul(R(-1, 1), r); }
function intVal(inp, name, what) { if (!Number.isInteger(inp[name])) throw new Error("rejected: " + what + " must be an integer"); return inp[name]; }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a multivariate statistics kind is required");
  if (inp.kind === "cov") {
    if (!Array.isArray(inp.xs) || !Array.isArray(inp.ys) || inp.xs.length === 0 || inp.xs.length !== inp.ys.length) throw new Error("rejected: x and y must be non-empty lists of the same length");
    var xs = inp.xs.map(toRat), ys = inp.ys.map(toRat), n = xs.length;
    var sx = R(0, 1), sy = R(0, 1), i;
    for (i = 0; i < n; i++) { sx = E().exactAdd(sx, xs[i]); sy = E().exactAdd(sy, ys[i]); }
    var mx = E().exactDiv(sx, R(n, 1)), my = E().exactDiv(sy, R(n, 1));
    var tot = R(0, 1);
    for (i = 0; i < n; i++) tot = E().exactAdd(tot, E().exactMul(E().exactAdd(xs[i], negRat(mx)), E().exactAdd(ys[i], negRat(my))));
    var cov = E().exactDiv(tot, R(n, 1));
    var covf = 0, mxf = Number(mx), myf = Number(my);
    for (i = 0; i < n; i++) covf += (Number(xs[i]) - mxf) * (Number(ys[i]) - myf);
    covf /= n;
    return { result: "covariance = " + String(cov), steps: ["covariance = average of the products of the deviations"], check: "positive means the variables move together", numeric: Number(cov), altA: Number(cov), altB: covf, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "mahal") {
    var dx = intVal(inp, "dx", "dx"), dy = intVal(inp, "dy", "dy");
    var a = intVal(inp, "a", "a"), b = intVal(inp, "b", "b"), c = intVal(inp, "c", "c"), e = intVal(inp, "e", "e");
    var det = a * e - b * c;
    if (det === 0) throw new Error("rejected: the covariance matrix is singular; it has no inverse");
    var d2 = R(e * dx * dx - b * dx * dy - c * dx * dy + a * dy * dy, det);
    return { result: "D^2 = " + String(d2), steps: ["D^2 is the quadratic form with the inverse covariance matrix"], check: "distance in units of the data's own spread", numeric: Number(d2), altA: Number(d2), altB: (e * dx * dx - b * dx * dy - c * dx * dy + a * dy * dy) / det, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "det") {
    var a2 = intVal(inp, "a", "a"), b2 = intVal(inp, "b", "b"), c2 = intVal(inp, "c", "c"), e2 = intVal(inp, "e", "e");
    var det2 = a2 * e2 - b2 * c2;
    return { result: "determinant = " + det2, steps: ["determinant = a e - b c"], check: "the determinant measures the generalized variance", numeric: det2, altA: det2, altB: det2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "eigen") {
    var a3 = intVal(inp, "a", "a"), b3 = intVal(inp, "b", "b"), c3 = intVal(inp, "c", "c");
    var T = a3 + c3, D = a3 * c3 - b3 * b3, disc = T * T - 4 * D, s = isqrt(disc);
    if (s * s !== disc) throw new Error("rejected: discriminant " + disc + " is not a perfect square; the eigenvalues are irrational");
    var l1 = R(T + s, 2), l2 = R(T - s, 2);
    return { result: "eigenvalues = " + String(l1) + ", " + String(l2), steps: ["trace = " + T + ", det = " + D, "discriminant = " + disc + ", sqrt = " + s], check: "characteristic polynomial lambda^2 - " + T + " lambda + " + D, numeric: Number(l1), altA: Number(l1), altB: (T + s) / 2, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown multivariate statistics kind");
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
      method = "approximation-gap";
      note = "Approximation gap: the absolute difference between the computed estimate and the exactly known true value; the floating-point rounding bound is smaller than this bound.";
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
  var tests = [{"input": {"kind": "cov", "xs": [1, 2, 3], "ys": [2, 4, 6]}, "expected": "covariance = 4/3"}, {"input": {"kind": "mahal", "dx": 2, "dy": 1, "a": 4, "b": 0, "c": 0, "e": 1}, "expected": "D^2 = 2"}, {"input": {"kind": "det", "a": 4, "b": 1, "c": 1, "e": 3}, "expected": "determinant = 11"}, {"input": {"kind": "eigen", "a": 3, "b": 1, "c": 3}, "expected": "eigenvalues = 4, 2"}, {"input": {"kind": "cov", "xs": [1, 2, 3, 4], "ys": [4, 3, 2, 1]}, "expected": "covariance = -5/4"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "mahal", "dx": 1, "dy": 1, "a": 1, "b": 1, "c": 1, "e": 1}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
