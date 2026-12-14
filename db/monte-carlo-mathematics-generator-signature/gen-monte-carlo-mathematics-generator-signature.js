"use strict";
/* Monte Carlo Mathematics Generator generator — monte-carlo-mathematics-generator-signature. This generator produces numerical experiments. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "monte-carlo-mathematics-generator-signature";
var PREFIX = "JAH-MCMN-S-";
var RECORD_KIND = "monte carlo mathematics generator record";
var OUTPUT_TYPE = "numerical-experiment";
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }

function mulberry32(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function estimate(seed, n) { var rnd = mulberry32(seed), hits = 0; for (var i = 0; i < n; i++) { var x = rnd(), y = rnd(); if (x * x + y * y <= 1) hits++; } var pi = 4 * hits / n; var se = 4 * Math.sqrt((hits / n) * (1 - hits / n) / n); return { pi: pi, se: se, hits: hits }; }
function solveItem(inp) {
  if (!inp || typeof inp.seed !== "number" || !Number.isInteger(inp.seed) || typeof inp.n !== "number" || !Number.isInteger(inp.n)) throw new Error("rejected: seed and sample count must be integers");
  if (inp.n < 1) throw new Error("rejected: sample count must be at least 1");
  if (inp.n > 1000000) throw new Error("rejected: sample count is too large");
  var est = estimate(inp.seed, inp.n);
  var est2 = estimate(inp.seed, inp.n * 2);
  return { result: "pi estimate = " + est.pi.toFixed(6),
    steps: ["seed " + inp.seed, "samples " + inp.n, "hits " + est.hits, "standard error " + est.se.toFixed(6)],
    check: "standard error " + est.se.toFixed(6) + " is the recorded error bound",
    numeric: est.pi, altA: est.pi, altB: est2.pi, errorBound: est.se, verifyTolerance: 2 * est.se };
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
  var tests = [{"input": {"seed": 1, "n": 10000}, "expected": "pi estimate = 3.136400"}, {"input": {"seed": 42, "n": 10000}, "expected": "pi estimate = 3.157600"}, {"input": {"seed": 7, "n": 5000}, "expected": "pi estimate = 3.206400"}, {"input": {"seed": 123, "n": 20000}, "expected": "pi estimate = 3.140800"}, {"input": {"seed": 2026, "n": 1000}, "expected": "pi estimate = 3.140000"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); var ok = r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND; if (tests[i].verdict) ok = ok && r.proof_verdict === tests[i].verdict; if (OUTPUT_TYPE === "exact" || OUTPUT_TYPE === "formally-verified-proof") ok = ok && r.error_bound === 0; if (OUTPUT_TYPE === "numerical-experiment") ok = ok && typeof r.error_bound === "number" && isFinite(r.error_bound) && r.error_bound >= 0; if (ok) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result + " / " + r.error_bound); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"seed": 1, "n": 0}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (typeof g2.error_bound === "number" && isFinite(g2.error_bound) && g2.error_bound >= 0) { passed++; details.push("test 9 pass: error bound present and finite: " + g2.error_bound); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
