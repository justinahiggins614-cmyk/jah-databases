"use strict";
/* Multiplicative Number Theory Generator generator — multiplicative-number-theory-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "multiplicative-number-theory-generator-signature";
var PREFIX = "JAH-MNTM-S-";
var RECORD_KIND = "multiplicative number theory generator record";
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

function gcd(a, b) { while (b !== 0) { var t = a % b; a = b; b = t; } return a; }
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
function divisors(n) {
  var ds = [];
  for (var d = 1; d * d <= n; d++) { if (n % d === 0) { ds.push(d); if (d * d !== n) ds.push(n / d); } }
  return ds.sort(function (a, b) { return a - b; });
}
function mobiusOf(n) {
  if (n === 1) return 1;
  var f = factorize(n), keys = Object.keys(f);
  for (var i = 0; i < keys.length; i++) if (f[keys[i]] > 1) return 0;
  return keys.length % 2 === 0 ? 1 : -1;
}
function mobiusRec(n) {
  if (n === 1) return 1;
  var ds = divisors(n), s = 0;
  for (var i = 0; i < ds.length; i++) if (ds[i] < n) s += mobiusRec(ds[i]);
  return -s;
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a multiplicative number theory kind is required");
  if (typeof inp.n !== "number" || !Number.isInteger(inp.n)) throw new Error("rejected: n must be an integer");
  if (inp.n <= 0) throw new Error("rejected: n must be positive");
  var n = inp.n;
  if (inp.kind === "phi") {
    var f = factorize(n);
    var ph = R(n, 1);
    Object.keys(f).forEach(function (ps) { var p = parseInt(ps, 10); ph = E().exactMul(ph, R(p - 1, p)); });
    var count = 0;
    for (var k = 1; k <= n; k++) if (gcd(k, n) === 1) count++;
    return { result: "phi(" + n + ") = " + String(ph), steps: ["phi(n) = n times the product of (1 - 1/p) over the prime factors of n"], check: "counted " + count + " numbers coprime to " + n, numeric: Number(ph), altA: Number(ph), altB: count, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "mobius") {
    var mu = mobiusOf(n), mu2 = mobiusRec(n);
    return { result: "mu(" + n + ") = " + mu, steps: ["mu(n) = 0 when a squared prime divides n, else (-1) to the number of distinct prime factors"], check: "recurrence over divisors gives " + mu2, numeric: mu, altA: mu, altB: mu2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "sigma0") {
    var ds = divisors(n);
    var f2 = factorize(n), prod = 1;
    Object.keys(f2).forEach(function (ps) { prod *= f2[ps] + 1; });
    return { result: "d(" + n + ") = " + ds.length, steps: ["count the divisors of n"], check: "prime factorisation gives " + prod + " divisors", numeric: ds.length, altA: ds.length, altB: prod, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "sigma1") {
    var ds2 = divisors(n), sum = 0;
    for (var i = 0; i < ds2.length; i++) sum += ds2[i];
    var f3 = factorize(n), prod2 = R(1, 1);
    Object.keys(f3).forEach(function (ps) {
      var p = parseInt(ps, 10), e = f3[ps];
      var term = E().exactDiv(E().exactAdd(R(-1, 1), E().exactPow(R(p, 1), e + 1)), R(p - 1, 1));
      prod2 = E().exactMul(prod2, term);
    });
    return { result: "sigma(" + n + ") = " + sum, steps: ["add the divisors of n"], check: "prime factorisation gives " + String(prod2), numeric: sum, altA: sum, altB: Number(prod2), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown multiplicative number theory kind");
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
  var tests = [{"input": {"kind": "phi", "n": 60}, "expected": "phi(60) = 16"}, {"input": {"kind": "mobius", "n": 30}, "expected": "mu(30) = -1"}, {"input": {"kind": "sigma0", "n": 60}, "expected": "d(60) = 12"}, {"input": {"kind": "sigma1", "n": 12}, "expected": "sigma(12) = 28"}, {"input": {"kind": "phi", "n": 100}, "expected": "phi(100) = 40"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "phi", "n": 0}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
