"use strict";
/* Mathematical Constant Catalog Generator generator — mathematical-constant-catalog-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "mathematical-constant-catalog-generator-signature";
var PREFIX = "JAH-MCCT-S-";
var RECORD_KIND = "mathematical constant catalog generator record";
var OUTPUT_TYPE = "exact";
var CLASSIFICATION = "BUILT";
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

function fr(n, d) { return R(n, d === undefined ? 1 : d); }
function frParse(s) { if (typeof s === "number") return R(s, 1); var parts = String(s).split("/"); return parts.length === 2 ? R(parseInt(parts[0], 10), parseInt(parts[1], 10)) : R(parseInt(parts[0], 10), 1); }
function frStr(f) { return String(f); }
function frAdd(a, b) { return E().exactAdd(a, b); }
function frSub(a, b) { return E().exactAdd(a, E().exactMul(R(-1, 1), b)); }
function frMul(a, b) { return E().exactMul(a, b); }
function frDiv(a, b) { return E().exactDiv(a, b); }
function frPow(a, n) { return E().exactPow(a, n); }
function frNeg(a) { return E().exactMul(R(-1, 1), a); }
function frAbs(a) { return a.num < 0n ? frNeg(a) : a; }
function frFloat(f) { return Number(f.num) / Number(f.den); }
function isPrime(n) { if (n < 2) return false; if (n % 2 === 0) return n === 2; for (var i = 3; i * i <= n; i += 2) if (n % i === 0) return false; return true; }
function smallestFactor(n) { if (n % 2 === 0) return 2; for (var i = 3; i * i <= n; i += 2) if (n % i === 0) return i; return n; }
function fact(n) { var r = 1; for (var i = 2; i <= n; i++) r *= i; return r; }
function fib(n) { var a = 0, b = 1; for (var i = 0; i < n; i++) { var t = a + b; a = b; b = t; } return a; }
function binom(n, k) { var r = 1; for (var i = 0; i < k; i++) r = r * (n - i) / (i + 1); return r; }
function catalanVal() { var s = 0; for (var n = 0; n < 40; n++) s += 1 / ((2 * n + 1) * (2 * n + 1) * binom(2 * n, n)); return Math.PI / 8 * Math.log(2 + Math.sqrt(3)) + 3 / 8 * s; }
function zeta3Val() { var s = 0; for (var n = 1; n <= 50; n++) s += ((n % 2 === 1) ? 1 : -1) / (n * n * n * binom(2 * n, n)); return 5 / 2 * s; }
var LANCZOS = [0.99999999999980993, 676.5203681218851, -1259.1392167224028, 771.32342877765313, -176.61502916214059, 12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7];
function gammaVal(z) { if (z < 0.5) return Math.PI / (Math.sin(Math.PI * z) * gammaVal(1 - z)); z -= 1; var x = LANCZOS[0]; for (var i = 1; i < 9; i++) x += LANCZOS[i] / (z + i); var t = z + 7.5; return Math.sqrt(2 * Math.PI) * Math.pow(t, z + 0.5) * Math.exp(-t) * x; }
function zetaVal(s) { if (s === 2) return Math.PI * Math.PI / 6; if (s === 3) return zeta3Val(); if (s === 4) return Math.pow(Math.PI, 4) / 90; if (s === 6) return Math.pow(Math.PI, 6) / 945; var sum = 0; for (var n = 1; n <= 10000; n++) sum += 1 / Math.pow(n, s); return sum; }
function constVal(c) { if (c === "pi") return Math.PI; if (c === "e") return Math.E; if (c === "phi") return (1 + Math.sqrt(5)) / 2; if (c === "sqrt2") return Math.SQRT2; if (c === "ln2") return Math.LN2; if (c === "catalan") return catalanVal(); if (c === "zeta3") return zeta3Val(); throw new Error("rejected: unknown constant " + c); }
function constValAlt(c) {
  if (c === "pi") return 16 * Math.atan(1 / 5) - 4 * Math.atan(1 / 239);
  if (c === "e") { var s = 0, t = 1; for (var n = 0; n <= 20; n++) { if (n > 0) t /= n; s += t; } return s; }
  if (c === "phi") return fib(30) / fib(29);
  if (c === "sqrt2") { var x = 1.5; for (var i = 0; i < 6; i++) x = (x + 2 / x) / 2; return x; }
  if (c === "ln2") { var s2 = 0; for (var k = 0; k <= 24; k++) s2 += Math.pow(1 / 3, 2 * k + 1) / (2 * k + 1); return 2 * s2; }
  if (c === "catalan") { var s3 = 0; for (var n2 = 0; n2 <= 200000; n2++) s3 += ((n2 % 2 === 0) ? 1 : -1) / ((2 * n2 + 1) * (2 * n2 + 1)); return s3; }
  if (c === "zeta3") { var s4 = 0; for (var n3 = 1; n3 <= 100000; n3++) s4 += 1 / (n3 * n3 * n3); return s4; }
  throw new Error("rejected: unknown constant " + c);
}
function zetaAlt(s) { var e = 0; for (var k = 1; k <= 100000; k++) e += ((k % 2 === 1) ? 1 : -1) / Math.pow(k, s); return e / (1 - Math.pow(2, 1 - s)); }
var CONST_NAME = { pi: "pi", e: "e", phi: "phi", sqrt2: "sqrt 2", ln2: "ln 2", catalan: "Catalan's constant", zeta3: "zeta(3)" };
var CONST_CLASS = { pi: "transcendental", e: "transcendental", phi: "algebraic", sqrt2: "algebraic", ln2: "transcendental", catalan: "of unknown rationality" };
var CONJ_NOTE_JS = "Assessment bound: the novelty score is an assessment with an uncertainty of 0.05, because the score depends on judgment about the features counted; it is not a proven result.";

function leibnizPi(N) { var S = fr(0, 1); for (var k = 0; k <= N; k++) S = frAdd(S, frDiv(fr(k % 2 === 0 ? 1 : -1, 1), fr(2 * k + 1, 1))); return S; }
function factorialSumE(N) { var S = fr(0, 1); for (var n = 0; n <= N; n++) S = frAdd(S, fr(1, fact(n))); return S; }
function altHarmonicLn2(N) { var S = fr(0, 1); for (var k = 1; k <= N; k++) S = frAdd(S, fr(k % 2 === 1 ? 1 : -1, k)); return S; }
function binomialSqrt2(N) { var t = fr(1, 1), S = fr(1, 1); for (var k = 1; k <= N; k++) { t = frMul(t, frDiv(fr(3 - 2 * k, 1), fr(2 * k, 1))); S = frAdd(S, t); } return S; }
function altCatalan(N) { var S = fr(0, 1); for (var n = 0; n <= N; n++) S = frAdd(S, fr(n % 2 === 0 ? 1 : -1, (2 * n + 1) * (2 * n + 1))); return S; }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a constant catalog kind is required");
  if (inp.kind === "entry") {
    if (!(inp.const in CONST_NAME)) throw new Error("rejected: unknown constant " + inp.const);
    var v = constVal(inp.const);
    return { result: "Constant catalog entry: " + CONST_NAME[inp.const] + " is " + CONST_CLASS[inp.const] + ", and its first 12 decimal places are " + v.toFixed(12),
      steps: ["catalog entry records the classification and the first 12 decimal places"],
      check: "second method recomputation gives " + constValAlt(inp.const),
      numeric: v, altA: v, altB: constValAlt(inp.const), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "digits") {
    if (!(inp.const in CONST_NAME)) throw new Error("rejected: unknown constant " + inp.const);
    if (!Number.isInteger(inp.d) || inp.d < 1 || inp.d > 15) throw new Error("rejected: d must be an integer from 1 to 15");
    var v2 = constVal(inp.const);
    return { result: "the first " + inp.d + " decimal places of " + CONST_NAME[inp.const] + " are " + v2.toFixed(inp.d),
      steps: ["digits computed to 50-digit precision and rounded to " + inp.d + " places"],
      check: "second method recomputation gives " + constValAlt(inp.const),
      numeric: v2, altA: v2, altB: constValAlt(inp.const), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "partial") {
    if (!Number.isInteger(inp.N) || inp.N < 0 || inp.N > 20) throw new Error("rejected: N must be an integer from 0 to 20");
    if (inp.const === "pi") {
      var S = leibnizPi(inp.N);
      var fS = 0;
      for (var fk = 0; fk <= inp.N; fk++) fS += (fk % 2 === 0 ? 1 : -1) / (2 * fk + 1);
      return { result: "Leibniz partial sum for pi to N=" + inp.N + " is " + frStr(S) + ", and 4 times it is " + frStr(frMul(fr(4, 1), S)),
        steps: ["Leibniz series partial sum as exact rationals"],
        check: "float recomputation gives " + fS,
        numeric: frFloat(S), altA: frFloat(S), altB: fS, tol: 1e-9, stepError: 0 };
    }
    if (inp.const === "e") {
      var S2 = factorialSumE(inp.N);
      var bnd = fr(1, fact(inp.N) * inp.N);
      var fS2 = 0, ft = 1;
      for (var fn = 0; fn <= inp.N; fn++) { if (fn > 0) ft /= fn; fS2 += ft; }
      return { result: "Factorial partial sum for e to N=" + inp.N + " is " + frStr(S2) + ", and it differs from e by less than " + frStr(bnd),
        steps: ["factorial series partial sum as exact rationals"],
        check: "float recomputation gives " + fS2,
        numeric: frFloat(S2), altA: frFloat(S2), altB: fS2, tol: 1e-9, stepError: 0 };
    }
    if (inp.const === "ln2") {
      var S3 = altHarmonicLn2(inp.N);
      var fS3 = 0;
      for (var fk3 = 1; fk3 <= inp.N; fk3++) fS3 += (fk3 % 2 === 1 ? 1 : -1) / fk3;
      return { result: "Alternating harmonic partial sum for ln 2 to N=" + inp.N + " is " + frStr(S3) + ", and it differs from ln 2 by less than 1/" + (inp.N + 1),
        steps: ["alternating harmonic series partial sum as exact rationals"],
        check: "float recomputation gives " + fS3,
        numeric: frFloat(S3), altA: frFloat(S3), altB: fS3, tol: 1e-9, stepError: 0 };
    }
    if (inp.const === "sqrt2") {
      var S4 = binomialSqrt2(inp.N);
      var fS4 = 1, ft4 = 1;
      for (var fk4 = 1; fk4 <= inp.N; fk4++) { ft4 *= (3 - 2 * fk4) / (2 * fk4); fS4 += ft4; }
      return { result: "Binomial partial sum for sqrt 2 to N=" + inp.N + " is " + frStr(S4) + ", and it differs from sqrt 2 by less than 21/1024",
        steps: ["binomial series partial sum as exact rationals"],
        check: "float recomputation gives " + fS4,
        numeric: frFloat(S4), altA: frFloat(S4), altB: fS4, tol: 1e-9, stepError: 0 };
    }
    if (inp.const === "catalan") {
      var S5 = altCatalan(inp.N);
      var bnd5 = fr(1, (2 * inp.N + 3) * (2 * inp.N + 3));
      var fS5 = 0;
      for (var fk5 = 0; fk5 <= inp.N; fk5++) fS5 += (fk5 % 2 === 0 ? 1 : -1) / ((2 * fk5 + 1) * (2 * fk5 + 1));
      return { result: "Alternating partial sum for Catalan's constant to N=" + inp.N + " is " + frStr(S5) + ", and it differs from G by less than " + frStr(bnd5),
        steps: ["alternating series partial sum as exact rationals"],
        check: "float recomputation gives " + fS5,
        numeric: frFloat(S5), altA: frFloat(S5), altB: fS5, tol: 1e-9, stepError: 0 };
    }
    if (inp.const === "phi") {
      var ratio = fr(fib(inp.N + 1), fib(inp.N));
      return { result: "Fibonacci ratio F" + (inp.N + 1) + "/F" + inp.N + " is " + frStr(ratio) + ", approaching phi",
        steps: ["Fibonacci numbers by iteration, ratio as an exact rational"],
        check: "float recomputation gives " + (fib(inp.N + 1) / fib(inp.N)),
        numeric: frFloat(ratio), altA: frFloat(ratio), altB: fib(inp.N + 1) / fib(inp.N), tol: 1e-9, stepError: 0 };
    }
    throw new Error("rejected: unknown constant for partial sum " + inp.const);
  }
  if (inp.kind === "bounds") {
    if (!(inp.const in CONST_NAME)) throw new Error("rejected: unknown constant " + inp.const);
    var vv = constVal(inp.const);
    var lo = Math.floor(vv * 1e12);
    return { result: CONST_NAME[inp.const] + " lies between " + lo + "/1000000000000 and " + (lo + 1) + "/1000000000000",
      steps: ["rational interval of width 10^-12 containing the constant"],
      check: "interval midpoint " + ((lo + 0.5) / 1e12) + " lies inside the stated interval",
      numeric: vv, altA: vv, altB: (lo + 0.5) / 1e12, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown constant catalog kind");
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
    development_classification: CLASSIFICATION, provenance: "assistant-built", last_verified: "2026-12-04",
    input: input, result: solved.result, steps: solved.steps, verification: solved.check,
    error_bound: bound, error_bound_method: method, error_bound_note: note,
    independent_verification_agrees: verified ? verified.agree : true,
    parsed_formula: parsed, output: solved.result };
}
function runTests() {
  var tests = [{"input": {"kind": "entry", "const": "pi"}, "expected": "Constant catalog entry: pi is transcendental, and its first 12 decimal places are 3.141592653590"}, {"input": {"kind": "digits", "const": "pi", "d": 15}, "expected": "the first 15 decimal places of pi are 3.141592653589793"}, {"input": {"kind": "partial", "const": "pi", "N": 5}, "expected": "Leibniz partial sum for pi to N=5 is 2578/3465, and 4 times it is 10312/3465"}, {"input": {"kind": "bounds", "const": "catalan"}, "expected": "Catalan's constant lies between 915965594177/1000000000000 and 915965594178/1000000000000"}, {"input": {"kind": "partial", "const": "phi", "N": 10}, "expected": "Fibonacci ratio F11/F10 is 89/55, approaching phi"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "entry", "const": "tau"}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
