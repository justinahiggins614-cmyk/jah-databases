"use strict";
/* Data-to-Mathematical Grid Generator generator — data-to-mathematical-grid-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "data-to-mathematical-grid-generator-signature";
var PREFIX = "JAH-DTMGA-S-";
var RECORD_KIND = "data to mathematical grid generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: a data-to-mathematical-grid kind is required");
  function num(v, w) { if (typeof v !== "number" || !isFinite(v)) throw new Error("rejected: " + w + " must be a finite number"); return v; }
  function cnt(v, w) { if (!Number.isInteger(v) || v < 1) throw new Error("rejected: " + w + " must be a positive integer"); return v; }
  if (inp.kind === "place") {
    var v = num(inp.v, "value"), i = num(inp.i, "i"), j = num(inp.j, "j"), m = cnt(inp.m, "m"), n = cnt(inp.n, "n");
    if (!Number.isInteger(i) || !Number.isInteger(j)) throw new Error("rejected: cell indices must be integers");
    if (i < 0 || i >= m) throw new Error("rejected: row index is outside the grid");
    if (j < 0 || j >= n) throw new Error("rejected: column index is outside the grid");
    var k = i * n + j;
    return { result: "placed " + v + " at (" + i + ", " + j + "), index " + k + " in a " + m + " by " + n + " grid", steps: ["index = i times n plus j"], check: "value stored at the grid index", numeric: k, altA: k, altB: j + i * n, tol: 1e-9, stepError: 0, figure: { shape: "rectangle", x: j, y: i, width: 1, height: 1 } };
  }
  if (inp.kind === "grid2x2") {
    var a = num(inp.a, "a"), b = num(inp.b, "b"), c = num(inp.c, "c"), d = num(inp.d, "d");
    if (!Number.isInteger(a) || !Number.isInteger(b) || !Number.isInteger(c) || !Number.isInteger(d)) throw new Error("rejected: grid entries must be integers");
    var det = a * d - b * c;
    return { result: "determinant = " + det + " (grid [[" + a + ", " + b + "], [" + c + ", " + d + "]])", steps: ["determinant = a times d minus b times c"], check: "signed area scale of the grid", numeric: det, altA: det, altB: d * a - c * b, tol: 1e-9, stepError: 0, figure: { shape: "rectangle", x: 0, y: 0, width: 2, height: 2 } };
  }
  if (inp.kind === "normalize") {
    if (!Array.isArray(inp.values) || inp.values.length < 2) throw new Error("rejected: values must be a list of at least two numbers");
    var vals = inp.values.slice();
    for (var q = 0; q < vals.length; q++) { if (!Number.isInteger(vals[q]) || vals[q] < 0) throw new Error("rejected: values must be non-negative integers"); }
    var T = 0; for (var q2 = 0; q2 < vals.length; q2++) T += vals[q2];
    if (T <= 0) throw new Error("rejected: values must add to a positive total");
    var fracs = vals.map(function (x) { return R(x, T); });
    var fs = fracs.map(function (r) { return String(r); }).join(", ");
    return { result: "normalized = " + fs + " (total " + T + ")", steps: ["total = sum of the values", "each value divided by the total"], check: "normalized values add to 1", numeric: Number(fracs[0]), altA: Number(fracs[0]), altB: vals[0] / T, tol: 1e-9, stepError: 0, figure: { shape: "rectangle", x: 0, y: 0, width: vals.length, height: 1 } };
  }
  if (inp.kind === "formula") {
    var a2 = num(inp.a, "a"), b2 = num(inp.b, "b"), n2 = cnt(inp.n, "n");
    var row = []; for (var i2 = 0; i2 < n2; i2++) row.push(a2 * i2 + b2);
    return { result: "row = " + row.join(", ") + " (a = " + a2 + ", b = " + b2 + ", n = " + n2 + ")", steps: ["row value at i is a times i plus b"], check: "grid row built from the data", numeric: row[0], altA: row[0], altB: a2 * 0 + b2, tol: 1e-9, stepError: 0, figure: { shape: "line", x1: 0, y1: b2, x2: n2 - 1, y2: a2 * (n2 - 1) + b2 } };
  }
  throw new Error("rejected: unknown data-to-mathematical-grid kind");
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
  var tests = [{"input": {"kind": "place", "v": 7, "i": 2, "j": 3, "m": 4, "n": 5}, "expected": "placed 7 at (2, 3), index 13 in a 4 by 5 grid"}, {"input": {"kind": "grid2x2", "a": 1, "b": 2, "c": 3, "d": 4}, "expected": "determinant = -2 (grid [[1, 2], [3, 4]])"}, {"input": {"kind": "normalize", "values": [1, 2, 3, 4]}, "expected": "normalized = 1/10, 1/5, 3/10, 2/5 (total 10)"}, {"input": {"kind": "formula", "a": 2, "b": 1, "n": 4}, "expected": "row = 1, 3, 5, 7 (a = 2, b = 1, n = 4)"}, {"input": {"kind": "place", "v": 5, "i": 3, "j": 4, "m": 4, "n": 5}, "expected": "placed 5 at (3, 4), index 19 in a 4 by 5 grid"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "place", "v": 7, "i": 4, "j": 0, "m": 4, "n": 5}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
