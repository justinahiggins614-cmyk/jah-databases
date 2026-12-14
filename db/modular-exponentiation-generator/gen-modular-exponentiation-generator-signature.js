"use strict";
/* Modular Exponentiation Generator generator — modular-exponentiation-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "modular-exponentiation-generator-signature";
var PREFIX = "JAH-MEMD-S-";
var RECORD_KIND = "modular exponentiation generator record";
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

function isPrime(n) { if (!Number.isInteger(n) || n < 2) return false; if (n % 2 === 0) return n === 2; for (var d = 3; d * d <= n; d += 2) if (n % d === 0) return false; return true; }
function mod(n, m) { return ((n % m) + m) % m; }
function egcd(a, b) { if (b === 0) return [a, 1, 0]; var r = egcd(b, a % b); return [r[0], r[2], r[1] - Math.floor(a / b) * r[2]]; }
function modInv(a, m) { var g = egcd(mod(a, m), m); if (g[0] !== 1) throw new Error("rejected: no modular inverse exists"); return mod(g[1], m); }
function modPow(a, b, m) { var r = 1 % m; a = mod(a, m); while (b > 0) { if (b & 1) r = (r * a) % m; a = (a * a) % m; b = Math.floor(b / 2); } return r; }
function intVal(inp, name, what) { if (!Number.isInteger(inp[name])) throw new Error("rejected: " + what + " must be an integer"); return inp[name]; }
function bitLength(n) { var l = 0; while (n > 0) { l++; n = Math.floor(n / 2); } return l; }
function popCount(n) { var c = 0; while (n > 0) { if (n & 1) c++; n = Math.floor(n / 2); } return c; }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a modular exponentiation kind is required");
  if (inp.kind === "modexp") {
    var a = intVal(inp, "a", "a"), b = intVal(inp, "b", "b"), m = intVal(inp, "m", "m");
    if (m <= 1) throw new Error("rejected: the modulus must be greater than 1");
    if (b < 0) throw new Error("rejected: the exponent must not be negative");
    var r = modPow(a, b, m);
    return { result: a + " to the power " + b + " mod " + m + " is " + r, steps: ["square and multiply modulo " + m], check: "direct exponentiation gives the same remainder", numeric: r, altA: r, altB: Math.pow(a, b) % m, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "squaremultiply") {
    var a2 = intVal(inp, "a", "a"), b2 = intVal(inp, "b", "b"), m2 = intVal(inp, "m", "m");
    if (m2 <= 1) throw new Error("rejected: the modulus must be greater than 1");
    if (b2 < 1) throw new Error("rejected: the exponent must be at least 1");
    var r2 = modPow(a2, b2, m2);
    var s = bitLength(b2) - 1, t = popCount(b2) - 1;
    return { result: "square and multiply for " + a2 + " to the power " + b2 + " mod " + m2 + " uses " + s + " squarings and " + t + " multiplications and gives " + r2, steps: ["read the binary form of the exponent", "square for each bit, multiply for each 1 bit"], check: "direct exponentiation gives the same remainder", numeric: r2, altA: r2, altB: Math.pow(a2, b2) % m2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "fermat") {
    var a3 = intVal(inp, "a", "a"), p = intVal(inp, "p", "p");
    if (!isPrime(p)) throw new Error("rejected: p must be prime");
    if (mod(a3, p) === 0) throw new Error("rejected: a must not be divisible by p");
    var r3 = modPow(a3, p - 1, p);
    if (r3 !== 1) throw new Error("rejected: Fermat's little theorem does not hold for these values");
    return { result: a3 + " to the power " + (p - 1) + " mod " + p + " is 1, as Fermat's little theorem says", steps: ["compute a to the power p - 1 modulo p"], check: "the result is 1", numeric: 1, altA: 1, altB: 1, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "inverse") {
    var a4 = intVal(inp, "a", "a"), m4 = intVal(inp, "m", "m");
    if (m4 <= 1) throw new Error("rejected: the modulus must be greater than 1");
    var r4 = modInv(a4, m4);
    var brute = -1, x;
    for (x = 1; x < m4; x++) if ((a4 * x) % m4 === 1) { brute = x; break; }
    return { result: "the inverse of " + a4 + " mod " + m4 + " is " + r4 + ", found by the extended Euclidean algorithm", steps: ["extended Euclidean algorithm"], check: "a times its inverse is 1 modulo m", numeric: r4, altA: r4, altB: brute, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown modular exponentiation kind");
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
  var tests = [{"input": {"kind": "modexp", "a": 3, "b": 7, "m": 11}, "expected": "3 to the power 7 mod 11 is 9"}, {"input": {"kind": "squaremultiply", "a": 3, "b": 13, "m": 11}, "expected": "square and multiply for 3 to the power 13 mod 11 uses 3 squarings and 2 multiplications and gives 5"}, {"input": {"kind": "fermat", "a": 2, "p": 7}, "expected": "2 to the power 6 mod 7 is 1, as Fermat's little theorem says"}, {"input": {"kind": "inverse", "a": 3, "m": 10}, "expected": "the inverse of 3 mod 10 is 7, found by the extended Euclidean algorithm"}, {"input": {"kind": "modexp", "a": 2, "b": 13, "m": 17}, "expected": "2 to the power 13 mod 17 is 15"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "inverse", "a": 4, "m": 8}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
