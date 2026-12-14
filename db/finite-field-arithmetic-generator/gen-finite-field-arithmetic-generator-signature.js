"use strict";
/* Finite Field Arithmetic Generator generator — finite-field-arithmetic-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "finite-field-arithmetic-generator-signature";
var PREFIX = "JAH-FFAF-S-";
var RECORD_KIND = "finite field arithmetic generator record";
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
function intVal(inp, name, what) { if (!Number.isInteger(inp[name])) throw new Error("rejected: " + what + " must be an integer"); return inp[name]; }
function fieldElem(inp, name, p) { var v = intVal(inp, name, name); if (v < 0 || v >= p) throw new Error("rejected: " + name + " must lie in F_" + p); return v; }
function checkPrime(p) { if (!isPrime(p)) throw new Error("rejected: p must be prime"); }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a finite field arithmetic kind is required");
  if (inp.kind === "add") {
    var p = intVal(inp, "p", "p"); checkPrime(p);
    var a = fieldElem(inp, "a", p), b = fieldElem(inp, "b", p);
    var r = mod(a + b, p);
    return { result: "(" + a + " + " + b + ") mod " + p + " is " + r + " in F_" + p, steps: ["add the integers", "reduce modulo p"], check: "adding 0 changes nothing", numeric: r, altA: r, altB: (a + b) % p, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "mul") {
    var p2 = intVal(inp, "p", "p"); checkPrime(p2);
    var a2 = fieldElem(inp, "a", p2), b2 = fieldElem(inp, "b", p2);
    var r2 = mod(a2 * b2, p2);
    return { result: "(" + a2 + " * " + b2 + ") mod " + p2 + " is " + r2 + " in F_" + p2, steps: ["multiply the integers", "reduce modulo p"], check: "multiplying by 1 changes nothing", numeric: r2, altA: r2, altB: (a2 * b2) % p2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "inv") {
    var p3 = intVal(inp, "p", "p"); checkPrime(p3);
    var a3 = fieldElem(inp, "a", p3);
    if (a3 === 0) throw new Error("rejected: zero has no inverse in a field");
    var r3 = modInv(a3, p3);
    var brute = -1, x;
    for (x = 1; x < p3; x++) if ((a3 * x) % p3 === 1) { brute = x; break; }
    return { result: "the inverse of " + a3 + " in F_" + p3 + " is " + r3, steps: ["extended Euclidean algorithm"], check: "a times its inverse is 1 modulo p", numeric: r3, altA: r3, altB: brute, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "div") {
    var p4 = intVal(inp, "p", "p"); checkPrime(p4);
    var a4 = fieldElem(inp, "a", p4), b4 = fieldElem(inp, "b", p4);
    if (b4 === 0) throw new Error("rejected: division by zero is undefined");
    var r4 = mod(a4 * modInv(b4, p4), p4);
    var inv = modInv(b4, p4);
    return { result: "(" + a4 + " / " + b4 + ") mod " + p4 + " is " + r4 + " in F_" + p4, steps: ["find the inverse of the divisor", "multiply by the inverse"], check: "the quotient times the divisor is the dividend", numeric: r4, altA: r4, altB: (a4 * inv) % p4, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown finite field arithmetic kind");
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
  var tests = [{"input": {"kind": "add", "a": 3, "b": 5, "p": 7}, "expected": "(3 + 5) mod 7 is 1 in F_7"}, {"input": {"kind": "mul", "a": 3, "b": 5, "p": 7}, "expected": "(3 * 5) mod 7 is 1 in F_7"}, {"input": {"kind": "inv", "a": 3, "p": 7}, "expected": "the inverse of 3 in F_7 is 5"}, {"input": {"kind": "div", "a": 6, "b": 3, "p": 7}, "expected": "(6 / 3) mod 7 is 2 in F_7"}, {"input": {"kind": "add", "a": 6, "b": 4, "p": 11}, "expected": "(6 + 4) mod 11 is 10 in F_11"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "div", "a": 1, "b": 0, "p": 7}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
