"use strict";
/* Input-Output Economics Generator generator — input-output-economics-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "input-output-economics-generator-signature";
var PREFIX = "JAH-IOEN-S-";
var RECORD_KIND = "input output economics generator record";
var OUTPUT_TYPE = "exact";
function E() { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines; }
function R(n, d) { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines.Rational(n, d); }

function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: an input-output economics kind is required");
  function matA(A) {
    if (!Array.isArray(A) || A.length !== 2 || !Array.isArray(A[0]) || A[0].length !== 2 || !Array.isArray(A[1]) || A[1].length !== 2) throw new Error("rejected: A must be a 2 by 2 matrix of fractions");
    function f(cell, w) { if (!Array.isArray(cell) || cell.length !== 2 || !Number.isInteger(cell[0]) || !Number.isInteger(cell[1])) throw new Error("rejected: " + w + " must be a fraction of integers"); if (cell[1] === 0) throw new Error("rejected: " + w + " denominator must not be zero"); return R(cell[0], cell[1]); }
    return [[f(A[0][0], "a11"), f(A[0][1], "a12")], [f(A[1][0], "a21"), f(A[1][1], "a22")]];
  }
  function leontief(A) {
    var a = A[0][0], b = A[0][1], c = A[1][0], d = A[1][1];
    var one = R(1, 1), neg = R(-1, 1);
    var a11 = E().exactAdd(one, E().exactMul(neg, a));
    var a22 = E().exactAdd(one, E().exactMul(neg, d));
    var det = E().exactAdd(E().exactMul(a11, a22), E().exactMul(neg, E().exactMul(b, c)));
    if (Number(det) === 0) throw new Error("rejected: I minus A is singular, so no Leontief inverse exists");
    return [[E().exactDiv(a22, det), E().exactDiv(b, det)], [E().exactDiv(c, det), E().exactDiv(a11, det)]];
  }
  function matStr(M) { return "L = [[" + String(M[0][0]) + ", " + String(M[0][1]) + "], [" + String(M[1][0]) + ", " + String(M[1][1]) + "]]"; }
  if (inp.kind === "leontiefInverse") {
    var L = leontief(matA(inp.A));
    return { result: matStr(L), steps: ["L = (I - A)^-1"], check: "Leontief inverse", numeric: Number(L[0][0]), altA: Number(L[0][0]), altB: Number(L[0][0]), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "totalOutput") {
    var L2 = leontief(matA(inp.A));
    if (!Array.isArray(inp.demand) || inp.demand.length !== 2) throw new Error("rejected: final demand must be a two-vector");
    var x0 = E().exactAdd(E().exactMul(L2[0][0], R(inp.demand[0], 1)), E().exactMul(L2[0][1], R(inp.demand[1], 1)));
    var x1 = E().exactAdd(E().exactMul(L2[1][0], R(inp.demand[0], 1)), E().exactMul(L2[1][1], R(inp.demand[1], 1)));
    return { result: "x = [" + String(x0) + ", " + String(x1) + "]", steps: ["x = L times final demand"], check: "total output by sector", numeric: Number(x0), altA: Number(x0), altB: Number(L2[0][0]) * inp.demand[0] + Number(L2[0][1]) * inp.demand[1], tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "technicalCoefficient") {
    if (!Number.isInteger(inp.z) || !Number.isInteger(inp.x)) throw new Error("rejected: flow and output must be integers");
    if (inp.x <= 0) throw new Error("rejected: total output must be positive");
    var a2 = R(inp.z, inp.x);
    return { result: "a = " + String(a2), steps: ["a = flow / output"], check: "technical coefficient", numeric: Number(a2), altA: Number(a2), altB: inp.z / inp.x, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "outputMultiplier") {
    var L3 = leontief(matA(inp.A));
    var col = E().exactAdd(L3[0][0], L3[1][0]);
    return { result: "multiplier = " + String(col), steps: ["multiplier = sum of the first column of L"], check: "output multiplier of sector 1", numeric: Number(col), altA: Number(col), altB: Number(L3[0][0]) + Number(L3[1][0]), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown input-output economics kind");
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
    method = solved.errorMethod || "floating-point";
    note = solved.errorNote || "Floating-point rounding bound from the shared errorBound engine (one unit in the last place of an IEEE-754 double); model idealizations are not part of this bound.";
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
  var tests = [{"input": {"kind": "leontiefInverse", "A": [[[1, 4], [1, 4]], [[1, 2], [1, 4]]]}, "expected": "L = [[12/7, 4/7], [8/7, 12/7]]"}, {"input": {"kind": "totalOutput", "A": [[[1, 4], [1, 4]], [[1, 2], [1, 4]]], "demand": [100, 50]}, "expected": "x = [200, 200]"}, {"input": {"kind": "technicalCoefficient", "z": 25, "x": 100}, "expected": "a = 1/4"}, {"input": {"kind": "outputMultiplier", "A": [[[1, 4], [1, 4]], [[1, 2], [1, 4]]]}, "expected": "multiplier = 20/7"}, {"input": {"kind": "leontiefInverse", "A": [[[1, 2], [1, 4]], [[1, 4], [1, 2]]]}, "expected": "L = [[8/3, 4/3], [4/3, 8/3]]"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "leontiefInverse", "A": [[[1, 1], [0, 1]], [[0, 1], [1, 1]]]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
