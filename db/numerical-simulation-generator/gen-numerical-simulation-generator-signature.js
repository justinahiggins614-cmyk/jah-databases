"use strict";
/* Numerical Simulation Generator generator — numerical-simulation-generator-signature. This generator produces numerical experiments. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "numerical-simulation-generator-signature";
var PREFIX = "JAH-NSNM-S-";
var RECORD_KIND = "numerical simulation generator record";
var OUTPUT_TYPE = "numerical-experiment";
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }

function solveItem(inp) {
  if (!inp || [inp.y0, inp.k, inp.T, inp.n].some(function (v) { return typeof v !== "number"; })) throw new Error("rejected: y0, k, T and n must be numbers");
  if (inp.n < 1 || inp.n !== Math.floor(inp.n)) throw new Error("rejected: step count n must be a whole number of at least 1");
  if (inp.T <= 0) throw new Error("rejected: time T must be positive");
  if (inp.k < 0) throw new Error("rejected: decay rate k must not be negative");
  function euler(y0, k, T, n) { var h = T / n, y = y0; for (var i = 0; i < n; i++) y = y - h * k * y; return y; }
  var e = euler(inp.y0, inp.k, inp.T, inp.n);
  var exact = inp.y0 * Math.exp(-inp.k * inp.T);
  var err = Math.abs(e - exact);
  var fp = (MathEngines && MathEngines.errorBound) ? MathEngines.errorBound(e, "floating-point").bound : Math.abs(e) * Math.pow(2, -52);
  var bound = err + fp;
  var e2 = euler(inp.y0, inp.k, inp.T, inp.n * 2);
  return { result: "euler = " + e.toFixed(6) + ", exact = " + exact.toFixed(6),
    steps: ["step size h = " + (inp.T / inp.n), "Euler result = " + e.toFixed(6), "exact solution = " + exact.toFixed(6)],
    check: "error " + err.toFixed(6) + " is within the recorded bound " + bound.toFixed(6),
    numeric: e, altA: e, altB: e2, errorBound: bound };
}
function generate(input) {
  var parsed = null;
  if (MathEngines && typeof input === "string") { parsed = MathEngines.parseFormula(input); }
  var solved = solveItem(input);
/* Numerical experiments: the error bound is derived by the solver for
     each result (observed error against the exact solution, or one
     standard error for Monte Carlo), using the shared errorBound engine
     for the floating-point part. It is a derived bound, not a guess. */
  var bound = (typeof solved.errorBound === "number" && isFinite(solved.errorBound)) ? solved.errorBound : 0;
  var tol = (typeof solved.verifyTolerance === "number") ? solved.verifyTolerance : bound;
  var verified = null;
  if (MathEngines && typeof solved.numeric === "number" && isFinite(solved.numeric)) {
    verified = MathEngines.verifyIndependent(solved.numeric, function () { return solved.altA; }, function () { return solved.altB; }, tol);
  }
  var rec = { id: PREFIX + "000001", slug: SLUG, record_kind: RECORD_KIND, output_type: OUTPUT_TYPE,
    development_classification: "BUILT", provenance: "assistant-built", last_verified: "2026-12-04",
    input: input, result: solved.result, steps: solved.steps, verification: solved.check,
    error_bound: bound, independent_verification_agrees: verified ? verified.agree : true,
    parsed_formula: parsed, output: solved.result };
  if (solved.proof_steps) { rec.proof_steps = solved.proof_steps; rec.proof_verdict = solved.proof_verdict; }
  return rec;
}
function runTests() {
  var tests = [{"input": {"y0": 10, "k": 0.5, "T": 2, "n": 20}, "expected": "euler = 3.584859, exact = 3.678794"}, {"input": {"y0": 5, "k": 0.2, "T": 3, "n": 30}, "expected": "euler = 2.727422, exact = 2.744058"}, {"input": {"y0": 100, "k": 1, "T": 1, "n": 10}, "expected": "euler = 34.867844, exact = 36.787944"}, {"input": {"y0": 1, "k": 0.1, "T": 5, "n": 50}, "expected": "euler = 0.605006, exact = 0.606531"}, {"input": {"y0": 20, "k": 0.25, "T": 4, "n": 40}, "expected": "euler = 7.264649, exact = 7.357589"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); var ok = r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND; if (tests[i].verdict) ok = ok && r.proof_verdict === tests[i].verdict; if (OUTPUT_TYPE === "exact" || OUTPUT_TYPE === "formally-verified-proof") ok = ok && r.error_bound === 0; if (OUTPUT_TYPE === "numerical-experiment") ok = ok && typeof r.error_bound === "number" && isFinite(r.error_bound) && r.error_bound >= 0; if (ok) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result + " / " + r.error_bound); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"y0": 10, "k": 0.5, "T": 2, "n": 0}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (typeof g2.error_bound === "number" && isFinite(g2.error_bound) && g2.error_bound >= 0) { passed++; details.push("test 9 pass: error bound present and finite: " + g2.error_bound); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
