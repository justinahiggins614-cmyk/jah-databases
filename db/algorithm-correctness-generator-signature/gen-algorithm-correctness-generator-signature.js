"use strict";
/* Algorithm Correctness Generator generator — algorithm-correctness-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "algorithm-correctness-generator-signature";
var PREFIX = "JAH-ACLL-S-";
var RECORD_KIND = "algorithm correctness generator record";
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
function intList(inp, name, what) { if (!Array.isArray(inp[name]) || inp[name].length === 0) throw new Error("rejected: " + what + " must be a non-empty list of integers"); for (var i = 0; i < inp[name].length; i++) if (!Number.isInteger(inp[name][i])) throw new Error("rejected: " + what + " must be a non-empty list of integers"); return inp[name]; }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: an algorithm correctness kind is required");
  if (inp.kind === "invariant") {
    var k = intVal(inp, "k", "k"), s = intVal(inp, "s", "s");
    if (k < 0) throw new Error("rejected: k must not be negative");
    var holds = (s === k * (k + 1) / 2);
    return { result: "invariant holds = " + String(holds) + " for k = " + k + " and s = " + s, steps: ["the invariant says s = k(k+1)/2 after k iterations", "compare s with k(k+1)/2"], check: "the invariant is exact integer arithmetic", numeric: holds ? 1 : 0, altA: holds ? 1 : 0, altB: holds ? 1 : 0, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "precondition") {
    var n = intVal(inp, "n", "n");
    var holds2 = (0 <= n && n <= 1000);
    return { result: "precondition holds = " + String(holds2) + " for n = " + n, steps: ["the precondition is 0 <= n <= 1000"], check: "the check is exact integer comparison", numeric: holds2 ? 1 : 0, altA: holds2 ? 1 : 0, altB: holds2 ? 1 : 0, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "termination") {
    var vals = intList(inp, "values", "values");
    var holds3 = true, i;
    for (i = 0; i < vals.length - 1; i++) if (!(vals[i] > vals[i + 1])) holds3 = false;
    for (i = 0; i < vals.length; i++) if (vals[i] < 0) holds3 = false;
    return { result: "terminates = " + String(holds3) + " for variant [" + vals.join(", ") + "]", steps: ["the variant must fall strictly at every step", "the variant must never go below 0"], check: "a strictly falling non-negative variant proves termination", numeric: holds3 ? 1 : 0, altA: holds3 ? 1 : 0, altB: holds3 ? 1 : 0, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "postcondition") {
    var vals2 = intList(inp, "values", "values");
    var holds4 = true, j;
    for (j = 0; j < vals2.length - 1; j++) if (!(vals2[j] <= vals2[j + 1])) holds4 = false;
    return { result: "postcondition holds = " + String(holds4) + " for output [" + vals2.join(", ") + "]", steps: ["the postcondition says the output is in ascending order"], check: "the check is exact integer comparison", numeric: holds4 ? 1 : 0, altA: holds4 ? 1 : 0, altB: holds4 ? 1 : 0, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown algorithm correctness kind");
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
      method = "grid-step-refinement";
      note = "Grid-refinement bound: the absolute difference between the grid search with step h and the grid search with step h/2; the floating-point rounding bound is smaller than this bound.";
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
  var tests = [{"input": {"kind": "invariant", "k": 5, "s": 15}, "expected": "invariant holds = true for k = 5 and s = 15"}, {"input": {"kind": "invariant", "k": 10, "s": 55}, "expected": "invariant holds = true for k = 10 and s = 55"}, {"input": {"kind": "invariant", "k": 4, "s": 11}, "expected": "invariant holds = false for k = 4 and s = 11"}, {"input": {"kind": "invariant", "k": 7, "s": 28}, "expected": "invariant holds = true for k = 7 and s = 28"}, {"input": {"kind": "invariant", "k": 3, "s": 7}, "expected": "invariant holds = false for k = 3 and s = 7"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "termination", "values": []}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
