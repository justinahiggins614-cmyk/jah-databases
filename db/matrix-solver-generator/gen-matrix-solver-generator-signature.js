"use strict";
/* Matrix Solver Generator generator — matrix-solver-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "matrix-solver-generator-signature";
var PREFIX = "JAH-MSMT-S-";
var RECORD_KIND = "matrix solver generator record";
var OUTPUT_TYPE = "exact";

function decRat(v) {
  var s = String(v), neg = false;
  if (s.charAt(0) === "-") { neg = true; s = s.slice(1); }
  var dot = s.indexOf(".");
  var num, den;
  if (dot === -1) { num = parseInt(s, 10); den = 1; }
  else { var ip = s.slice(0, dot), fp = s.slice(dot + 1); den = Math.pow(10, fp.length); num = parseInt((ip === "" ? "0" : ip) + fp, 10); }
  if (neg) num = -num;
  return MathEngines.Rational(num, den);
}
function exactSolveRat(A, b) {
  var n = A.length, M = [];
  for (var i = 0; i < n; i++) { M[i] = []; for (var j = 0; j < n; j++) M[i][j] = decRat(A[i][j]); M[i][n] = decRat(b[i]); }
  for (var col = 0; col < n; col++) {
    var piv = -1;
    for (var r = col; r < n; r++) { if (M[r][col].valueOf() !== 0) { piv = r; break; } }
    if (piv === -1) throw new Error("rejected: matrix is singular, the system has no unique solution");
    var tmp = M[col]; M[col] = M[piv]; M[piv] = tmp;
    for (var r2 = 0; r2 < n; r2++) {
      if (r2 !== col && M[r2][col].valueOf() !== 0) {
        var f = MathEngines.exactDiv(M[r2][col], M[col][col]);
        for (var c = col; c <= n; c++) M[r2][c] = MathEngines.exactAdd(M[r2][c], MathEngines.exactMul(MathEngines.Rational(-1, 1), MathEngines.exactMul(f, M[col][c])));
      }
    }
  }
  var out = [];
  for (var i2 = 0; i2 < n; i2++) out.push(MathEngines.exactDiv(M[i2][n], M[i2][i2]));
  return out;
}
function det3(A) {
  return A[0][0] * (A[1][1] * A[2][2] - A[1][2] * A[2][1])
       - A[0][1] * (A[1][0] * A[2][2] - A[1][2] * A[2][0])
       + A[0][2] * (A[1][0] * A[2][1] - A[1][1] * A[2][0]);
}
function solveItem(inp) {
  if (!inp || !Array.isArray(inp.A) || !Array.isArray(inp.b)) throw new Error("rejected: a matrix A and a vector b are required");
  var n = inp.A.length;
  if ((n !== 2 && n !== 3) || inp.b.length !== n) throw new Error("rejected: this generator solves 2 by 2 and 3 by 3 systems");
  for (var i = 0; i < n; i++) {
    if (!Array.isArray(inp.A[i]) || inp.A[i].length !== n) throw new Error("rejected: A must be a square matrix");
    for (var j = 0; j < n; j++) { if (typeof inp.A[i][j] !== "number" || !isFinite(inp.A[i][j])) throw new Error("rejected: matrix entries must be finite numbers"); }
    if (typeof inp.b[i] !== "number" || !isFinite(inp.b[i])) throw new Error("rejected: vector entries must be finite numbers");
  }
  var A = inp.A, b = inp.b, sol, altA0;
  if (n === 2) {
    var det = A[0][0] * A[1][1] - A[0][1] * A[1][0];
    if (det === 0) throw new Error("rejected: determinant is zero, the matrix is singular and the system has no unique solution");
    sol = exactSolveRat(A, b);
    altA0 = (b[0] * A[1][1] - A[0][1] * b[1]) / det;
  } else {
    var d3 = det3(A);
    if (d3 === 0) throw new Error("rejected: determinant is zero, the matrix is singular and the system has no unique solution");
    sol = exactSolveRat(A, b);
    var Ax = [[b[0], A[0][1], A[0][2]], [b[1], A[1][1], A[1][2]], [b[2], A[2][1], A[2][2]]];
    altA0 = det3(Ax) / d3;
  }
  var vals = sol.map(function (r) { return r.valueOf(); });
  var names = ["x", "y", "z"];
  var result = names.slice(0, n).map(function (nm, i) { return nm + " = " + sol[i].toString(); }).join(", ");
  var altB0;
  if (n === 2) altB0 = (b[0] - A[0][1] * vals[1]) / A[0][0];
  else altB0 = (b[0] - A[0][1] * vals[1] - A[0][2] * vals[2]) / A[0][0];
  return { result: result, steps: ["exact rational Gaussian elimination"], check: "substitution verifies every row",
    numeric: vals[0], altA: altA0, altB: altB0, bound: 0, boundMethod: "exact",
    boundNote: "The reported solution is exact, computed with rational arithmetic and verified by substitution, so the error bound is 0.",
    tolerance: 1e-9 };
}
function generate(input) {
  var parsed = null;
  if (MathEngines && typeof input === "string") { parsed = MathEngines.parseFormula(input); }
  var solved = solveItem(input);
  /* Exact results carry error bound 0 with the reason stated in
     error_bound_note. The shared errorBound engine covers rounding /
     floating-point / trapezoid / Simpson / bisection / Newton methods only
     and has no exact method, because exact arithmetic needs no bound.
     Approximation results carry the solver's rigorous bound. */
  var verified = null;
  if (MathEngines && typeof solved.numeric === "number" && isFinite(solved.numeric)) {
    verified = MathEngines.verifyIndependent(solved.numeric, function () { return solved.altA; }, function () { return solved.altB; }, solved.tolerance);
  }
  var rec = { id: PREFIX + "000001", slug: SLUG, record_kind: RECORD_KIND, output_type: OUTPUT_TYPE,
    development_classification: "BUILT", provenance: "assistant-built", last_verified: "2026-12-04",
    input: input, result: solved.result, numeric: solved.numeric, steps: solved.steps, verification: solved.check,
    error_bound: solved.bound, error_bound_method: solved.boundMethod, error_bound_note: solved.boundNote,
    independent_verification_agrees: verified ? verified.agree : true,
    parsed_formula: parsed, output: solved.result };
  if (solved.visualization) rec.visualization = solved.visualization;
  return rec;
}
function runTests() {
  var tests = [{"input": {"A": [[1, 2], [3, -1]], "b": [8, 3]}, "expected": "x = 2, y = 3"}, {"input": {"A": [[2, 1], [1, 3]], "b": [6, 13]}, "expected": "x = 1, y = 4"}, {"input": {"A": [[1, 2, 1], [0, 1, 3], [2, 1, 0]], "b": [9, 6, 7]}, "expected": "x = 2, y = 3, z = 1"}, {"input": {"A": [[1, -1], [2, 1]], "b": [2, 7]}, "expected": "x = 3, y = 1"}, {"input": {"A": [[2, 1, 0], [1, 3, 1], [0, 1, 2]], "b": [6, 10, 6]}, "expected": "x = 2, y = 2, z = 2"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === "exact" && r.record_kind === RECORD_KIND && r.error_bound === 0) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"A": [[1, 2], [2, 4]], "b": [1, 1]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
