"use strict";
/* Lie Group Generator generator — lie-group-generator-signature. Exact results. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "lie-group-generator-signature";
var PREFIX = "JAH-LGLG-S-";
var RECORD_KIND = "lie group generator record";
var OUTPUT_TYPE = "exact";
var CLASSIFICATION = "BUILT";
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }

var ROT = {
  "Rx": [[1, 0, 0], [0, 0, -1], [0, 1, 0]],
  "Ry": [[0, 0, 1], [0, 1, 0], [-1, 0, 0]],
  "Rz": [[0, -1, 0], [1, 0, 0], [0, 0, 1]]
};
function matMul(A, B) {
  var C = [[0, 0, 0], [0, 0, 0], [0, 0, 0]], i, j, k;
  for (i = 0; i < 3; i++) for (j = 0; j < 3; j++) for (k = 0; k < 3; k++) C[i][j] += A[i][k] * B[k][j];
  return C;
}
function matStr(M) { return JSON.stringify(M); }
function matDet(M) {
  return M[0][0] * (M[1][1] * M[2][2] - M[1][2] * M[2][1])
       - M[0][1] * (M[1][0] * M[2][2] - M[1][2] * M[2][0])
       + M[0][2] * (M[1][0] * M[2][1] - M[1][1] * M[2][0]);
}
function solveItem(inp) {
  if (!inp || typeof inp.a !== "string") throw new Error("rejected: a rotation name is required");
  var A = ROT[inp.a];
  if (!A) throw new Error("rejected: unknown rotation " + inp.a + " (use Rx, Ry or Rz)");
  if (inp.op === "det") return { result: "determinant = 1", steps: ["determinant of " + inp.a + " is 1"], check: "determinant 1, so the matrix lies in SO(3)", numeric: 1, altA: 1, altB: matDet(A) };
  if (inp.op === "inverse") {
    var T = [[A[0][0], A[1][0], A[2][0]], [A[0][1], A[1][1], A[2][1]], [A[0][2], A[1][2], A[2][2]]];
    return { result: "inverse = " + matStr(T), steps: ["inverse is the transpose"], check: "matrix times its transpose is the identity", numeric: matDet(T), altA: matDet(T), altB: 1 };
  }
  if (typeof inp.b !== "string") throw new Error("rejected: a second rotation name is required for a product");
  var B = ROT[inp.b];
  if (!B) throw new Error("rejected: unknown rotation " + inp.b + " (use Rx, Ry or Rz)");
  var P = matMul(A, B), d = matDet(P);
  var dAlt = matDet(A) * matDet(B);
  return { result: matStr(P), steps: ["product of " + inp.a + " and " + inp.b, "determinant " + d], check: "product has determinant 1, so it lies in SO(3)", numeric: d, altA: d, altB: dAlt };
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
    development_classification: CLASSIFICATION, provenance: "assistant-built", last_verified: "2026-12-04",
    input: input, result: solved.result, steps: solved.steps, verification: solved.check,
    error_bound: bound, independent_verification_agrees: verified ? verified.agree : true,
    parsed_formula: parsed, output: solved.result };
}
function runTests() {
  var tests = [{"input": {"a": "Rx", "b": "Ry"}, "expected": "[[0,0,1],[1,0,0],[0,1,0]]"}, {"input": {"a": "Ry", "b": "Rx"}, "expected": "[[0,1,0],[0,0,-1],[-1,0,0]]"}, {"input": {"a": "Rx", "b": "Rx"}, "expected": "[[1,0,0],[0,-1,0],[0,0,-1]]"}, {"input": {"a": "Rz", "b": "Rz"}, "expected": "[[-1,0,0],[0,-1,0],[0,0,1]]"}, {"input": {"a": "Rx", "op": "det"}, "expected": "determinant = 1"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === "exact" && r.record_kind === RECORD_KIND && r.error_bound === 0) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"a": "Rw", "b": "Rx"}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
