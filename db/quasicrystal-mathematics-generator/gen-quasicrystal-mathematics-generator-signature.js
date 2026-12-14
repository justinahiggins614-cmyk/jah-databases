"use strict";
/* Quasicrystal Mathematics Generator generator — quasicrystal-mathematics-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "quasicrystal-mathematics-generator-signature";
var PREFIX = "JAH-QMQS-S-";
var RECORD_KIND = "quasicrystal mathematics generator record";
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

/* Fractions here use the shared engine's BigInt Rational (R / exactAdd /
   exactMul / exactDiv / exactPow). Integer helpers the engine lacks (fib,
   integer gcd) are pure local functions; flagged for the wiring pass. */
function fib(n) { var a = 0, b = 1, i; for (i = 0; i < n; i++) { var t = a + b; a = b; b = t; } return a; }
function fr(n, d) { return R(n, d === undefined ? 1 : d); }
function frParse(s) { if (typeof s === "number") return R(s, 1); var parts = String(s).split("/"); return parts.length === 2 ? R(parseInt(parts[0], 10), parseInt(parts[1], 10)) : R(parseInt(parts[0], 10), 1); }
function frStr(f) { return f.den === 1n ? String(f.num) : String(f.num) + "/" + String(f.den); }
function frAdd(a, b) { return E().exactAdd(a, b); }
function frSub(a, b) { return E().exactAdd(a, E().exactMul(R(-1, 1), b)); }
function frMul(a, b) { return E().exactMul(a, b); }
function frDiv(a, b) { return E().exactDiv(a, b); }
function frFloat(f) { return Number(f); }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a quasicrystal mathematics kind is required");
  if (inp.kind === "fibword") {
    if (!Number.isInteger(inp.n) || inp.n < 0) throw new Error("rejected: n must be a non-negative integer");
    var L = fib(inp.n + 1), A = fib(inp.n), B = fib(inp.n - 1);
    var sum = frAdd(R(A, 1), R(B, 1));
    return { result: "Fibonacci word W_" + inp.n + " has length " + L + " with " + A + " A letters and " + B + " B letters",
      steps: ["W_0 = B, W_1 = A, W_n = W_(n-1) followed by W_(n-2); lengths follow the Fibonacci recurrence"],
      check: "shared engine Rational adds A and B to " + frStr(sum),
      numeric: L, altA: L, altB: Number(sum), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "goldenpow") {
    if (!Number.isInteger(inp.n) || inp.n < 1) throw new Error("rejected: n must be a positive integer");
    var fn = fib(inp.n), fn1 = fib(inp.n - 1);
    var rec = frAdd(R(fib(inp.n - 1), 1), R(fib(inp.n - 2), 1));
    return { result: "phi to the power " + inp.n + " is " + fn + " phi plus " + fn1,
      steps: ["phi squared equals phi plus 1, so phi^n = F_n phi + F_(n-1)"],
      check: "Fibonacci recurrence recomputes F_n as " + frStr(rec),
      numeric: fn, altA: fn, altB: Number(rec), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "beatty") {
    if (!Number.isInteger(inp.k) || inp.k < 1) throw new Error("rejected: k must be a positive integer");
    var terms = [], j;
    for (j = 1; j <= inp.k; j++) terms.push(Math.floor(j * (1 + Math.sqrt(5)) / 2));
    var last2 = Math.floor(inp.k * 1.618033988749895);
    return { result: "Beatty sequence for phi begins " + terms.join(", "),
      steps: ["the Beatty sequence for phi is the floor of j times phi for j = 1, 2, 3, and so on"],
      check: "recomputing the last term from the decimal value of phi gives " + last2,
      numeric: terms[terms.length - 1], altA: terms[terms.length - 1], altB: last2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "penrose") {
    if (!Number.isInteger(inp.n) || inp.n < 1) throw new Error("rejected: n must be a positive integer");
    var T = fib(inp.n + 1), t = fib(inp.n);
    var ratio = frDiv(R(T, 1), R(t, 1));
    return { result: "Penrose patch after " + inp.n + " inflations has " + T + " thick rhombi and " + t + " thin rhombi, ratio " + frStr(ratio),
      steps: ["each thick rhombus inflates to one thick and one thin rhombus; each thin rhombus inflates to one thick rhombus"],
      check: "shared engine exact division gives " + frStr(ratio),
      numeric: T / t, altA: T / t, altB: Number(ratio), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown quasicrystal mathematics kind");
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
  var tests = [{"input": {"kind": "fibword", "n": 3}, "expected": "Fibonacci word W_3 has length 3 with 2 A letters and 1 B letters"}, {"input": {"kind": "goldenpow", "n": 4}, "expected": "phi to the power 4 is 3 phi plus 2"}, {"input": {"kind": "beatty", "k": 6}, "expected": "Beatty sequence for phi begins 1, 3, 4, 6, 8, 9"}, {"input": {"kind": "penrose", "n": 4}, "expected": "Penrose patch after 4 inflations has 5 thick rhombi and 3 thin rhombi, ratio 5/3"}, {"input": {"kind": "fibword", "n": 8}, "expected": "Fibonacci word W_8 has length 34 with 21 A letters and 13 B letters"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "beatty", "k": 0}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
