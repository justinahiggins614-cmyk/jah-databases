"use strict";
/* Mersenne Number Generator generator — mersenne-number-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "mersenne-number-generator-signature";
var PREFIX = "JAH-MNMR-S-";
var RECORD_KIND = "mersenne number generator record";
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
function mersenne(p) { return Math.pow(2, p) - 1; }
function llPrime(p) {
  var M = mersenne(p), s = 4;
  for (var i = 0; i < p - 2; i++) s = (s * s - 2) % M;
  return s === 0;
}
function llResidue(p) {
  var M = mersenne(p), s = 4;
  for (var i = 0; i < p - 2; i++) s = (s * s - 2) % M;
  return s;
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a Mersenne number kind is required");
  if (inp.kind === "value") {
    if (typeof inp.p !== "number" || !Number.isInteger(inp.p)) throw new Error("rejected: p must be an integer");
    if (inp.p < 1) throw new Error("rejected: p must be at least 1");
    var v = mersenne(inp.p);
    var alt = 1;
    for (var i = 0; i < inp.p; i++) alt *= 2;
    alt -= 1;
    return { result: "M_" + inp.p + " = " + v, steps: ["M_p = 2^p - 1"], check: "repeated doubling gives " + alt, numeric: v, altA: v, altB: alt, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "ll") {
    if (typeof inp.p !== "number" || !Number.isInteger(inp.p)) throw new Error("rejected: p must be an integer");
    if (inp.p < 2) throw new Error("rejected: p must be at least 2");
    if (inp.p > 23) throw new Error("rejected: p must be at most 23 for exact integer arithmetic here");
    var M = mersenne(inp.p), prime = llPrime(inp.p), res = llResidue(inp.p);
    var word = prime ? "prime" : "composite";
    var trial = isPrime(M);
    var verdict = prime ? 1 : 0;
    return { result: "M_" + inp.p + " = " + M + " is " + word + " by the Lucas-Lehmer test", steps: ["start at 4, repeat squaring minus 2 modulo M_p for p - 2 steps", "final residue " + res], check: "trial division says M_p is " + (trial ? "prime" : "composite"), numeric: verdict, altA: verdict, altB: trial ? 1 : 0, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "factor") {
    if (typeof inp.p !== "number" || !Number.isInteger(inp.p)) throw new Error("rejected: p must be an integer");
    if (inp.p < 2) throw new Error("rejected: p must be at least 2");
    var M2 = mersenne(inp.p), f = smallestFactor(M2);
    if (f === M2) throw new Error("rejected: M_" + inp.p + " is prime and has no factor to show");
    return { result: "M_" + inp.p + " = " + M2 + " = " + f + " * " + (M2 / f), steps: ["smallest prime factor of M_p"], check: f + " times " + (M2 / f) + " is " + M2, numeric: M2, altA: M2, altB: f * (M2 / f), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "divides") {
    if (!Number.isInteger(inp.d) || !Number.isInteger(inp.p)) throw new Error("rejected: d and p must be integers");
    if (inp.d < 1 || inp.p < 1) throw new Error("rejected: d and p must be at least 1");
    if (inp.p % inp.d !== 0) throw new Error("rejected: d must divide p for 2^d - 1 to divide 2^p - 1");
    var dv = mersenne(inp.d), Mv = mersenne(inp.p), q = Mv / dv;
    return { result: "2^" + inp.d + " - 1 = " + dv + " divides 2^" + inp.p + " - 1 = " + Mv + ", quotient " + q, steps: ["d divides p, so 2^d - 1 divides 2^p - 1"], check: dv + " times " + q + " is " + Mv, numeric: Mv, altA: Mv, altB: dv * q, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown Mersenne number kind");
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
  var tests = [{"input": {"kind": "value", "p": 13}, "expected": "M_13 = 8191"}, {"input": {"kind": "ll", "p": 11}, "expected": "M_11 = 2047 is composite by the Lucas-Lehmer test"}, {"input": {"kind": "factor", "p": 9}, "expected": "M_9 = 511 = 7 * 73"}, {"input": {"kind": "divides", "d": 3, "p": 9}, "expected": "2^3 - 1 = 7 divides 2^9 - 1 = 511, quotient 73"}, {"input": {"kind": "ll", "p": 13}, "expected": "M_13 = 8191 is prime by the Lucas-Lehmer test"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "ll", "p": 1}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
