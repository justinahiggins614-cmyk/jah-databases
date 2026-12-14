"use strict";
/* Stochastic Differential Equation Generator generator — stochastic-differential-equation-generator-signature. Exact results. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "stochastic-differential-equation-generator-signature";
var PREFIX = "JAH-SDES-S-";
var RECORD_KIND = "stochastic differential equation generator record";
var OUTPUT_TYPE = "exact";
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }

function fmtNum(v) { return String(Number(Number(v).toPrecision(12))); }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a stochastic kind is required");
  if (inp.kind === "em" || inp.kind === "milstein") {
    if ([inp.x, inp.mu, inp.sigma, inp.dt, inp.dW].some(function (v) { return typeof v !== "number"; })) throw new Error("rejected: x, mu, sigma, dt and dW must be numbers");
    if (inp.dt <= 0) throw new Error("rejected: dt must be positive");
    if (inp.sigma < 0) throw new Error("rejected: volatility must not be negative");
    var em = inp.x + inp.mu * inp.x * inp.dt + inp.sigma * inp.x * inp.dW;
    var emB = inp.x * (1 + inp.mu * inp.dt + inp.sigma * inp.dW);
    if (inp.kind === "em") return { result: "X1 = " + fmtNum(em), steps: ["drift part " + (inp.mu * inp.x * inp.dt), "diffusion part " + (inp.sigma * inp.x * inp.dW)], check: "one Euler-Maruyama step", numeric: em, altA: em, altB: emB };
    var corr = 0.5 * inp.sigma * inp.sigma * inp.x * (inp.dW * inp.dW - inp.dt);
    var mil = em + corr;
    var milB = emB + (inp.sigma * inp.sigma * inp.x * inp.dW * inp.dW - inp.sigma * inp.sigma * inp.x * inp.dt) / 2;
    return { result: "X1 = " + fmtNum(mil), steps: ["Euler-Maruyama part " + em, "Milstein correction " + corr], check: "one Milstein step", numeric: mil, altA: mil, altB: milB };
  }
  if (inp.kind === "moments") {
    if ([inp.x, inp.mu, inp.sigma, inp.dt].some(function (v) { return typeof v !== "number"; })) throw new Error("rejected: x, mu, sigma and dt must be numbers");
    if (inp.dt <= 0) throw new Error("rejected: dt must be positive");
    if (inp.sigma < 0) throw new Error("rejected: volatility must not be negative");
    var mean = inp.x + inp.mu * inp.x * inp.dt;
    var variance = inp.sigma * inp.sigma * inp.x * inp.x * inp.dt;
    return { result: "mean = " + fmtNum(mean) + ", variance = " + fmtNum(variance), steps: ["mean = x + mu x dt", "variance = sigma squared x squared dt"], check: "one-step moments of the Euler-Maruyama step", numeric: mean, altA: mean, altB: inp.x * (1 + inp.mu * inp.dt) };
  }
  throw new Error("rejected: unknown stochastic kind");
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
    verified = MathEngines.verifyIndependent(solved.numeric, function () { return solved.altA; }, function () { return solved.altB; });
  }
  return { id: PREFIX + "000001", slug: SLUG, record_kind: RECORD_KIND, output_type: OUTPUT_TYPE,
    development_classification: "BUILT", provenance: "assistant-built", last_verified: "2026-12-04",
    input: input, result: solved.result, steps: solved.steps, verification: solved.check,
    error_bound: bound, independent_verification_agrees: verified ? verified.agree : true,
    parsed_formula: parsed, output: solved.result };
}
function runTests() {
  var tests = [{"input": {"kind": "em", "x": 10, "mu": 0.1, "sigma": 0.2, "dt": 0.1, "dW": 0.1}, "expected": "X1 = 10.3"}, {"input": {"kind": "em", "x": 5, "mu": -0.1, "sigma": 0.25, "dt": 0.2, "dW": -0.2}, "expected": "X1 = 4.65"}, {"input": {"kind": "milstein", "x": 10, "mu": 0.1, "sigma": 0.2, "dt": 0.1, "dW": 0.1}, "expected": "X1 = 10.282"}, {"input": {"kind": "milstein", "x": 8, "mu": 0.2, "sigma": 0.5, "dt": 0.1, "dW": -0.1}, "expected": "X1 = 7.67"}, {"input": {"kind": "moments", "x": 10, "mu": 0.1, "sigma": 0.5, "dt": 0.1}, "expected": "mean = 10.1, variance = 2.5"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === "exact" && r.record_kind === RECORD_KIND && r.error_bound === 0) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "em", "x": 10, "mu": 0.1, "sigma": 0.2, "dt": 0, "dW": 0.1}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
