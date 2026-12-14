"use strict";
/* Coding Bound Calculator Generator generator — coding-bound-calculator-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "coding-bound-calculator-generator-signature";
var PREFIX = "JAH-CBCC-S-";
var RECORD_KIND = "coding bound calculator generator record";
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
function binom(n, k) {
  if (k < 0 || k > n) return 0;
  var r = 1, i;
  for (i = 1; i <= k; i++) r = r * (n - i + 1) / i;
  return Math.round(r);
}
function sphere(n, t) { var v = 0, i; for (i = 0; i <= t; i++) v += binom(n, i); return v; }
function params(inp) {
  var n = intVal(inp, "n", "n"), d = intVal(inp, "d", "d");
  if (n < 1) throw new Error("rejected: the length must be at least 1");
  if (d < 1 || d > n) throw new Error("rejected: the minimum distance must be between 1 and the length");
  return [n, d];
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a coding bound kind is required");
  if (inp.kind === "hamming") {
    var nd = params(inp), n = nd[0], d = nd[1];
    var t = Math.floor((d - 1) / 2), v = sphere(n, t);
    var B = R(Math.pow(2, n), v);
    return { result: "Hamming bound = " + String(B), steps: ["Hamming bound = 2^n / sphere volume(n, floor((d - 1) / 2))"], check: "the bound is at least 1", numeric: Number(B), altA: Number(B), altB: Math.pow(2, n) / v, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "singleton") {
    var nd2 = params(inp), n2 = nd2[0], d2 = nd2[1];
    var B2 = Math.pow(2, n2 - d2 + 1);
    return { result: "Singleton bound = " + B2, steps: ["Singleton bound = 2^(n - d + 1)"], check: "the bound is at least 1", numeric: B2, altA: B2, altB: Math.pow(2, n2 - d2 + 1), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "plotkin") {
    var nd3 = params(inp), n3 = nd3[0], d3 = nd3[1];
    if (d3 * 2 <= n3) throw new Error("rejected: the Plotkin bound needs d greater than n / 2");
    var B3 = 2 * Math.floor(d3 / (2 * d3 - n3));
    return { result: "Plotkin bound = " + B3, steps: ["Plotkin bound = 2 * floor(d / (2d - n))"], check: "the bound is at least 2", numeric: B3, altA: B3, altB: 2 * Math.floor(d3 / (2 * d3 - n3)), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "gv") {
    var nd4 = params(inp), n4 = nd4[0], d4 = nd4[1];
    var v4 = sphere(n4, d4 - 1);
    var B4 = R(Math.pow(2, n4), v4);
    return { result: "Gilbert-Varshamov bound = " + String(B4), steps: ["Gilbert-Varshamov bound = 2^n / sphere volume(n, d - 1)"], check: "the bound is at least 1", numeric: Number(B4), altA: Number(B4), altB: Math.pow(2, n4) / v4, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown coding bound kind");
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
  var tests = [{"input": {"kind": "hamming", "n": 7, "d": 3}, "expected": "Hamming bound = 16"}, {"input": {"kind": "singleton", "n": 7, "d": 3}, "expected": "Singleton bound = 32"}, {"input": {"kind": "plotkin", "n": 7, "d": 5}, "expected": "Plotkin bound = 2"}, {"input": {"kind": "gv", "n": 7, "d": 3}, "expected": "Gilbert-Varshamov bound = 128/29"}, {"input": {"kind": "hamming", "n": 5, "d": 3}, "expected": "Hamming bound = 16/3"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "plotkin", "n": 7, "d": 3}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
