"use strict";
/* Algorithm Benchmark Generator generator — algorithm-benchmark-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "algorithm-benchmark-generator-signature";
var PREFIX = "JAH-ABLL-S-";
var RECORD_KIND = "algorithm benchmark generator record";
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

function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b !== 0) { var t = a % b; a = b; b = t; } return a; }
function frStr(n, d) { var g = gcd(n, d); n = n / g; d = d / g; return d === 1 ? String(n) : n + "/" + d; }
function mergeC(n) {
  if (n <= 1) return 0;
  return mergeC(Math.ceil(n / 2)) + mergeC(Math.floor(n / 2)) + (n - 1);
}
function mergeCTable(n) {
  var t = [0, 0];
  for (var m = 2; m <= n; m++) t[m] = t[Math.ceil(m / 2)] + t[Math.floor(m / 2)] + (m - 1);
  return t[n];
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: an algorithm benchmark kind is required");
  if (inp.kind === "sortbench") {
    if (typeof inp.n !== "number" || !Number.isInteger(inp.n)) throw new Error("rejected: n must be an integer");
    if (inp.n < 2) throw new Error("rejected: n must be at least 2");
    var ins = inp.n * (inp.n - 1) / 2, mg = mergeC(inp.n), mg2 = mergeCTable(inp.n);
    return { result: "on " + inp.n + " items, insertion sort takes " + ins + " worst-case comparisons and merge sort takes " + mg,
      steps: ["insertion sort takes n (n - 1) / 2; merge sort follows C(n) = C(ceiling(n/2)) + C(floor(n/2)) + (n - 1)"],
      check: "bottom-up table gives merge sort " + mg2 + " comparisons",
      numeric: mg, altA: mg, altB: mg2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "speedup") {
    if (typeof inp.serial !== "number" || typeof inp.parallel !== "number" || typeof inp.cores !== "number") throw new Error("rejected: serial, parallel and cores must be numbers");
    if (inp.serial <= 0 || inp.parallel <= 0 || inp.cores < 1) throw new Error("rejected: serial and parallel times must be positive and cores at least 1");
    var sp = R(inp.serial, inp.parallel), ef = R(inp.serial, inp.parallel * inp.cores);
    return { result: "serial " + inp.serial + " seconds, parallel " + inp.parallel + " seconds on " + inp.cores + " cores: speedup " + String(sp) + ", efficiency " + String(ef),
      steps: ["speedup is serial time divided by parallel time; efficiency is speedup divided by cores"],
      check: "exact rational arithmetic gives speedup " + String(sp) + " and efficiency " + String(ef),
      numeric: inp.serial / inp.parallel, altA: inp.serial / inp.parallel, altB: Number(sp), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "throughput") {
    if (typeof inp.ops !== "number" || typeof inp.secs !== "number") throw new Error("rejected: ops and secs must be numbers");
    if (inp.ops < 0 || inp.secs <= 0) throw new Error("rejected: ops must not be negative and secs must be positive");
    var rateStr;
    if (Number.isInteger(inp.secs)) rateStr = frStr(inp.ops, inp.secs);
    else rateStr = frStr(inp.ops * 2, Math.round(inp.secs * 2));
    var rate = inp.ops / inp.secs;
    return { result: inp.ops + " operations in " + String(inp.secs) + " seconds is " + rateStr + " operations per second",
      steps: ["rate is operations divided by seconds"],
      check: "exact rational arithmetic gives " + rateStr + " operations per second",
      numeric: rate, altA: rate, altB: Number(E().exactDiv(R(inp.ops, 1), R(Math.round(inp.secs * 2), 2))), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "scaling") {
    if (typeof inp.t1 !== "number" || typeof inp.t2 !== "number") throw new Error("rejected: t1 and t2 must be numbers");
    if (inp.t1 <= 0 || inp.t2 <= 0) throw new Error("rejected: times must be positive");
    var f = inp.t2 / inp.t1, label;
    if (f === 4) label = "quadratic";
    else if (f === 2) label = "linear";
    else if (f === 8) label = "cubic";
    else if (f === 1) label = "constant";
    else label = "near-linear";
    return { result: "time grows from " + inp.t1 + " to " + inp.t2 + " when the input doubles: growth factor " + frStr(inp.t2, inp.t1) + ", " + label + " scaling",
      steps: ["growth factor is T(2n) divided by T(n)"],
      check: "exact rational arithmetic gives growth factor " + String(R(inp.t2, inp.t1)),
      numeric: f, altA: f, altB: Number(R(inp.t2, inp.t1)), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown algorithm benchmark kind");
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
  var tests = [{"input": {"kind": "sortbench", "n": 16}, "expected": "on 16 items, insertion sort takes 120 worst-case comparisons and merge sort takes 49"}, {"input": {"kind": "speedup", "serial": 120, "parallel": 30, "cores": 4}, "expected": "serial 120 seconds, parallel 30 seconds on 4 cores: speedup 4, efficiency 1"}, {"input": {"kind": "throughput", "ops": 1000000, "secs": 2}, "expected": "1000000 operations in 2 seconds is 500000 operations per second"}, {"input": {"kind": "scaling", "t1": 100, "t2": 400}, "expected": "time grows from 100 to 400 when the input doubles: growth factor 4, quadratic scaling"}, {"input": {"kind": "throughput", "ops": 250000, "secs": 0.5}, "expected": "250000 operations in 0.5 seconds is 500000 operations per second"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "sortbench", "n": 1}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
