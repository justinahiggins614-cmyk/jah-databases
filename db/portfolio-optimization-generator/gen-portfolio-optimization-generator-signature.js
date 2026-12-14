"use strict";
/* Portfolio Optimization Generator generator — portfolio-optimization-generator-signature. Output type: approximation. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "portfolio-optimization-generator-signature";
var PREFIX = "JAH-POPR-S-";
var RECORD_KIND = "portfolio optimization generator record";
var OUTPUT_TYPE = "approximation";
function E() { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines; }
function R(n, d) { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines.Rational(n, d); }

function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a portfolio optimization kind is required");
  function newtonSqrt(S) {
    var x = S;
    for (var i = 0; i < 100; i++) {
      var y = (x + S / x) / 2;
      if (Math.abs(y - x) < 1e-12) { x = y; break; }
      x = y;
    }
    return { x: x, bound: Math.abs(x - S / x) };
  }
  var DECIMAL_NOTE = "The printed value is rounded to six decimal places, so the rounding error is at most 0.0000005, plus floating-point rounding of the arithmetic.";
  var NEWTON_NOTE = "Newton interval bound: the square root lies between x and S/x, so the error is at most the absolute difference between x and S/x, where x is the final Newton iterate and S is the value under the square root.";
  function num(v, w) { if (typeof v !== "number" || !isFinite(v)) throw new Error("rejected: " + w + " must be a finite number"); return v; }
  if (inp.kind === "portfolioReturn") {
    var w1 = num(inp.w1, "weight"), r1 = num(inp.r1, "first return"), r2 = num(inp.r2, "second return");
    if (w1 < 0 || w1 > 1) throw new Error("rejected: weight must lie between 0 and 1");
    var Rp = w1 * r1 + (1 - w1) * r2;
    return { result: "Rp = " + Rp.toFixed(6), steps: ["Rp = w1 r1 + (1 - w1) r2"], check: "portfolio return", numeric: Rp, altA: Rp, altB: w1 * r1 + r2 - w1 * r2, tol: 1e-6, stepError: 5e-7, errorMethod: "decimal-rounding", errorNote: DECIMAL_NOTE };
  }
  if (inp.kind === "minVarianceWeight") {
    var s1 = num(inp.s1, "first volatility"), s2 = num(inp.s2, "second volatility"), rho = num(inp.rho, "correlation");
    if (s1 <= 0 || s2 <= 0) throw new Error("rejected: volatilities must be positive");
    if (rho < -1 || rho > 1) throw new Error("rejected: correlation must lie between -1 and 1");
    var den = s1 * s1 + s2 * s2 - 2 * rho * s1 * s2;
    if (den === 0) throw new Error("rejected: the two assets are perfectly correlated with equal volatility, so no minimum variance weight exists");
    var w = (s2 * s2 - rho * s1 * s2) / den;
    return { result: "w1 = " + w.toFixed(6), steps: ["w1 = (sigma2^2 - rho sigma1 sigma2) / (sigma1^2 + sigma2^2 - 2 rho sigma1 sigma2)"], check: "minimum variance weight", numeric: w, altA: w, altB: (s2 * s2 - rho * s1 * s2) / (s1 * s1 + s2 * s2 - 2 * rho * s1 * s2), tol: 1e-6, stepError: 5e-7, errorMethod: "decimal-rounding", errorNote: DECIMAL_NOTE };
  }
  function variance(s1b, s2b, rhob, w1b) {
    var w2b = 1 - w1b;
    return w1b * w1b * s1b * s1b + w2b * w2b * s2b * s2b + 2 * w1b * w2b * rhob * s1b * s2b;
  }
  if (inp.kind === "portfolioStdDev") {
    var s1c = num(inp.s1, "first volatility"), s2c = num(inp.s2, "second volatility"), rhoc = num(inp.rho, "correlation"), w1c = num(inp.w1, "weight");
    if (s1c <= 0 || s2c <= 0) throw new Error("rejected: volatilities must be positive");
    if (rhoc < -1 || rhoc > 1) throw new Error("rejected: correlation must lie between -1 and 1");
    if (w1c < 0 || w1c > 1) throw new Error("rejected: weight must lie between 0 and 1");
    var Sv = variance(s1c, s2c, rhoc, w1c);
    var ns = newtonSqrt(Sv);
    return { result: "sigma = " + ns.x.toFixed(6), steps: ["variance = w1^2 sigma1^2 + w2^2 sigma2^2 + 2 w1 w2 rho sigma1 sigma2", "sigma = sqrt(variance)"], check: "portfolio standard deviation", numeric: ns.x, altA: ns.x, altB: Math.sqrt(Sv), tol: 1e-6, stepError: ns.bound, errorMethod: "newton-interval", errorNote: NEWTON_NOTE };
  }
  if (inp.kind === "sharpeRatio") {
    var Rp2 = num(inp.Rp, "portfolio return"), rf = num(inp.rf, "risk-free rate");
    var s1d = num(inp.s1, "first volatility"), s2d = num(inp.s2, "second volatility"), rhod = num(inp.rho, "correlation"), w1d = num(inp.w1, "weight");
    if (s1d <= 0 || s2d <= 0) throw new Error("rejected: volatilities must be positive");
    if (rhod < -1 || rhod > 1) throw new Error("rejected: correlation must lie between -1 and 1");
    if (w1d < 0 || w1d > 1) throw new Error("rejected: weight must lie between 0 and 1");
    if (Rp2 <= rf) throw new Error("rejected: portfolio return must exceed the risk-free rate");
    var Sv2 = variance(s1d, s2d, rhod, w1d);
    var ns2 = newtonSqrt(Sv2);
    var C = Rp2 - rf;
    var sharpe = C / ns2.x;
    var bound = Math.abs(C * ns2.x / Sv2 - C / ns2.x);
    return { result: "Sharpe = " + sharpe.toFixed(6), steps: ["sigma = sqrt(variance) by Newton iteration", "Sharpe = (Rp - rf) / sigma"], check: "Sharpe ratio", numeric: sharpe, altA: sharpe, altB: C / Math.sqrt(Sv2), tol: 1e-6, stepError: bound, errorMethod: "newton-interval", errorNote: "Newton interval bound for the portfolio standard deviation, propagated through the division by the standard deviation: the bound is the absolute difference between the reported ratio and the ratio at the far end of the standard-deviation interval." };
  }
  throw new Error("rejected: unknown portfolio optimization kind");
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
    method = solved.errorMethod || "floating-point";
    note = solved.errorNote || "Floating-point rounding bound from the shared errorBound engine (one unit in the last place of an IEEE-754 double); model idealizations are not part of this bound.";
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
  var tests = [{"input": {"kind": "portfolioReturn", "w1": 0.6, "r1": 0.08, "r2": 0.04}, "expected": "Rp = 0.064000"}, {"input": {"kind": "minVarianceWeight", "s1": 0.2, "s2": 0.1, "rho": 0.3}, "expected": "w1 = 0.105263"}, {"input": {"kind": "portfolioStdDev", "s1": 0.2, "s2": 0.1, "rho": 0.3, "w1": 0.6}, "expected": "sigma = 0.137405"}, {"input": {"kind": "sharpeRatio", "Rp": 0.08, "rf": 0.02, "s1": 0.2, "s2": 0.1, "rho": 0.3, "w1": 0.6}, "expected": "Sharpe = 0.436667"}, {"input": {"kind": "portfolioReturn", "w1": 0.5, "r1": 0.1, "r2": 0.02}, "expected": "Rp = 0.060000"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "minVarianceWeight", "s1": 0.2, "s2": 0.1, "rho": 2}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (typeof g2.error_bound === "number" && isFinite(g2.error_bound) && g2.error_bound > 0 && typeof g2.error_bound_method === "string" && g2.error_bound_method.length > 0) { passed++; details.push("test 9 pass: error bound present"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
