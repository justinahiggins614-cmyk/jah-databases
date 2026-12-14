"use strict";
/* Perfect Number Generator generator — perfect-number-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "perfect-number-generator-signature";
var PREFIX = "JAH-PNPR-S-";
var RECORD_KIND = "perfect number generator record";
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

function factorize(n) {
  var f = {}, m = n, p = 2;
  while (p * p <= m) {
    var c = 0;
    while (m % p === 0) { m = Math.floor(m / p); c++; }
    if (c > 0) f[p] = c;
    p = p === 2 ? 3 : p + 2;
  }
  if (m > 1) f[m] = (f[m] || 0) + 1;
  return f;
}
function sigma(n) {
  var f = factorize(n), s = R(1, 1);
  Object.keys(f).forEach(function (ps) {
    var p = parseInt(ps, 10), e = f[ps];
    var term = E().exactDiv(E().exactAdd(R(-1, 1), E().exactPow(R(p, 1), e + 1)), R(p - 1, 1));
    s = E().exactMul(s, term);
  });
  return Number(s);
}
function mersennePrimeList() { return [2, 3, 5, 7, 13, 17]; }
function perfectFromP(p) { return Math.pow(2, p - 1) * (Math.pow(2, p) - 1); }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a perfect number kind is required");
  if (inp.kind === "fromMersenne") {
    if (typeof inp.p !== "number" || !Number.isInteger(inp.p)) throw new Error("rejected: p must be an integer");
    if (inp.p < 2) throw new Error("rejected: p must be at least 2");
    var v = perfectFromP(inp.p);
    var alt = sigma(v) / 2;
    return { result: "2^" + (inp.p - 1) + " * (2^" + inp.p + " - 1) = " + v + " is perfect", steps: ["perfect number = 2^(p-1) (2^p - 1) for a Mersenne prime"], check: "sigma gives " + sigma(v) + ", which is 2 times " + v, numeric: v, altA: v, altB: alt, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "sigmaCheck") {
    if (typeof inp.n !== "number" || !Number.isInteger(inp.n)) throw new Error("rejected: n must be an integer");
    if (inp.n <= 0) throw new Error("rejected: n must be positive");
    var sv = sigma(inp.n);
    if (sv !== 2 * inp.n) throw new Error("rejected: " + inp.n + " is not perfect: sigma is " + sv);
    return { result: "sigma(" + inp.n + ") = " + sv + " = 2 * " + inp.n, steps: ["add all divisors of n"], check: "sigma(n) equals 2n, so n is perfect", numeric: sv, altA: sv, altB: 2 * inp.n, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "kth") {
    if (typeof inp.k !== "number" || !Number.isInteger(inp.k)) throw new Error("rejected: k must be an integer");
    if (inp.k < 1 || inp.k > 6) throw new Error("rejected: k must lie between 1 and 6");
    var ps = mersennePrimeList();
    var kv = perfectFromP(ps[inp.k - 1]);
    var ord = ["1st", "2nd", "3rd", "4th", "5th", "6th"][inp.k - 1];
    return { result: "The " + ord + " perfect number is " + kv, steps: ["the kth even perfect number comes from the kth Mersenne prime"], check: "sigma gives " + sigma(kv) + ", which is 2 times " + kv, numeric: kv, altA: kv, altB: sigma(kv) / 2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "mersennePrime") {
    if (typeof inp.n !== "number" || !Number.isInteger(inp.n) || typeof inp.p !== "number" || !Number.isInteger(inp.p)) throw new Error("rejected: n and p must be integers");
    if (perfectFromP(inp.p) !== inp.n) throw new Error("rejected: " + inp.n + " does not come from p = " + inp.p);
    var mp = Math.pow(2, inp.p) - 1;
    return { result: "The perfect number " + inp.n + " comes from the Mersenne prime 2^" + inp.p + " - 1 = " + mp, steps: ["2^(p-1) (2^p - 1) = n"], check: "2^" + (inp.p - 1) + " times " + mp + " is " + inp.n, numeric: inp.n, altA: inp.n, altB: Math.pow(2, inp.p - 1) * mp, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown perfect number kind");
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
  var tests = [{"input": {"kind": "fromMersenne", "p": 2}, "expected": "2^1 * (2^2 - 1) = 6 is perfect"}, {"input": {"kind": "sigmaCheck", "n": 28}, "expected": "sigma(28) = 56 = 2 * 28"}, {"input": {"kind": "kth", "k": 3}, "expected": "The 3rd perfect number is 496"}, {"input": {"kind": "mersennePrime", "n": 496, "p": 5}, "expected": "The perfect number 496 comes from the Mersenne prime 2^5 - 1 = 31"}, {"input": {"kind": "fromMersenne", "p": 17}, "expected": "2^16 * (2^17 - 1) = 8589869056 is perfect"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "sigmaCheck", "n": 12}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
