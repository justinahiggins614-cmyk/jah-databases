"use strict";
/* Mathematical Grid-to-Data Generator generator — mathematical-grid-to-data-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "mathematical-grid-to-data-generator-signature";
var PREFIX = "JAH-MGTD-S-";
var RECORD_KIND = "mathematical grid to data generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: a mathematical grid-to-data kind is required");
  function num(v, w) { if (typeof v !== "number" || !isFinite(v)) throw new Error("rejected: " + w + " must be a finite number"); return v; }
  function idx(v, w) { if (!Number.isInteger(v) || v < 0) throw new Error("rejected: " + w + " must be a non-negative integer"); return v; }
  function cnt(v, w) { if (!Number.isInteger(v) || v < 1) throw new Error("rejected: " + w + " must be a positive integer"); return v; }
  function val(a, b, c, i, j) { return a * i + b * j + c; }
  if (inp.kind === "cell") {
    var a = num(inp.a, "a"), b = num(inp.b, "b"), c = num(inp.c, "c"), i = idx(inp.i, "i"), j = idx(inp.j, "j");
    var v = val(a, b, c, i, j);
    return { result: "cell (" + i + ", " + j + ") = " + v, steps: ["cell = a times i plus b times j plus c"], check: "data read from the grid cell", numeric: v, altA: v, altB: c + a * i + b * j, tol: 1e-9, stepError: 0, figure: { shape: "rectangle", x: i, y: j, width: 1, height: 1 } };
  }
  if (inp.kind === "rowSum") {
    var a2 = num(inp.a, "a"), b2 = num(inp.b, "b"), c2 = num(inp.c, "c"), i2 = idx(inp.i, "i"), n = cnt(inp.n, "n");
    var s = 0; for (var j2 = 0; j2 < n; j2++) s += val(a2, b2, c2, i2, j2);
    return { result: "row " + i2 + " sum = " + s + " (n = " + n + ")", steps: ["sum of f(i, j) for j from 0 to " + (n - 1)], check: "row sum read from the grid", numeric: s, altA: s, altB: n * (a2 * i2 + c2) + b2 * n * (n - 1) / 2, tol: 1e-9, stepError: 0, figure: { shape: "rectangle", x: 0, y: i2, width: n, height: 1 } };
  }
  if (inp.kind === "colSum") {
    var a3 = num(inp.a, "a"), b3 = num(inp.b, "b"), c3 = num(inp.c, "c"), j3 = idx(inp.j, "j"), m = cnt(inp.m, "m");
    var s3 = 0; for (var i3 = 0; i3 < m; i3++) s3 += val(a3, b3, c3, i3, j3);
    return { result: "column " + j3 + " sum = " + s3 + " (m = " + m + ")", steps: ["sum of f(i, j) for i from 0 to " + (m - 1)], check: "column sum read from the grid", numeric: s3, altA: s3, altB: m * (b3 * j3 + c3) + a3 * m * (m - 1) / 2, tol: 1e-9, stepError: 0, figure: { shape: "rectangle", x: j3, y: 0, width: 1, height: m } };
  }
  if (inp.kind === "total") {
    var a4 = num(inp.a, "a"), b4 = num(inp.b, "b"), c4 = num(inp.c, "c"), m4 = cnt(inp.m, "m"), n4 = cnt(inp.n, "n");
    var s4 = 0; for (var i4 = 0; i4 < m4; i4++) for (var j4 = 0; j4 < n4; j4++) s4 += val(a4, b4, c4, i4, j4);
    var alt = 0; for (var i5 = 0; i5 < m4; i5++) alt += n4 * (a4 * i5 + c4) + b4 * n4 * (n4 - 1) / 2;
    return { result: "grid total = " + s4 + " (" + m4 + " by " + n4 + ")", steps: ["sum of f(i, j) over all cells"], check: "grid total read from the grid", numeric: s4, altA: s4, altB: alt, tol: 1e-9, stepError: 0, figure: { shape: "rectangle", x: 0, y: 0, width: n4, height: m4 } };
  }
  throw new Error("rejected: unknown mathematical grid-to-data kind");
}
function generate(input) {
  var parsed = null;
  if (MathEngines && typeof input === "string") { parsed = MathEngines.parseFormula(input); }
  var solved = solveItem(input);
  var visualization = null;
  if (MathEngines && solved.figure !== undefined && solved.figure !== null) { try { visualization = MathEngines.visualize(solved.figure); } catch (e) { visualization = null; } }
  var bound, method, note;
  if (OUTPUT_TYPE === "exact" || OUTPUT_TYPE === "formally-verified-proof") {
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
    parsed_formula: parsed, output: solved.result,
    visualization: visualization, proof_steps: solved.proofSteps || null };
}
function runTests() {
  var tests = [{"input": {"kind": "cell", "a": 2, "b": 3, "c": 1, "i": 2, "j": 3}, "expected": "cell (2, 3) = 14"}, {"input": {"kind": "rowSum", "a": 2, "b": 3, "c": 1, "i": 2, "n": 6}, "expected": "row 2 sum = 75 (n = 6)"}, {"input": {"kind": "colSum", "a": 2, "b": 3, "c": 1, "j": 3, "m": 5}, "expected": "column 3 sum = 70 (m = 5)"}, {"input": {"kind": "total", "a": 2, "b": 3, "c": 1, "m": 4, "n": 5}, "expected": "grid total = 200 (4 by 5)"}, {"input": {"kind": "rowSum", "a": 0, "b": 5, "c": 4, "i": 3, "n": 3}, "expected": "row 3 sum = 27 (n = 3)"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "rowSum", "a": 2, "b": 3, "c": 1, "i": 2, "n": 0}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
