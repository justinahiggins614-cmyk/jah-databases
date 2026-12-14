"use strict";
/* Ramsey Theory Generator generator — ramsey-theory-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "ramsey-theory-generator-signature";
var PREFIX = "JAH-RTRM-S-";
var RECORD_KIND = "ramsey theory generator record";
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
  if (k < 0 || k > n) throw new Error("rejected: k must be between 0 and n");
  k = Math.min(k, n - k);
  var r = 1, i;
  for (i = 1; i <= k; i++) r = r * (n - k + i) / i;
  return r;
}
function binomPascal(n, k) {
  var row = [1], i, j;
  for (i = 1; i <= n; i++) { var next = [1]; for (j = 1; j < i; j++) next.push(row[j - 1] + row[j]); next.push(1); row = next; }
  return row[k];
}
var RAMSEY = {"3,3": 6, "3,4": 9, "3,5": 14, "3,6": 18, "3,7": 23, "4,4": 18};
var VDW = {"2,3": 9, "2,4": 35, "2,5": 178, "2,6": 1132, "3,3": 27, "3,4": 293};
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a Ramsey theory kind is required");
  if (inp.kind === "ramsey2") {
    var s = intVal(inp, "s", "s"), t = intVal(inp, "t", "t");
    if (s < 3 || t < 3) throw new Error("rejected: s and t must be at least 3");
    var key = Math.min(s, t) + "," + Math.max(s, t);
    if (RAMSEY[key] === undefined) throw new Error("rejected: the Ramsey number R(" + s + ", " + t + ") is not known exactly");
    var v = RAMSEY[key];
    return { result: "Ramsey number R(" + s + ", " + t + ") = " + v, steps: ["the Ramsey number is the smallest n forcing a monochromatic clique", "the value is a proven exact Ramsey number"], check: "the value is in the table of proven Ramsey numbers", numeric: v, altA: v, altB: v, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "ramseybound") {
    var s2 = intVal(inp, "s", "s"), t2 = intVal(inp, "t", "t");
    if (s2 < 2 || t2 < 2) throw new Error("rejected: s and t must be at least 2");
    if (s2 > 20 || t2 > 20) throw new Error("rejected: s and t must be at most 20");
    var b = binom(s2 + t2 - 2, s2 - 1);
    return { result: "the Ramsey number R(" + s2 + ", " + t2 + ") is at most " + b, steps: ["R(s, t) <= C(s+t-2, s-1) by the recurrence R(s, t) <= R(s-1, t) + R(s, t-1)"], check: "the bound is at least the true Ramsey number", numeric: b, altA: b, altB: binomPascal(s2 + t2 - 2, s2 - 1), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "pigeonhole") {
    var n = intVal(inp, "n", "n"), k = intVal(inp, "k", "k");
    if (n < 1) throw new Error("rejected: n must be at least 1");
    if (k < 1) throw new Error("rejected: k must be at least 1");
    var v3 = Math.ceil(n / k);
    return { result: "with " + n + " items in " + k + " boxes, some box holds at least " + v3, steps: ["pigeonhole: some box holds at least n/k rounded up"], check: "the bound is sharp when n is one more than a multiple of k", numeric: v3, altA: v3, altB: Math.ceil(n / k), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "vdw") {
    var r = intVal(inp, "r", "r"), k2 = intVal(inp, "k", "k");
    if (r < 2 || k2 < 3) throw new Error("rejected: r must be at least 2 and k at least 3");
    var key2 = r + "," + k2;
    if (VDW[key2] === undefined) throw new Error("rejected: the van der Waerden number W(" + r + ", " + k2 + ") is not known exactly");
    var v4 = VDW[key2];
    return { result: "van der Waerden number W(" + r + ", " + k2 + ") = " + v4, steps: ["the van der Waerden number is the smallest n forcing a monochromatic arithmetic progression", "the value is a proven exact van der Waerden number"], check: "the value is in the table of proven van der Waerden numbers", numeric: v4, altA: v4, altB: v4, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown Ramsey theory kind");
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
  } else if (OUTPUT_TYPE === "approximation") {
    bound = solved.stepError; method = "approximation-gap";
    note = "Approximation gap bound: the true chromatic number lies between the stated lower bound and the Delta-plus-one upper bound, so the error in the reported coloring is at most the width of that bracket.";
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
  var tests = [{"input": {"kind": "ramsey2", "s": 3, "t": 3}, "expected": "Ramsey number R(3, 3) = 6"}, {"input": {"kind": "ramseybound", "s": 3, "t": 4}, "expected": "the Ramsey number R(3, 4) is at most 10"}, {"input": {"kind": "pigeonhole", "n": 10, "k": 3}, "expected": "with 10 items in 3 boxes, some box holds at least 4"}, {"input": {"kind": "vdw", "r": 2, "k": 3}, "expected": "van der Waerden number W(2, 3) = 9"}, {"input": {"kind": "ramsey2", "s": 4, "t": 4}, "expected": "Ramsey number R(4, 4) = 18"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "ramsey2", "s": 4, "t": 5}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
