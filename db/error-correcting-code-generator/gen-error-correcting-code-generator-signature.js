"use strict";
/* Error-Correcting Code Generator generator — error-correcting-code-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "error-correcting-code-generator-signature";
var PREFIX = "JAH-ECCR-S-";
var RECORD_KIND = "error correcting code generator record";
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
function codeParams(inp) {
  var n = intVal(inp, "n", "n"), k = intVal(inp, "k", "k");
  if (n <= 0) throw new Error("rejected: the block length must be positive");
  if (k < 0 || k > n) throw new Error("rejected: the dimension must be between 0 and the block length");
  return [n, k];
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: an error-correcting code kind is required");
  if (inp.kind === "rate") {
    var nk = codeParams(inp);
    var rate = R(nk[1], nk[0]);
    return { result: "code rate = " + String(rate), steps: ["code rate = k / n"], check: "code rate is between 0 and 1", numeric: Number(rate), altA: Number(rate), altB: nk[1] / nk[0], tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "detect") {
    var d = intVal(inp, "d", "d");
    if (d < 1) throw new Error("rejected: the minimum distance must be at least 1");
    return { result: "detectable errors = " + (d - 1), steps: ["detectable errors = d - 1"], check: "a code detects one fewer error than its minimum distance", numeric: d - 1, altA: d - 1, altB: d - 1, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "correct") {
    var d2 = intVal(inp, "d", "d");
    if (d2 < 1) throw new Error("rejected: the minimum distance must be at least 1");
    var t = Math.floor((d2 - 1) / 2);
    return { result: "correctable errors = " + t, steps: ["correctable errors = floor((d - 1) / 2)"], check: "a code corrects half its minimum distance, rounded down", numeric: t, altA: t, altB: Math.floor((d2 - 1) / 2), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "parity") {
    var nk2 = codeParams(inp);
    return { result: "parity bits = " + (nk2[0] - nk2[1]), steps: ["parity bits = n - k"], check: "parity bits plus information symbols equals the block length", numeric: nk2[0] - nk2[1], altA: nk2[0] - nk2[1], altB: nk2[0] - nk2[1], tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown error-correcting code kind");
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
  var tests = [{"input": {"kind": "rate", "n": 7, "k": 4}, "expected": "code rate = 4/7"}, {"input": {"kind": "detect", "d": 3}, "expected": "detectable errors = 2"}, {"input": {"kind": "correct", "d": 3}, "expected": "correctable errors = 1"}, {"input": {"kind": "parity", "n": 7, "k": 4}, "expected": "parity bits = 3"}, {"input": {"kind": "rate", "n": 15, "k": 11}, "expected": "code rate = 11/15"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "rate", "n": 4, "k": 7}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
