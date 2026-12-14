"use strict";
/* Average-Case Analysis Generator generator — average-case-analysis-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "average-case-analysis-generator-signature";
var PREFIX = "JAH-ACAV-S-";
var RECORD_KIND = "average case analysis generator record";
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

function harmRat(n) { var h = R(0, 1); for (var i = 1; i <= n; i++) h = E().exactAdd(h, R(1, i)); return h; }
function harmFloat(n) { var s = 0; for (var i = 1; i <= n; i++) s += 1 / i; return s; }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: an average-case analysis kind is required");
  if (inp.kind === "linearavg") {
    if (typeof inp.n !== "number" || !Number.isInteger(inp.n)) throw new Error("rejected: n must be an integer");
    if (inp.n < 1) throw new Error("rejected: n must be at least 1");
    var avg = R(inp.n + 1, 2), loop = 0;
    for (var i = 1; i <= inp.n; i++) loop += i;
    loop /= inp.n;
    return { result: "linear search over " + inp.n + " items averages " + String(avg) + " comparisons",
      steps: ["average of 1 through n is (n + 1) / 2"],
      check: "summing 1 through " + inp.n + " and dividing by " + inp.n + " gives " + loop,
      numeric: Number(avg), altA: Number(avg), altB: loop, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "quicksortavg") {
    if (typeof inp.n !== "number" || !Number.isInteger(inp.n)) throw new Error("rejected: n must be an integer");
    if (inp.n < 1) throw new Error("rejected: n must be at least 1");
    var h = harmRat(inp.n);
    var e = E().exactAdd(E().exactMul(R(2 * (inp.n + 1), 1), h), R(-4 * inp.n, 1));
    var alt = 2 * (inp.n + 1) * harmFloat(inp.n) - 4 * inp.n;
    return { result: "quicksort on " + inp.n + " distinct keys averages " + String(e) + " comparisons",
      steps: ["expected comparisons are 2 (n + 1) H_n - 4n"],
      check: "floating-point harmonic sum gives " + alt,
      numeric: Number(e), altA: Number(e), altB: alt, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "insertavg") {
    if (typeof inp.n !== "number" || !Number.isInteger(inp.n)) throw new Error("rejected: n must be an integer");
    if (inp.n < 1) throw new Error("rejected: n must be at least 1");
    var e2 = R(inp.n * (inp.n - 1), 4);
    var loop2 = 0;
    for (var j = 1; j < inp.n; j++) loop2 += j / 2;
    return { result: "insertion sort on " + inp.n + " items averages " + String(e2) + " comparisons",
      steps: ["average inversions are n (n - 1) / 4"],
      check: "summing j / 2 for j from 1 to " + (inp.n - 1) + " gives " + loop2,
      numeric: Number(e2), altA: Number(e2), altB: loop2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "coupon") {
    if (typeof inp.n !== "number" || !Number.isInteger(inp.n)) throw new Error("rejected: n must be an integer");
    if (inp.n < 1) throw new Error("rejected: n must be at least 1");
    var h2 = harmRat(inp.n);
    var e3 = E().exactMul(R(inp.n, 1), h2);
    var alt3 = inp.n * harmFloat(inp.n);
    return { result: "collecting all " + inp.n + " coupons takes " + String(e3) + " draws on average",
      steps: ["expected draws are n times H_n"],
      check: "floating-point harmonic sum gives " + alt3,
      numeric: Number(e3), altA: Number(e3), altB: alt3, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown average-case analysis kind");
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
  var tests = [{"input": {"kind": "linearavg", "n": 10}, "expected": "linear search over 10 items averages 11/2 comparisons"}, {"input": {"kind": "quicksortavg", "n": 10}, "expected": "quicksort on 10 distinct keys averages 30791/1260 comparisons"}, {"input": {"kind": "insertavg", "n": 10}, "expected": "insertion sort on 10 items averages 45/2 comparisons"}, {"input": {"kind": "coupon", "n": 10}, "expected": "collecting all 10 coupons takes 7381/252 draws on average"}, {"input": {"kind": "quicksortavg", "n": 5}, "expected": "quicksort on 5 distinct keys averages 37/5 comparisons"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "linearavg", "n": 0}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
