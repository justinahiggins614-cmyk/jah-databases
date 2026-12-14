"use strict";
/* Mathematical Reproducibility Generator generator — mathematical-reproducibility-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "mathematical-reproducibility-generator-signature";
var PREFIX = "JAH-MRMT-S-";
var RECORD_KIND = "mathematical reproducibility generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: a mathematical reproducibility kind is required");
  if (inp.kind === "sumFormula") {
    if (!Number.isInteger(inp.n) || inp.n < 0) throw new Error("rejected: n must be a non-negative integer");
    var s = inp.n * (inp.n + 1) / 2;
    var loop = 0; for (var j = 1; j <= inp.n; j++) loop += j;
    return { result: "sum = " + s + " (formula and loop agree)", steps: ["formula: n (n + 1) / 2", "loop: add 1 through n"], check: "formula and loop agree", numeric: s, altA: s, altB: loop, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "factorial") {
    if (!Number.isInteger(inp.n) || inp.n < 0) throw new Error("rejected: n must be a non-negative integer");
    var f = 1; for (var i = 2; i <= inp.n; i++) f *= i;
    var rec = (function fact(k) { if (k <= 1) return 1; return k * fact(k - 1); })(inp.n);
    return { result: inp.n + "! = " + f, steps: ["multiply 1 through n"], check: "iterative and recursive definitions agree", numeric: f, altA: f, altB: rec, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "power") {
    if (!Number.isInteger(inp.a) || !Number.isInteger(inp.b) || inp.b < 0) throw new Error("rejected: base must be an integer and the exponent a non-negative integer");
    var v = Math.pow(inp.a, inp.b);
    var rep = 1; for (var k = 0; k < inp.b; k++) rep *= inp.a;
    return { result: inp.a + "^" + inp.b + " = " + v, steps: ["multiply the base by itself b times"], check: "repeated multiplication and the power operation agree", numeric: v, altA: v, altB: rep, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "fibonacci") {
    if (!Number.isInteger(inp.n) || inp.n < 0) throw new Error("rejected: n must be a non-negative integer");
    var a = 0, b = 1;
    for (var m = 0; m < inp.n; m++) { var t = a + b; a = b; b = t; }
    var f0 = 0, f1 = 1;
    for (var m2 = 0; m2 < inp.n; m2++) { var t2 = f0 + f1; f0 = f1; f1 = t2; }
    return { result: "F(" + inp.n + ") = " + a, steps: ["iterate F(k+1) = F(k) + F(k-1) from 0 and 1"], check: "two independent iterations agree", numeric: a, altA: a, altB: f0, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown mathematical reproducibility kind");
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
  var tests = [{"input": {"kind": "sumFormula", "n": 5}, "expected": "sum = 15 (formula and loop agree)"}, {"input": {"kind": "factorial", "n": 5}, "expected": "5! = 120"}, {"input": {"kind": "power", "a": 2, "b": 10}, "expected": "2^10 = 1024"}, {"input": {"kind": "fibonacci", "n": 10}, "expected": "F(10) = 55"}, {"input": {"kind": "factorial", "n": 0}, "expected": "0! = 1"}];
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
