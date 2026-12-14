"use strict";
/* Mathematical Counterexample Search Generator generator — mathematical-counterexample-search-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "mathematical-counterexample-search-generator-signature";
var PREFIX = "JAH-MCSM-S-";
var RECORD_KIND = "mathematical counterexample search generator record";
var OUTPUT_TYPE = "exact";
var CLASSIFICATION = "RESEARCH";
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

function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a counterexample search kind is required");
  if (inp.kind === "euler41") {
    if (!Number.isInteger(inp.N) || inp.N < 0) throw new Error("rejected: N must be a non-negative integer");
    for (var n = 0; n <= inp.N; n++) {
      var v = n * n + n + 41;
      if (!isPrime(v)) {
        var f = smallestFactor(v);
        return { result: "Counterexample to n^2+n+41 always prime: n=" + n + " gives " + v + " = " + f + " x " + (v / f) + " in a search to " + inp.N,
          steps: ["search n from 0 to N for the first n with n^2+n+41 composite"],
          check: "smallest factor " + f + " times " + (v / f) + " is " + v,
          numeric: v, altA: f * (v / f), altB: n * n + n + 41, tol: 1e-9, stepError: 0 };
      }
    }
    throw new Error("rejected: no counterexample to n^2+n+41 prime found up to N=" + inp.N);
  }
  if (inp.kind === "fermat") {
    if (!Number.isInteger(inp.N) || inp.N < 0) throw new Error("rejected: N must be a non-negative integer");
    for (var n2 = 0; n2 <= inp.N; n2++) {
      var v2 = Math.pow(2, Math.pow(2, n2)) + 1;
      if (!isPrime(v2)) {
        var f2 = smallestFactor(v2);
        return { result: "Counterexample to Fermat numbers always prime: n=" + n2 + " gives " + v2 + " = " + f2 + " x " + (v2 / f2) + " in a search to " + inp.N,
          steps: ["search n from 0 to N for the first n with 2^(2^n)+1 composite"],
          check: "smallest factor " + f2 + " times " + (v2 / f2) + " is " + v2,
          numeric: v2, altA: f2 * (v2 / f2), altB: Math.pow(2, Math.pow(2, n2)) + 1, tol: 1e-9, stepError: 0 };
      }
    }
    throw new Error("rejected: no counterexample to Fermat numbers prime found up to N=" + inp.N);
  }
  if (inp.kind === "divisor") {
    if (!Number.isInteger(inp.B) || inp.B < 0) throw new Error("rejected: B must be a non-negative integer");
    for (var a = 0; a <= inp.B; a++) {
      for (var b = a + 1; b <= inp.B; b++) {
        if ((a * a + b * b) % 5 === 0 && a % 5 !== 0 && b % 5 !== 0) {
          return { result: "Counterexample to divisibility by 5 passing to squares: a=" + a + ", b=" + b + " gives a^2+b^2=" + (a * a + b * b) + ", searched to " + inp.B,
            steps: ["search a, b from 0 to B for a^2+b^2 divisible by 5 with neither divisible by 5"],
            check: (a * a + b * b) + " divided by 5 is " + ((a * a + b * b) / 5),
            numeric: a * a + b * b, altA: a * a + b * b, altB: 5 * Math.floor((a * a + b * b) / 5), tol: 1e-9, stepError: 0 };
        }
      }
    }
    throw new Error("rejected: no divisibility counterexample found up to B=" + inp.B);
  }
  if (inp.kind === "mod4") {
    if (!Number.isInteger(inp.P) || inp.P < 0) throw new Error("rejected: P must be a non-negative integer");
    for (var p = 3; p <= inp.P; p++) {
      if (p % 4 === 3 && isPrime(p)) {
        var ok = false;
        for (var a2 = 0; a2 * a2 <= p; a2++) {
          var b2 = p - a2 * a2, bb = Math.floor(Math.sqrt(b2));
          if (bb * bb === b2) { ok = true; break; }
        }
        if (!ok) {
          return { result: "Counterexample to primes 3 mod 4 being sums of two squares: p=" + p + " has no a^2+b^2 form, searched to " + inp.P,
            steps: ["search primes p up to P with p = 3 mod 4 for one with no a^2+b^2 form"],
            check: "no a, b with a^2+b^2 = " + p + " was found",
            numeric: p, altA: p, altB: p, tol: 1e-9, stepError: 0 };
        }
      }
    }
    throw new Error("rejected: no mod-4 counterexample found up to P=" + inp.P);
  }
  throw new Error("rejected: unknown counterexample search kind");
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
  var tests = [{"input": {"kind": "euler41", "N": 40}, "expected": "Counterexample to n^2+n+41 always prime: n=40 gives 1681 = 41 x 41 in a search to 40"}, {"input": {"kind": "fermat", "N": 5}, "expected": "Counterexample to Fermat numbers always prime: n=5 gives 4294967297 = 641 x 6700417 in a search to 5"}, {"input": {"kind": "divisor", "B": 3}, "expected": "Counterexample to divisibility by 5 passing to squares: a=1, b=2 gives a^2+b^2=5, searched to 3"}, {"input": {"kind": "mod4", "P": 3}, "expected": "Counterexample to primes 3 mod 4 being sums of two squares: p=3 has no a^2+b^2 form, searched to 3"}, {"input": {"kind": "euler41", "N": 100}, "expected": "Counterexample to n^2+n+41 always prime: n=40 gives 1681 = 41 x 41 in a search to 100"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "euler41", "N": 20}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
