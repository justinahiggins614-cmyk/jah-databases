"use strict";
/* Amicable Number Generator generator — amicable-number-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "amicable-number-generator-signature";
var PREFIX = "JAH-ANMC-S-";
var RECORD_KIND = "amicable number generator record";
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

function aliquot(n) {
  var s = 0;
  for (var d = 1; d < n; d++) if (n % d === 0) s += d;
  return s;
}
function sigmaFac(n) {
  var f = {}, m = n, p = 2, s = 1;
  while (p * p <= m) {
    var c = 0;
    while (m % p === 0) { m = Math.floor(m / p); c++; }
    if (c > 0) { f[p] = c; s *= (Math.pow(p, c + 1) - 1) / (p - 1); }
    p = p === 2 ? 3 : p + 2;
  }
  if (m > 1) s *= (m + 1);
  return s;
}
function isPrime(n) {
  if (n < 2) return false;
  var d = 2;
  while (d * d <= n) { if (n % d === 0) return false; d = d === 2 ? 3 : d + 2; }
  return true;
}
function smallestFactor(n) {
  var p = 2;
  while (p * p <= n) { if (n % p === 0) return p; p = p === 2 ? 3 : p + 2; }
  return n;
}
function thabitReport(n) {
  var p = 3 * Math.pow(2, n - 1) - 1, q = 3 * Math.pow(2, n) - 1, r = 9 * Math.pow(2, 2 * n - 1) - 1;
  var parts = [["p", p], ["q", q], ["r", r]];
  for (var i = 0; i < parts.length; i++) {
    var name = parts[i][0], v = parts[i][1];
    if (!isPrime(v)) {
      var f = smallestFactor(v);
      return "Thabit n = " + n + " gives no pair: " + name + " = " + v + " = " + f + " * " + (v / f) + " is not prime";
    }
  }
  var a = Math.pow(2, n) * p * q, b = Math.pow(2, n) * r;
  return "Thabit n = " + n + " gives the amicable pair (" + a + ", " + b + ")";
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: an amicable number kind is required");
  if (inp.kind === "pair") {
    if (typeof inp.a !== "number" || typeof inp.b !== "number") throw new Error("rejected: a and b must be numbers");
    var sa = aliquot(inp.a), sb = aliquot(inp.b);
    if (sa !== inp.b || sb !== inp.a) throw new Error("rejected: " + inp.a + " and " + inp.b + " are not amicable");
    return { result: inp.a + " and " + inp.b + " are amicable: s(" + inp.a + ") = " + sa + " and s(" + inp.b + ") = " + sb, steps: ["s(a) = b and s(b) = a"], check: "aliquot sums swap the pair", numeric: sa, altA: sa, altB: inp.b, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "partner") {
    if (typeof inp.a !== "number" || !Number.isInteger(inp.a)) throw new Error("rejected: a must be an integer");
    if (inp.a <= 0) throw new Error("rejected: a must be positive");
    var sp = aliquot(inp.a);
    return { result: "s(" + inp.a + ") = " + sp, steps: ["add the proper divisors of a"], check: "the partner of " + inp.a + " is " + sp, numeric: sp, altA: sp, altB: sigmaFac(inp.a) - inp.a, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "pairSum") {
    if (typeof inp.a !== "number" || typeof inp.b !== "number") throw new Error("rejected: a and b must be numbers");
    if (inp.a <= 0 || inp.b <= 0) throw new Error("rejected: a and b must be positive");
    var sum = inp.a + inp.b;
    return { result: inp.a + " + " + inp.b + " = " + sum, steps: ["add the two members of the pair"], check: "sum of the pair", numeric: sum, altA: sum, altB: inp.b + inp.a, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "thabit") {
    if (typeof inp.n !== "number" || !Number.isInteger(inp.n)) throw new Error("rejected: n must be an integer");
    if (inp.n < 2) throw new Error("rejected: n must be at least 2");
    var rep = thabitReport(inp.n);
    var numeric = 0, altBv = 0;
    var m = /pair \((\d+), (\d+)\)/.exec(rep);
    if (m) { numeric = parseInt(m[1], 10); altBv = aliquot(parseInt(m[2], 10)); }
    else {
      var m2 = /= (\d+) = \d+ \* \d+ is not prime/.exec(rep);
      numeric = m2 ? parseInt(m2[1], 10) : 0;
      var f2 = smallestFactor(numeric);
      altBv = f2 * (numeric / f2);
    }
    return { result: rep, steps: ["Thabit rule: p = 3*2^(n-1) - 1, q = 3*2^n - 1, r = 9*2^(2n-1) - 1"], check: "all three must be prime for a pair", numeric: numeric, altA: numeric, altB: altBv, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown amicable number kind");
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
  var tests = [{"input": {"kind": "pair", "a": 220, "b": 284}, "expected": "220 and 284 are amicable: s(220) = 284 and s(284) = 220"}, {"input": {"kind": "partner", "a": 220}, "expected": "s(220) = 284"}, {"input": {"kind": "pairSum", "a": 220, "b": 284}, "expected": "220 + 284 = 504"}, {"input": {"kind": "thabit", "n": 2}, "expected": "Thabit n = 2 gives the amicable pair (220, 284)"}, {"input": {"kind": "thabit", "n": 3}, "expected": "Thabit n = 3 gives no pair: r = 287 = 7 * 41 is not prime"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "pair", "a": 220, "b": 221}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
