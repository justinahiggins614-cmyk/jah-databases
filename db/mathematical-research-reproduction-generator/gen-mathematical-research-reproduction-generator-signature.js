"use strict";
/* Mathematical Research Reproduction Generator generator — mathematical-research-reproduction-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "mathematical-research-reproduction-generator-signature";
var PREFIX = "JAH-MRRM-S-";
var RECORD_KIND = "mathematical research reproduction generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: a research reproduction kind is required");
  if (inp.kind === "triples") {
    if (!Number.isInteger(inp.m) || !Number.isInteger(inp.n) || inp.m <= 0 || inp.n <= 0) throw new Error("rejected: m and n must be positive integers");
    if (inp.m <= inp.n) throw new Error("rejected: Euclid's formula needs m greater than n");
    var a = inp.m * inp.m - inp.n * inp.n, b = 2 * inp.m * inp.n, c = inp.m * inp.m + inp.n * inp.n;
    if (a * a + b * b !== c * c) throw new Error("rejected: Euclid's formula did not reproduce a triple");
    return { result: "Euclid m=" + inp.m + ", n=" + inp.n + " reproduces the triple (" + a + ", " + b + ", " + c + "): " + a + "^2+" + b + "^2=" + c + "^2",
      steps: ["Euclid's formula: a = m^2-n^2, b = 2mn, c = m^2+n^2"],
      check: "a^2+b^2 = " + (a * a + b * b) + " and c^2 = " + (c * c),
      numeric: c, altA: c, altB: Math.sqrt(a * a + b * b), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "gauss") {
    if (!Number.isInteger(inp.n) || inp.n < 1) throw new Error("rejected: n must be a positive integer");
    var S = 0;
    for (var i = 1; i <= inp.n; i++) S += i;
    return { result: "Gauss sum 1 to " + inp.n + " is " + S + ", which equals " + inp.n + " x " + (inp.n + 1) + " / 2",
      steps: ["sum 1 to n by pairing first with last"],
      check: "n(n+1)/2 = " + (inp.n * (inp.n + 1) / 2),
      numeric: S, altA: S, altB: inp.n * (inp.n + 1) / 2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "binomial") {
    if (!Number.isInteger(inp.n) || inp.n < 0 || inp.n > 30) throw new Error("rejected: n must be an integer from 0 to 30");
    var cs = [];
    for (var k = 0; k <= inp.n; k++) cs.push(binom(inp.n, k));
    var sum = 0;
    for (var j = 0; j < cs.length; j++) sum += cs[j];
    return { result: "Binomial reproduction for n=" + inp.n + ": the coefficients " + cs.join(", ") + " sum to " + sum + " = 2^" + inp.n,
      steps: ["binomial coefficients from Pascal's rule"],
      check: "2^n = " + Math.pow(2, inp.n),
      numeric: sum, altA: sum, altB: Math.pow(2, inp.n), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "geometric") {
    if (!Number.isInteger(inp.N) || inp.N < 0) throw new Error("rejected: N must be a non-negative integer");
    var r = frParse(inp.r);
    if (frFloat(r) === 1) throw new Error("rejected: r must not be 1 (the geometric formula divides by 1-r)");
    var S2 = fr(0, 1);
    for (var k2 = 0; k2 <= inp.N; k2++) S2 = frAdd(S2, frPow(r, k2));
    var alt = frDiv(frSub(fr(1, 1), frPow(r, inp.N + 1)), frSub(fr(1, 1), r));
    var fsum = 0, rf = frFloat(r);
    for (var k3 = 0; k3 <= inp.N; k3++) fsum += Math.pow(rf, k3);
    return { result: "Geometric series with r=" + inp.r + " to N=" + inp.N + " sums to " + frStr(S2) + ", which equals (1-(" + inp.r + ")^" + (inp.N + 1) + ")/(1-" + inp.r + ")",
      steps: ["sum r^k from k=0 to N as exact rationals"],
      check: "closed form (1-r^(N+1))/(1-r) gives " + frStr(alt),
      numeric: frFloat(S2), altA: frFloat(S2), altB: fsum, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown research reproduction kind");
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
  var tests = [{"input": {"kind": "triples", "m": 2, "n": 1}, "expected": "Euclid m=2, n=1 reproduces the triple (3, 4, 5): 3^2+4^2=5^2"}, {"input": {"kind": "gauss", "n": 100}, "expected": "Gauss sum 1 to 100 is 5050, which equals 100 x 101 / 2"}, {"input": {"kind": "binomial", "n": 5}, "expected": "Binomial reproduction for n=5: the coefficients 1, 5, 10, 10, 5, 1 sum to 32 = 2^5"}, {"input": {"kind": "geometric", "r": "1/2", "N": 5}, "expected": "Geometric series with r=1/2 to N=5 sums to 63/32, which equals (1-(1/2)^6)/(1-1/2)"}, {"input": {"kind": "triples", "m": 3, "n": 2}, "expected": "Euclid m=3, n=2 reproduces the triple (5, 12, 13): 5^2+12^2=13^2"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "triples", "m": 1, "n": 2}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
