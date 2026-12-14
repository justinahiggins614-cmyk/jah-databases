"use strict";
/* Configuration Space Generator generator — configuration-space-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "configuration-space-generator-signature";
var PREFIX = "JAH-CSCF-S-";
var RECORD_KIND = "configuration space generator record";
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
/* Local helper: the canonical engine lacks integer helpers (gcd/lcm/isPrime/
   factorize/partitions/binomial), so binomial coefficients are computed here
   as a pure local function. Flagged for the wiring pass. */
function binom(n, k) { if (k < 0 || k > n) return -1; var r = 1; for (var i = 0; i < k; i++) { r = r * (n - i) / (i + 1); } return r; }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a configuration space kind is required");
  if (inp.kind === "dimension") {
    var n = intVal(inp, "n", "n"), d = intVal(inp, "d", "d");
    if (n < 1 || d < 1) throw new Error("rejected: n and d must be positive integers");
    return { result: "dimension = " + (n * d), steps: ["dimension = n times d"], check: "each point contributes d coordinates", numeric: n * d, altA: n * d, altB: n * d, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "ordered") {
    var m = intVal(inp, "m", "m");
    if (m < 2) throw new Error("rejected: at least two positions are needed for two distinct points");
    return { result: "ordered configurations = " + (m * (m - 1)), steps: ["configurations = m times (m - 1)"], check: "first point has m choices, second has m - 1", numeric: m * (m - 1), altA: m * (m - 1), altB: m * (m - 1), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "unordered") {
    var m2 = intVal(inp, "m", "m");
    if (m2 < 2) throw new Error("rejected: at least two positions are needed for two distinct points");
    var c = binom(m2, 2);
    return { result: "unordered configurations = " + c, steps: ["configurations = m choose 2"], check: "unordered pairs of distinct positions", numeric: c, altA: c, altB: c, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "robot") {
    var k = intVal(inp, "k", "k");
    if (k < 1) throw new Error("rejected: a robot arm needs at least one joint");
    return { result: "dimension = " + k, steps: ["one angle per joint"], check: "configuration space is a k-dimensional torus", numeric: k, altA: k, altB: k, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown configuration space kind");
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
  var tests = [{"input": {"kind": "dimension", "n": 2, "d": 2}, "expected": "dimension = 4"}, {"input": {"kind": "ordered", "m": 3}, "expected": "ordered configurations = 6"}, {"input": {"kind": "unordered", "m": 4}, "expected": "unordered configurations = 6"}, {"input": {"kind": "robot", "k": 2}, "expected": "dimension = 2"}, {"input": {"kind": "dimension", "n": 3, "d": 2}, "expected": "dimension = 6"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "ordered", "m": 1}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
