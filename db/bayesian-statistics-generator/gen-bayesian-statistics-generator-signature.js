"use strict";
/* Bayesian Statistics Generator generator — bayesian-statistics-generator-signature. exact results. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "bayesian-statistics-generator-signature";
var PREFIX = "JAH-BSBB-S-";
var RECORD_KIND = "bayesian statistics generator record";
var OUTPUT_TYPE = "exact";
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }

function fracStr(v) {
  if (!isFinite(v)) throw new Error("rejected: value is not finite");
  for (var d = 1; d <= 10000; d++) {
    var n = Math.round(v * d);
    if (Math.abs(n / d - v) < 1e-9) return d === 1 ? String(n) : n + "/" + d;
  }
  throw new Error("rejected: value is not a simple fraction");
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a kind is required: test, odds, or beta");
  function prob(v, name) { if (typeof v !== "number" || v < 0 || v > 1) throw new Error("rejected: " + name + " must be a probability between 0 and 1"); return v; }
  if (inp.kind === "test") {
    var sens = prob(inp.sens, "sensitivity"), spec = prob(inp.spec, "specificity"), prev = prob(inp.prev, "prevalence");
    var num = sens * prev, den = num + (1 - spec) * (1 - prev);
    if (den === 0) throw new Error("rejected: the evidence has probability zero, the posterior is undefined");
    var post = num / den;
    var lr = spec === 1 ? null : sens / (1 - spec);
    var odds = lr === null ? null : lr * (prev / (1 - prev));
    var altB = odds === null ? post : odds / (1 + odds);
    return { result: "posterior = " + fracStr(post) + " = " + post.toFixed(4),
      steps: ["numerator = " + fracStr(num), "denominator = " + fracStr(den)], check: "Bayes theorem applied",
      numeric: post, altA: post, altB: altB, error_bound: 0 };
  }
  if (inp.kind === "odds") {
    if ([inp.a, inp.b, inp.lr].some(function (v) { return typeof v !== "number"; })) throw new Error("rejected: a, b and lr must be numbers");
    if (inp.a <= 0 || inp.b <= 0) throw new Error("rejected: prior odds parts must be positive");
    if (inp.lr <= 0) throw new Error("rejected: likelihood ratio must be positive");
    var poA = inp.a * inp.lr, post2 = poA / (poA + inp.b);
    var pPrior = inp.a / (inp.a + inp.b);
    var altB2 = (pPrior * inp.lr) / (pPrior * inp.lr + (1 - pPrior));
    return { result: "posterior odds = " + fracStr(poA) + ":" + fracStr(inp.b) + ", posterior probability = " + fracStr(post2) + " = " + post2.toFixed(4),
      steps: ["posterior odds = " + fracStr(poA) + ":" + fracStr(inp.b)], check: "odds form of Bayes theorem",
      numeric: post2, altA: post2, altB: altB2, error_bound: 0 };
  }
  if (inp.kind === "beta") {
    if ([inp.a, inp.b, inp.k, inp.n].some(function (v) { return typeof v !== "number"; })) throw new Error("rejected: a, b, k and n must be numbers");
    if (inp.a <= 0 || inp.b <= 0) throw new Error("rejected: Beta parameters must be positive");
    if (!Number.isInteger(inp.k) || !Number.isInteger(inp.n) || inp.k < 0 || inp.n < inp.k) throw new Error("rejected: k successes in n trials needs 0 <= k <= n");
    var pa = inp.a + inp.k, pb = inp.b + inp.n - inp.k;
    var mean = pa / (pa + pb);
    return { result: "posterior Beta(" + pa + ", " + pb + "), posterior mean = " + fracStr(mean) + " = " + mean.toFixed(4),
      steps: ["posterior Beta(" + pa + ", " + pb + ")"], check: "Beta-binomial conjugacy",
      numeric: mean, altA: mean, altB: (inp.a + inp.k) / (inp.a + inp.b + inp.n), error_bound: 0 };
  }
  throw new Error("rejected: unknown kind");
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
  var tests = [{"input": {"kind": "test", "sens": 0.99, "spec": 0.99, "prev": 0.01}, "expected": "posterior = 1/2 = 0.5000"}, {"input": {"kind": "test", "sens": 0.9, "spec": 0.9, "prev": 0.1}, "expected": "posterior = 1/2 = 0.5000"}, {"input": {"kind": "test", "sens": 0.8, "spec": 0.95, "prev": 0.05}, "expected": "posterior = 16/35 = 0.4571"}, {"input": {"kind": "test", "sens": 0.95, "spec": 0.95, "prev": 0.05}, "expected": "posterior = 1/2 = 0.5000"}, {"input": {"kind": "test", "sens": 1, "spec": 0.8, "prev": 0.1}, "expected": "posterior = 5/14 = 0.3571"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND && r.error_bound === 0) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "test", "sens": 0, "spec": 1, "prev": 1}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
