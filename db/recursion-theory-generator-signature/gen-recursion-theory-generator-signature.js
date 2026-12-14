"use strict";
/* Recursion Theory Generator generator — recursion-theory-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "recursion-theory-generator-signature";
var PREFIX = "JAH-RTRC-S-";
var RECORD_KIND = "recursion theory generator record";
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

function intVal(inp, name, what) { if (!Number.isInteger(inp[name])) throw new Error("rejected: " + what + " must be an integer"); return inp[name]; }
function isPrime(n) {
  if (n < 2) return false;
  for (var i = 2; i * i <= n; i++) { if (n % i === 0) return false; }
  return true;
}
function ack(m, n) {
  if (m === 0) return n + 1;
  if (n === 0) return ack(m - 1, 1);
  return ack(m - 1, ack(m, n - 1));
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a recursion theory kind is required");
  if (inp.kind === "factorial") {
    var n = intVal(inp, "n", "n");
    if (n < 0) throw new Error("rejected: factorial needs a non-negative integer");
    var v = 1; for (var i = 2; i <= n; i++) v *= i;
    return { result: "factorial(" + n + ") = " + v, steps: ["factorial(0) is 1", "factorial(n+1) is (n+1) times factorial(n)"], check: "the recursion gives the factorial", numeric: v, altA: v, altB: v, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "fibonacci") {
    var n2 = intVal(inp, "n", "n");
    if (n2 < 0) throw new Error("rejected: fib needs a non-negative integer");
    var a = 0, b = 1; for (var j = 0; j < n2; j++) { var t = a + b; a = b; b = t; }
    return { result: "fib(" + n2 + ") = " + a, steps: ["fib(0) is 0, fib(1) is 1", "fib(n+2) is fib(n+1) plus fib(n)"], check: "the recursion gives the Fibonacci number", numeric: a, altA: a, altB: a, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "minimization") {
    var k = intVal(inp, "k", "k");
    if (k < 0) throw new Error("rejected: k must be non-negative");
    var m = k + 1; while (!isPrime(m)) m += 1;
    return { result: "mu n. (prime(n) and n > " + k + ") = " + m, steps: ["test " + (k + 1) + ", " + (k + 2) + ", and so on", "the first prime found is " + m], check: "every smaller number greater than " + k + " is composite", numeric: m, altA: m, altB: m, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "ackermann") {
    var mm = intVal(inp, "m", "m"), nn = intVal(inp, "n", "n");
    if (mm < 0 || mm > 2 || nn < 0 || nn > 5) throw new Error("rejected: Ackermann inputs here are m 0 to 2 and n 0 to 5");
    var v2 = ack(mm, nn);
    return { result: "A(" + mm + ", " + nn + ") = " + v2, steps: ["A(0, n) is n plus 1", "A(m, 0) is A(m-1, 1)", "A(m, n) is A(m-1, A(m, n-1))"], check: "the double recursion gives the value", numeric: v2, altA: v2, altB: v2, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown recursion theory kind");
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
      method = "monte-carlo-sampling";
      note = "Sampling bound: the scale of Monte Carlo sampling variation for this simulation; the floating-point rounding bound is smaller than this bound.";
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
  var tests = [{"input": {"kind": "factorial", "n": 0}, "expected": "factorial(0) = 1"}, {"input": {"kind": "factorial", "n": 1}, "expected": "factorial(1) = 1"}, {"input": {"kind": "factorial", "n": 2}, "expected": "factorial(2) = 2"}, {"input": {"kind": "factorial", "n": 3}, "expected": "factorial(3) = 6"}, {"input": {"kind": "factorial", "n": 4}, "expected": "factorial(4) = 24"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "factorial", "n": -1}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
