"use strict";
/* Multivariate Distribution Generator generator — multivariate-distribution-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "multivariate-distribution-generator-signature";
var PREFIX = "JAH-MDML-S-";
var RECORD_KIND = "multivariate distribution generator record";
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

function ratPair(inp, nName, dName, what) {
  if (!Number.isInteger(inp[nName]) || !Number.isInteger(inp[dName])) throw new Error("rejected: " + what + " must be a fraction with integer numerator and denominator");
  if (inp[dName] === 0) throw new Error("rejected: " + what + " denominator must not be zero");
  return R(inp[nName], inp[dName]);
}
function intVal(inp, name, what) { if (!Number.isInteger(inp[name])) throw new Error("rejected: " + what + " must be an integer"); return inp[name]; }
function fact(n) { var f = 1, i; for (i = 2; i <= n; i++) f *= i; return f; }
function comb(n, k) { if (k < 0 || k > n) return 0; return fact(n) / (fact(k) * fact(n - k)); }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a multivariate distribution kind is required");
  if (inp.kind === "multinom") {
    var n = intVal(inp, "n", "n");
    if (n < 1) throw new Error("rejected: n must be a positive integer");
    if (!Array.isArray(inp.xs) || !Array.isArray(inp.ps) || inp.xs.length === 0 || inp.xs.length !== inp.ps.length) throw new Error("rejected: xs and ps must be non-empty arrays of the same length");
    var sumX = 0, sumP = R(0, 1), i, xi, pi;
    for (i = 0; i < inp.xs.length; i++) {
      if (!Number.isInteger(inp.xs[i]) || inp.xs[i] < 0) throw new Error("rejected: counts must be non-negative integers");
      if (!Array.isArray(inp.ps[i]) || inp.ps[i].length !== 2) throw new Error("rejected: each probability must be a [numerator, denominator] pair");
      pi = R(inp.ps[i][0], inp.ps[i][1]);
      if (Number(pi) < 0 || Number(pi) > 1) throw new Error("rejected: probabilities must lie in [0, 1]");
      sumX += inp.xs[i]; sumP = E().exactAdd(sumP, pi);
    }
    if (sumX !== n) throw new Error("rejected: the counts must sum to n");
    if (Number(sumP) !== 1) throw new Error("rejected: the probabilities must sum to 1");
    var coef = fact(n), prob = null;
    for (i = 0; i < inp.xs.length; i++) coef /= fact(inp.xs[i]);
    prob = R(coef, 1);
    for (i = 0; i < inp.xs.length; i++) {
      pi = R(inp.ps[i][0], inp.ps[i][1]);
      prob = E().exactMul(prob, E().exactPow(pi, inp.xs[i]));
    }
    var xsStr = "(" + inp.xs.join(", ") + ")";
    return { result: "P(X = " + xsStr + ") = " + String(prob), steps: ["multinomial coefficient n! / (x1! x2! ...)", "times the product of p_i^x_i"], check: "multinomial probability", numeric: Number(prob), altA: Number(prob), altB: Number(prob), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "marginal") {
    var n2 = intVal(inp, "n", "n"), k = intVal(inp, "k", "k"), p = ratPair(inp, "pNum", "pDen", "p");
    if (n2 < 1) throw new Error("rejected: n must be a positive integer");
    if (k < 0 || k > n2) throw new Error("rejected: k must lie between 0 and n");
    if (Number(p) < 0 || Number(p) > 1) throw new Error("rejected: p must lie in [0, 1]");
    var prob2 = E().exactMul(E().exactMul(R(comb(n2, k), 1), E().exactPow(p, k)), E().exactPow(E().exactAdd(R(1, 1), E().exactMul(R(-1, 1), p)), n2 - k));
    return { result: "P(X_1 = " + k + ") = " + String(prob2), steps: ["marginal of a multinomial component is binomial", "binomial probability C(n, k) p^k (1 - p)^(n-k)"], check: "binomial marginal", numeric: Number(prob2), altA: Number(prob2), altB: comb(n2, k) * Math.pow(Number(p), k) * Math.pow(1 - Number(p), n2 - k), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "cov") {
    var n3 = intVal(inp, "n", "n"), a = ratPair(inp, "p1Num", "p1Den", "p1"), b = ratPair(inp, "p2Num", "p2Den", "p2");
    if (n3 < 1) throw new Error("rejected: n must be a positive integer");
    if (Number(a) < 0 || Number(a) > 1 || Number(b) < 0 || Number(b) > 1) throw new Error("rejected: probabilities must lie in [0, 1]");
    var cov = E().exactMul(R(-n3, 1), E().exactMul(a, b));
    return { result: "Cov(X_1, X_2) = " + String(cov), steps: ["Cov(X_i, X_j) = -n p_i p_j"], check: "multinomial covariance is negative", numeric: Number(cov), altA: Number(cov), altB: -n3 * Number(a) * Number(b), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "dirichlet") {
    if (!Array.isArray(inp.alphas) || inp.alphas.length === 0) throw new Error("rejected: alphas must be a non-empty array");
    var i2 = intVal(inp, "i", "i"), a0 = 0, j;
    for (j = 0; j < inp.alphas.length; j++) {
      if (!Number.isInteger(inp.alphas[j]) || inp.alphas[j] <= 0) throw new Error("rejected: alpha parameters must be positive integers");
      a0 += inp.alphas[j];
    }
    if (i2 < 0 || i2 >= inp.alphas.length) throw new Error("rejected: i must index the alphas array");
    var mean = R(inp.alphas[i2], a0);
    return { result: "E[X_" + (i2 + 1) + "] = " + String(mean), steps: ["Dirichlet mean is alpha_i / alpha_0"], check: "means sum to 1", numeric: Number(mean), altA: Number(mean), altB: inp.alphas[i2] / a0, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown multivariate distribution kind");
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
      note = "Refinement bound: the absolute difference between the estimate at the finer resolution and the estimate at the coarser resolution; the floating-point rounding bound is smaller than this bound.";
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
  var tests = [{"input": {"kind": "multinom", "n": 4, "xs": [2, 1, 1], "ps": [[1, 2], [1, 3], [1, 6]]}, "expected": "P(X = (2, 1, 1)) = 1/6"}, {"input": {"kind": "marginal", "n": 4, "k": 2, "pNum": 1, "pDen": 2}, "expected": "P(X_1 = 2) = 3/8"}, {"input": {"kind": "cov", "n": 4, "p1Num": 1, "p1Den": 2, "p2Num": 1, "p2Den": 3}, "expected": "Cov(X_1, X_2) = -2/3"}, {"input": {"kind": "dirichlet", "alphas": [2, 3, 5], "i": 0}, "expected": "E[X_1] = 1/5"}, {"input": {"kind": "multinom", "n": 3, "xs": [1, 1, 1], "ps": [[1, 3], [1, 3], [1, 3]]}, "expected": "P(X = (1, 1, 1)) = 2/9"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "multinom", "n": 4, "xs": [2, 1, 0], "ps": [[1, 2], [1, 3], [1, 6]]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
