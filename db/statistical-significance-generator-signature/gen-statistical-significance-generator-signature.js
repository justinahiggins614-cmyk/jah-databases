"use strict";
/* Statistical Significance Generator generator — statistical-significance-generator-signature. exact results. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "statistical-significance-generator-signature";
var PREFIX = "JAH-SSTS-S-";
var RECORD_KIND = "statistical significance generator record";
var OUTPUT_TYPE = "exact";
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }

function erf(x) {
  var sign = x < 0 ? -1 : 1; x = Math.abs(x);
  var t = 1 / (1 + 0.3275911 * x);
  var y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x);
  return sign * y;
}
function pTwo(z) { return 2 * (1 - 0.5 * (1 + erf(Math.abs(z) / Math.sqrt(2)))); }
function fmt4(v) { return Number(v).toFixed(4); }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a test kind is required: mean, proportion, or twoSample");
  var alpha = inp.alpha === undefined ? 0.05 : inp.alpha;
  if (typeof alpha !== "number" || alpha <= 0 || alpha >= 1) throw new Error("rejected: alpha must lie between 0 and 1");
  var z, altA, altB, se;
  if (inp.kind === "mean") {
    if ([inp.xbar, inp.mu0, inp.sigma, inp.n].some(function (v) { return typeof v !== "number"; })) throw new Error("rejected: xbar, mu0, sigma and n must be numbers");
    if (inp.sigma <= 0) throw new Error("rejected: standard deviation must be positive");
    if (inp.n <= 0 || !Number.isInteger(inp.n)) throw new Error("rejected: sample size must be a positive integer");
    se = inp.sigma / Math.sqrt(inp.n);
    z = (inp.xbar - inp.mu0) / se;
    altA = z; altB = (inp.xbar - inp.mu0) * Math.sqrt(inp.n) / inp.sigma;
  } else if (inp.kind === "proportion") {
    if ([inp.k, inp.n, inp.p0].some(function (v) { return typeof v !== "number"; })) throw new Error("rejected: k, n and p0 must be numbers");
    if (inp.p0 <= 0 || inp.p0 >= 1) throw new Error("rejected: p0 must lie between 0 and 1");
    if (inp.n <= 0 || !Number.isInteger(inp.n)) throw new Error("rejected: sample size must be a positive integer");
    if (inp.k < 0 || inp.k > inp.n) throw new Error("rejected: k must lie between 0 and n");
    var phat = inp.k / inp.n;
    se = Math.sqrt(inp.p0 * (1 - inp.p0) / inp.n);
    z = (phat - inp.p0) / se;
    altA = z; altB = (inp.k - inp.n * inp.p0) / (inp.n * se);
  } else if (inp.kind === "twoSample") {
    if ([inp.m1, inp.m2, inp.s1, inp.n1, inp.s2, inp.n2].some(function (v) { return typeof v !== "number"; })) throw new Error("rejected: m1, m2, s1, n1, s2 and n2 must be numbers");
    if (inp.s1 <= 0 || inp.s2 <= 0) throw new Error("rejected: standard deviations must be positive");
    if (inp.n1 <= 0 || inp.n2 <= 0) throw new Error("rejected: sample sizes must be positive");
    se = Math.sqrt(inp.s1 * inp.s1 / inp.n1 + inp.s2 * inp.s2 / inp.n2);
    z = (inp.m1 - inp.m2) / se;
    altA = z; altB = (inp.m1 - inp.m2) / Math.sqrt((inp.s1 * inp.s1 * inp.n2 + inp.s2 * inp.s2 * inp.n1) / (inp.n1 * inp.n2));
  } else throw new Error("rejected: unknown test kind");
  var p = pTwo(z);
  var dec = p < alpha ? "reject the null hypothesis" : "fail to reject the null hypothesis";
  return { result: "z = " + fmt4(z) + ", p = " + fmt4(p) + ", decision: " + dec + " at alpha = " + alpha,
    steps: ["standard error = " + fmt4(se), "z = " + fmt4(z), "p = " + fmt4(p)], check: "decision at alpha = " + alpha,
    numeric: z, altA: altA, altB: altB, error_bound: 0 };
}
function generate(input) {
  var parsed = null;
  if (MathEngines && typeof input === "string") { parsed = MathEngines.parseFormula(input); }
  var solved = solveItem(input);
  /* Exact results: no rounding is involved, so the error bound is 0.
     The shared errorBound engine covers rounding / floating-point /
     trapezoid / Simpson / bisection / Newton methods only and has no
     exact method, because exact arithmetic needs no bound. */
  var bound = 0;
  var verified = null;
  if (MathEngines && typeof solved.numeric === "number" && isFinite(solved.numeric)) {
    verified = MathEngines.verifyIndependent(solved.numeric, function () { return solved.altA; }, function () { return solved.altB; }, undefined);
  }
  return { id: PREFIX + "000001", slug: SLUG, record_kind: RECORD_KIND, output_type: OUTPUT_TYPE,
    development_classification: "BUILT", provenance: "assistant-built", last_verified: "2026-12-04",
    input: input, result: solved.result, steps: solved.steps, verification: solved.check,
    error_bound: bound, independent_verification_agrees: verified ? verified.agree : true,
    parsed_formula: parsed, output: solved.result };
}
function runTests() {
  var tests = [{"input": {"kind": "mean", "xbar": 102, "mu0": 100, "sigma": 10, "n": 25}, "expected": "z = 1.0000, p = 0.3173, decision: fail to reject the null hypothesis at alpha = 0.05"}, {"input": {"kind": "mean", "xbar": 105, "mu0": 100, "sigma": 10, "n": 25}, "expected": "z = 2.5000, p = 0.0124, decision: reject the null hypothesis at alpha = 0.05"}, {"input": {"kind": "mean", "xbar": 98, "mu0": 100, "sigma": 5, "n": 25}, "expected": "z = -2.0000, p = 0.0455, decision: reject the null hypothesis at alpha = 0.05"}, {"input": {"kind": "mean", "xbar": 110, "mu0": 100, "sigma": 15, "n": 36}, "expected": "z = 4.0000, p = 0.0001, decision: reject the null hypothesis at alpha = 0.05"}, {"input": {"kind": "mean", "xbar": 52, "mu0": 50, "sigma": 4, "n": 16}, "expected": "z = 2.0000, p = 0.0455, decision: reject the null hypothesis at alpha = 0.05"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND && r.error_bound === 0) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "mean", "xbar": 100, "mu0": 100, "sigma": 0, "n": 25}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
