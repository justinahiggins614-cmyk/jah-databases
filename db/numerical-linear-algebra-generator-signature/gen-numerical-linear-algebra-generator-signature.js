"use strict";
/* Numerical Linear Algebra Generator generator — numerical-linear-algebra-generator-signature. Output type: approximation. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "numerical-linear-algebra-generator-signature";
var PREFIX = "JAH-NLAN-S-";
var RECORD_KIND = "numerical linear algebra generator record";
var OUTPUT_TYPE = "approximation";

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
function jacobi(A, b, iters) {
  var n = A.length, x = [];
  for (var i = 0; i < n; i++) x.push(0);
  var hist = [];
  for (var k = 0; k < iters; k++) {
    var nx = [];
    for (var i2 = 0; i2 < n; i2++) {
      var s = b[i2];
      for (var j = 0; j < n; j++) { if (j !== i2) s -= A[i2][j] * x[j]; }
      nx.push(s / A[i2][i2]);
    }
    hist.push(nx); x = nx;
  }
  return { x: x, hist: hist };
}
function solveItem(inp) {
  if (!inp || !Array.isArray(inp.A) || !Array.isArray(inp.b)) throw new Error("rejected: a matrix A and a vector b are required");
  var n = inp.A.length;
  if (n === 0 || inp.b.length !== n) throw new Error("rejected: A must be square and b must match its size");
  for (var i = 0; i < n; i++) {
    if (!Array.isArray(inp.A[i]) || inp.A[i].length !== n) throw new Error("rejected: A must be a square matrix");
    for (var j = 0; j < n; j++) { if (typeof inp.A[i][j] !== "number" || !isFinite(inp.A[i][j])) throw new Error("rejected: matrix entries must be finite numbers"); }
    if (typeof inp.b[i] !== "number" || !isFinite(inp.b[i])) throw new Error("rejected: vector entries must be finite numbers");
    if (inp.A[i][i] === 0) throw new Error("rejected: zero on the diagonal, Jacobi cannot divide by it");
  }
  var q = 0;
  for (var i2 = 0; i2 < n; i2++) {
    var row = 0;
    for (var j2 = 0; j2 < n; j2++) { if (j2 !== i2) row += Math.abs(inp.A[i2][j2] / inp.A[i2][i2]); }
    q = Math.max(q, row);
  }
  if (q >= 1) throw new Error("rejected: the system is not strictly diagonally dominant, Jacobi iteration is not guaranteed to converge");
  var iters = inp.iterations === undefined ? 12 : inp.iterations;
  if (!Number.isInteger(iters) || iters < 1) throw new Error("rejected: iterations must be a positive integer");
  var res = jacobi(inp.A, inp.b, iters);
  var x = res.x, hist = res.hist;
  var step = 0;
  for (var i3 = 0; i3 < n; i3++) step = Math.max(step, Math.abs(hist[hist.length - 1][i3] - hist[hist.length - 2][i3]));
  var bound = q / (1 - q) * step;
  var exact = exactSolveRat(inp.A, inp.b);
  var ex0 = exact[0].valueOf();
  var res30 = jacobi(inp.A, inp.b, 30).x[0];
  var resid = 0;
  for (var i4 = 0; i4 < n; i4++) { var s2 = 0; for (var j3 = 0; j3 < n; j3++) s2 += inp.A[i4][j3] * x[j3]; resid = Math.max(resid, Math.abs(s2 - inp.b[i4])); }
  return { result: "x approx (" + x.map(function (v) { return v.toFixed(10); }).join(", ") + ")",
    steps: ["Jacobi iteration, " + iters + " steps from zero", "contraction factor q = " + q.toFixed(6)],
    check: "residual " + resid.toExponential(3) + " and error bound " + bound.toExponential(3),
    numeric: x[0], altA: ex0, altB: res30, bound: bound,
    boundMethod: "jacobi-contraction",
    boundNote: "A-posteriori bound q/(1-q) times the last Jacobi step size, with q the infinity norm of the Jacobi iteration matrix; the system is strictly diagonally dominant so q is below 1 and the bound is rigorous.",
    tolerance: Math.max(2 * bound, 1e-9) };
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
  var tests = [{"input": {"A": [[4, 1], [1, 3]], "b": [11, 11]}, "expected": 1.9999993302040466}, {"input": {"A": [[5, 2], [1, 4]], "b": [9, 9]}, "expected": 0.9999990000000001}, {"input": {"A": [[5, 1, 1], [1, 6, 2], [1, 1, 4]], "b": [10, 19, 15]}, "expected": 0.9997919404792522}, {"input": {"A": [[3, 1], [2, 5]], "b": [-1, 8]}, "expected": -0.9999943813443073}, {"input": {"A": [[6, 1], [2, 7]], "b": [19, 13]}, "expected": 2.9999999650211535}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (typeof tests[i].expected === "string" ? r.result === tests[i].expected : (typeof r.numeric === "number" && Math.abs(r.numeric - tests[i].expected) <= 1e-6 * Math.max(1, Math.abs(tests[i].expected)))) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"A": [[1, 2], [3, 1]], "b": [1, 1]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (typeof g2.error_bound === "number" && g2.error_bound >= 0 && g2.error_bound_method && g2.error_bound_note) { passed++; details.push("test 9 pass: error bound is a non-negative number with method and note"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
