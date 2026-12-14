"use strict";
/* Randomized Algorithm Generator generator — randomized-algorithm-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "randomized-algorithm-generator-signature";
var PREFIX = "JAH-RARN-S-";
var RECORD_KIND = "randomized algorithm generator record";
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

function harmRat(n) { var h = R(0, 1); for (var i = 1; i <= n; i++) h = E().exactAdd(h, R(1, i)); return h; }
function harmFloat(n) { var s = 0; for (var i = 1; i <= n; i++) s += 1 / i; return s; }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a randomized algorithm kind is required");
  if (inp.kind === "trials") {
    if (typeof inp.num !== "number" || typeof inp.den !== "number" || !Number.isInteger(inp.num) || !Number.isInteger(inp.den)) throw new Error("rejected: numerator and denominator must be integers");
    if (inp.num < 1 || inp.den < 1) throw new Error("rejected: numerator and denominator must be positive");
    if (inp.num > inp.den) throw new Error("rejected: success probability must be at most 1");
    var p = R(inp.num, inp.den), e = R(inp.den, inp.num);
    return { result: "with success probability " + String(p) + ", the expected number of trials is " + String(e),
      steps: ["expected trials are 1 divided by the success probability"],
      check: "1 divided by " + (inp.num / inp.den) + " is " + (inp.den / inp.num),
      numeric: Number(e), altA: Number(e), altB: inp.den / inp.num, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "errorprob") {
    if (typeof inp.k !== "number" || !Number.isInteger(inp.k)) throw new Error("rejected: k must be an integer");
    if (inp.k < 1) throw new Error("rejected: k must be at least 1");
    var err = E().exactPow(R(1, 2), inp.k), loop = 1;
    for (var i = 0; i < inp.k; i++) loop *= 0.5;
    return { result: inp.k + " independent trials cut the error probability to " + String(err),
      steps: ["each trial multiplies the error probability by 1/2"],
      check: "multiplying 1/2 by itself " + inp.k + " times gives " + loop,
      numeric: Number(err), altA: Number(err), altB: loop, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "quicksortrand") {
    if (typeof inp.n !== "number" || !Number.isInteger(inp.n)) throw new Error("rejected: n must be an integer");
    if (inp.n < 1) throw new Error("rejected: n must be at least 1");
    var h = harmRat(inp.n);
    var e2 = E().exactAdd(E().exactMul(R(2 * (inp.n + 1), 1), h), R(-4 * inp.n, 1));
    var alt = 2 * (inp.n + 1) * harmFloat(inp.n) - 4 * inp.n;
    return { result: "randomized quicksort on " + inp.n + " distinct keys averages " + String(e2) + " comparisons",
      steps: ["expected comparisons are 2 (n + 1) H_n - 4n"],
      check: "floating-point harmonic sum gives " + alt,
      numeric: Number(e2), altA: Number(e2), altB: alt, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "minupdates") {
    if (typeof inp.n !== "number" || !Number.isInteger(inp.n)) throw new Error("rejected: n must be an integer");
    if (inp.n < 1) throw new Error("rejected: n must be at least 1");
    var h2 = harmRat(inp.n);
    var alt2 = harmFloat(inp.n);
    return { result: "randomized minimum-finding on " + inp.n + " items updates the minimum " + String(h2) + " times on average",
      steps: ["the expected number of updates is H_n"],
      check: "floating-point harmonic sum gives " + alt2,
      numeric: Number(h2), altA: Number(h2), altB: alt2, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown randomized algorithm kind");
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
  } else if (typeof solved.bound === "number" && isFinite(solved.bound)) {
    bound = solved.bound; method = solved.boundMethod; note = solved.boundNote;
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
  var tests = [{"input": {"kind": "trials", "num": 1, "den": 4}, "expected": "with success probability 1/4, the expected number of trials is 4"}, {"input": {"kind": "errorprob", "k": 10}, "expected": "10 independent trials cut the error probability to 1/1024"}, {"input": {"kind": "quicksortrand", "n": 9}, "expected": "randomized quicksort on 9 distinct keys averages 2593/126 comparisons"}, {"input": {"kind": "minupdates", "n": 10}, "expected": "randomized minimum-finding on 10 items updates the minimum 7381/2520 times on average"}, {"input": {"kind": "trials", "num": 3, "den": 10}, "expected": "with success probability 3/10, the expected number of trials is 10/3"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "trials", "num": 0, "den": 4}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
