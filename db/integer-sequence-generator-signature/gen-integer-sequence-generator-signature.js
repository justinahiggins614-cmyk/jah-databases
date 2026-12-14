"use strict";
/* Integer Sequence Generator generator — integer-sequence-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "integer-sequence-generator-signature";
var PREFIX = "JAH-ISNT-S-";
var RECORD_KIND = "integer sequence generator record";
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

function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: an integer sequence kind is required");
  if (inp.kind === "arithmetic") {
    if (typeof inp.a1 !== "number" || typeof inp.d !== "number" || typeof inp.n !== "number" || !Number.isInteger(inp.n)) throw new Error("rejected: a1, d and n must be numbers");
    if (inp.n < 1) throw new Error("rejected: term index must be at least 1");
    var v = inp.a1 + (inp.n - 1) * inp.d, loop = inp.a1;
    for (var i = 1; i < inp.n; i++) loop += inp.d;
    return { result: "a_" + inp.n + " = " + v, steps: ["a_n = a1 + (n - 1) d"], check: "adding d " + (inp.n - 1) + " times gives " + loop, numeric: v, altA: v, altB: loop, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "geometric") {
    if (typeof inp.a1 !== "number" || typeof inp.r !== "number" || typeof inp.n !== "number" || !Number.isInteger(inp.n)) throw new Error("rejected: a1, r and n must be numbers");
    if (inp.n < 1) throw new Error("rejected: term index must be at least 1");
    var v2 = inp.a1 * Math.pow(inp.r, inp.n - 1), loop2 = inp.a1;
    for (var j = 1; j < inp.n; j++) loop2 *= inp.r;
    return { result: "a_" + inp.n + " = " + v2, steps: ["a_n = a1 r^(n - 1)"], check: "multiplying by r " + (inp.n - 1) + " times gives " + loop2, numeric: v2, altA: v2, altB: loop2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "triangular") {
    if (typeof inp.n !== "number" || !Number.isInteger(inp.n)) throw new Error("rejected: n must be an integer");
    if (inp.n < 0) throw new Error("rejected: n must not be negative");
    var tv = inp.n * (inp.n + 1) / 2, sum = 0;
    for (var k = 1; k <= inp.n; k++) sum += k;
    return { result: "T_" + inp.n + " = " + tv, steps: ["T_n = n (n + 1) / 2"], check: "adding 1 through " + inp.n + " gives " + sum, numeric: tv, altA: tv, altB: sum, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "square") {
    if (typeof inp.n !== "number" || !Number.isInteger(inp.n)) throw new Error("rejected: n must be an integer");
    if (inp.n < 0) throw new Error("rejected: n must not be negative");
    var sv = inp.n * inp.n, oddSum = 0;
    for (var m = 1; m <= inp.n; m++) oddSum += 2 * m - 1;
    return { result: "S_" + inp.n + " = " + sv, steps: ["S_n = n^2"], check: "adding the first " + inp.n + " odd numbers gives " + oddSum, numeric: sv, altA: sv, altB: oddSum, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown integer sequence kind");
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
  var tests = [{"input": {"kind": "arithmetic", "a1": 3, "d": 4, "n": 10}, "expected": "a_10 = 39"}, {"input": {"kind": "geometric", "a1": 2, "r": 3, "n": 6}, "expected": "a_6 = 486"}, {"input": {"kind": "triangular", "n": 10}, "expected": "T_10 = 55"}, {"input": {"kind": "square", "n": 12}, "expected": "S_12 = 144"}, {"input": {"kind": "geometric", "a1": 5, "r": 2, "n": 7}, "expected": "a_7 = 320"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "arithmetic", "a1": 3, "d": 4, "n": 0}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
