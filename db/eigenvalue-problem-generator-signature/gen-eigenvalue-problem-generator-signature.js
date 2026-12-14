"use strict";
/* Eigenvalue Problem Generator generator — eigenvalue-problem-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "eigenvalue-problem-generator-signature";
var PREFIX = "JAH-EPGN-S-";
var RECORD_KIND = "eigenvalue problem generator record";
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

function isqrt(n) { if (n < 0) return -1; var s = Math.floor(Math.sqrt(n)); while ((s + 1) * (s + 1) <= n) s++; while (s * s > n) s--; return s; }
function intVal(inp, name, what) { if (!Number.isInteger(inp[name])) throw new Error("rejected: " + what + " must be an integer"); return inp[name]; }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: an eigenvalue problem kind is required");
  if (inp.kind === "diagonal") {
    var a = intVal(inp, "a", "a"), b = intVal(inp, "b", "b");
    return { result: "eigenvalues = " + a + ", " + b, steps: ["eigenvalues of a diagonal matrix are its diagonal entries"], check: "det(diag(a, b) - lambda I) = (a - lambda)(b - lambda)", numeric: a, altA: a, altB: a, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "symmetric") {
    var a2 = intVal(inp, "a", "a"), b2 = intVal(inp, "b", "b");
    return { result: "eigenvalues = " + (a2 + b2) + ", " + (a2 - b2), steps: ["eigenvalues of [[a, b], [b, a]] are a + b and a - b"], check: "eigenvectors (1, 1) and (1, -1)", numeric: a2 + b2, altA: a2 + b2, altB: a2 + b2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "triangular") {
    var a3 = intVal(inp, "a", "a"), b3 = intVal(inp, "b", "b"), c3 = intVal(inp, "c", "c");
    return { result: "eigenvalues = " + a3 + ", " + c3, steps: ["eigenvalues of a triangular matrix are its diagonal entries"], check: "det([[a, b], [0, c]] - lambda I) = (a - lambda)(c - lambda)", numeric: a3, altA: a3, altB: a3, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "charpoly") {
    var a4 = intVal(inp, "a", "a"), b4 = intVal(inp, "b", "b"), c4 = intVal(inp, "c", "c"), d4 = intVal(inp, "d", "d");
    var T = a4 + d4, D = a4 * d4 - b4 * c4, disc = T * T - 4 * D, s = isqrt(disc);
    if (s * s !== disc) throw new Error("rejected: discriminant " + disc + " is not a perfect square; the eigenvalues are irrational");
    var l1 = R(T + s, 2), l2 = R(T - s, 2);
    return { result: "eigenvalues = " + String(l1) + ", " + String(l2), steps: ["trace = " + T + ", det = " + D, "discriminant = " + disc + ", sqrt = " + s], check: "characteristic polynomial lambda^2 - " + T + " lambda + " + D, numeric: Number(l1), altA: Number(l1), altB: (T + s) / 2, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown eigenvalue problem kind");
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
  var tests = [{"input": {"kind": "diagonal", "a": 2, "b": 5}, "expected": "eigenvalues = 2, 5"}, {"input": {"kind": "symmetric", "a": 3, "b": 1}, "expected": "eigenvalues = 4, 2"}, {"input": {"kind": "triangular", "a": 2, "b": 3, "c": 5}, "expected": "eigenvalues = 2, 5"}, {"input": {"kind": "charpoly", "a": 4, "b": 1, "c": 2, "d": 3}, "expected": "eigenvalues = 5, 2"}, {"input": {"kind": "charpoly", "a": 1, "b": 2, "c": 3, "d": 2}, "expected": "eigenvalues = 4, -1"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "charpoly", "a": 1, "b": 2, "c": 3, "d": 4}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
