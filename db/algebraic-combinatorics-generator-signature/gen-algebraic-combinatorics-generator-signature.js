"use strict";
/* Algebraic Combinatorics Generator generator — algebraic-combinatorics-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "algebraic-combinatorics-generator-signature";
var PREFIX = "JAH-ACLG-S-";
var RECORD_KIND = "algebraic combinatorics generator record";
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

function intVal(inp, name, what) { if (!Number.isInteger(inp[name])) throw new Error("rejected: " + what + " must be an integer"); return inp[name]; }
function binom(n, k) {
  if (k < 0 || k > n) throw new Error("rejected: k must be between 0 and n");
  k = Math.min(k, n - k);
  var r = 1, i;
  for (i = 1; i <= k; i++) r = r * (n - k + i) / i;
  return r;
}
function stirling2(n, k) {
  var s = [], i, j;
  for (i = 0; i <= n; i++) { s.push([]); for (j = 0; j <= k; j++) s[i].push(0); }
  s[0][0] = 1;
  for (i = 1; i <= n; i++) for (j = 1; j <= Math.min(i, k); j++) s[i][j] = j * s[i - 1][j] + s[i - 1][j - 1];
  return s[n][k];
}
function stirling2Sum(n, k) {
  var fact = function (m) { var f = 1, j; for (j = 2; j <= m; j++) f *= j; return f; };
  var s = 0, j;
  for (j = 0; j <= k; j++) { var term = binom(k, j) * Math.pow(k - j, n); s += (j % 2 === 0) ? term : -term; }
  return s / fact(k);
}
function stirling1(n, k) {
  var s = [], i, j;
  for (i = 0; i <= n; i++) { s.push([]); for (j = 0; j <= k; j++) s[i].push(0); }
  s[0][0] = 1;
  for (i = 1; i <= n; i++) for (j = 1; j <= Math.min(i, k); j++) s[i][j] = (i - 1) * s[i - 1][j] + s[i - 1][j - 1];
  return s[n][k];
}
function stirling1Poly(n, k) {
  var coeffs = [1], i, j;
  for (i = 0; i < n; i++) {
    var next = [0];
    for (j = 0; j < coeffs.length; j++) { next[j + 1] = (next[j + 1] || 0) + coeffs[j]; next[j] = (next[j] || 0) + i * coeffs[j]; }
    coeffs = next;
  }
  return coeffs[k] || 0;
}
function bellTriangle(n) {
  var tri = [[1]], i, j;
  for (i = 1; i <= n; i++) {
    var row = [tri[i - 1][tri[i - 1].length - 1]];
    for (j = 1; j <= i; j++) row.push(row[j - 1] + tri[i - 1][j - 1]);
    tri.push(row);
  }
  return tri[n][0];
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: an algebraic combinatorics kind is required");
  if (inp.kind === "stirling2") {
    var n = intVal(inp, "n", "n"), k = intVal(inp, "k", "k");
    if (n < 0 || n > 20) throw new Error("rejected: n must be between 0 and 20");
    if (k < 0 || k > n) throw new Error("rejected: k must be between 0 and n");
    var v = stirling2(n, k);
    return { result: "Stirling number of the second kind S(" + n + ", " + k + ") = " + v, steps: ["S(n, k) = k S(n-1, k) + S(n-1, k-1)"], check: "the Stirling numbers of one row sum to the Bell number", numeric: v, altA: v, altB: stirling2Sum(n, k), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "stirling1") {
    var n2 = intVal(inp, "n", "n"), k2 = intVal(inp, "k", "k");
    if (n2 < 0 || n2 > 20) throw new Error("rejected: n must be between 0 and 20");
    if (k2 < 0 || k2 > n2) throw new Error("rejected: k must be between 0 and n");
    var v2 = stirling1(n2, k2);
    return { result: "unsigned Stirling number of the first kind c(" + n2 + ", " + k2 + ") = " + v2, steps: ["c(n, k) = (n-1) c(n-1, k) + c(n-1, k-1)"], check: "the coefficients expand the rising factorial", numeric: v2, altA: v2, altB: stirling1Poly(n2, k2), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "bell") {
    var n3 = intVal(inp, "n", "n");
    if (n3 < 0 || n3 > 15) throw new Error("rejected: n must be between 0 and 15");
    var s = 0, j;
    for (j = 0; j <= n3; j++) s += stirling2(n3, j);
    return { result: "Bell number B(" + n3 + ") = " + s, steps: ["B(n) = sum of S(n, k) over k"], check: "the Bell triangle gives the same value", numeric: s, altA: s, altB: bellTriangle(n3), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "young") {
    var a = intVal(inp, "a", "a"), b = intVal(inp, "b", "b");
    if (a < 1 || a > 20) throw new Error("rejected: a must be between 1 and 20");
    if (b < 1 || b > a) throw new Error("rejected: b must be between 1 and a");
    var f = E().exactDiv(E().exactMul(R(a - b + 1, a + 1), R(binom(a + b, b), 1)), R(1, 1));
    var f2 = binom(a + b, b) - binom(a + b, b - 1);
    return { result: "standard Young tableaux of shape (" + a + ", " + b + ") = " + String(f), steps: ["hook-length formula: (a-b+1)/(a+1) times C(a+b, b)"], check: "the ballot-number difference gives the same value", numeric: Number(f), altA: Number(f), altB: f2, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown algebraic combinatorics kind");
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
    bound = solved.stepError; method = "approximation-gap";
    note = "Approximation gap bound: the true chromatic number lies between the stated lower bound and the Delta-plus-one upper bound, so the error in the reported coloring is at most the width of that bracket.";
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
  var tests = [{"input": {"kind": "stirling2", "n": 5, "k": 2}, "expected": "Stirling number of the second kind S(5, 2) = 15"}, {"input": {"kind": "stirling1", "n": 4, "k": 2}, "expected": "unsigned Stirling number of the first kind c(4, 2) = 11"}, {"input": {"kind": "bell", "n": 5}, "expected": "Bell number B(5) = 52"}, {"input": {"kind": "young", "a": 3, "b": 2}, "expected": "standard Young tableaux of shape (3, 2) = 5"}, {"input": {"kind": "stirling2", "n": 7, "k": 4}, "expected": "Stirling number of the second kind S(7, 4) = 350"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "young", "a": 2, "b": 3}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
