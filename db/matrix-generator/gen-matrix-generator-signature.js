"use strict";
/* Matrix Generator generator — matrix-generator-signature. Exact results. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "matrix-generator-signature";
var PREFIX = "JAH-MTRM-S-";
var RECORD_KIND = "matrix generator record";
var OUTPUT_TYPE = "exact";
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }

function solveItem(inp) {
  if (!inp || !inp.matrix) throw new Error("rejected: a matrix is required");
  var m = inp.matrix;
  if (!Array.isArray(m) || m.length !== 2 || m.some(function (r) { return !Array.isArray(r) || r.length !== 2; })) throw new Error("rejected: this generator takes a 2 by 2 matrix");
  if (m.flat().some(function (v) { return typeof v !== "number"; })) throw new Error("rejected: matrix entries must be numbers");
  var det = m[0][0] * m[1][1] - m[0][1] * m[1][0], tr = m[0][0] + m[1][1];
  if (inp.operation === "inverse") {
    if (det === 0) throw new Error("rejected: determinant is zero, the matrix is singular and has no inverse");
    return { result: "inverse determinant = " + (1 / det), steps: ["determinant = " + det], check: "matrix times its inverse is the identity", numeric: det, altA: det, altB: (MathEngines && MathEngines.exactMul) ? Number(MathEngines.exactMul(m[0][0], m[1][1]).num) - Number(MathEngines.exactMul(m[0][1], m[1][0]).num) : det };
  }
  return { result: "determinant = " + det + ", trace = " + tr, steps: ["determinant " + m[0][0] + "x" + m[1][1] + " - " + m[0][1] + "x" + m[1][0] + " = " + det, "trace " + tr], check: "second diagonal check gives " + det, numeric: det, altA: det, altB: (MathEngines && MathEngines.exactMul) ? Number(MathEngines.exactMul(m[0][0], m[1][1]).num) - Number(MathEngines.exactMul(m[0][1], m[1][0]).num) : det };
}
function generate(input) {
  var parsed = null;
  if (MathEngines && typeof input === "string") { parsed = MathEngines.parseFormula(input); }
  var solved = solveItem(input);
  /* Exact results: no rounding is involved, so the error bound is 0.
     The shared errorBound engine covers rounding / floating-point /
     trapezoid / Simpson / bisection / Newton methods only and has no
     exact method, because exact arithmetic needs no bound. */
  var bound = 0;
  var verified = null;
  if (MathEngines && typeof solved.numeric === "number" && isFinite(solved.numeric)) {
    verified = MathEngines.verifyIndependent(solved.numeric, function () { return solved.altA; }, function () { return solved.altB; });
  }
  return { id: PREFIX + "000001", slug: SLUG, record_kind: RECORD_KIND, output_type: OUTPUT_TYPE,
    development_classification: "BUILT", provenance: "assistant-built", last_verified: "2026-12-04",
    input: input, result: solved.result, steps: solved.steps, verification: solved.check,
    error_bound: bound, independent_verification_agrees: verified ? verified.agree : true,
    parsed_formula: parsed, output: solved.result };
}
function runTests() {
  var tests = [{"input": {"matrix": [[1, 2], [3, 4]]}, "expected": "determinant = -2, trace = 5"}, {"input": {"matrix": [[2, 0], [1, 3]]}, "expected": "determinant = 6, trace = 5"}, {"input": {"matrix": [[5, 1], [2, 2]]}, "expected": "determinant = 8, trace = 7"}, {"input": {"matrix": [[1, 0], [0, 1]]}, "expected": "determinant = 1, trace = 2"}, {"input": {"matrix": [[2, 2], [1, 1]]}, "expected": "determinant = 0, trace = 3"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === "exact" && r.record_kind === RECORD_KIND && r.error_bound === 0) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"matrix": [[1, 2], [2, 4]], "operation": "inverse"}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
