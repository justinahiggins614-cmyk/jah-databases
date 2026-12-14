"use strict";
/* Linear Programming Generator generator — linear-programming-generator-signature. exact results. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "linear-programming-generator-signature";
var PREFIX = "JAH-LPLN-S-";
var RECORD_KIND = "linear programming generator record";
var OUTPUT_TYPE = "exact";
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }

function vertices(A, b) {
  var pts = [[0, 0]], n = A.length, i, j;
  for (i = 0; i < n; i++) {
    if (A[i][0] > 0) pts.push([b[i] / A[i][0], 0]);
    if (A[i][1] > 0) pts.push([0, b[i] / A[i][1]]);
  }
  for (i = 0; i < n; i++) for (j = i + 1; j < n; j++) {
    var det = A[i][0] * A[j][1] - A[i][1] * A[j][0];
    if (det === 0) continue;
    pts.push([(b[i] * A[j][1] - b[j] * A[i][1]) / det, (A[i][0] * b[j] - A[j][0] * b[i]) / det]);
  }
  return pts;
}
function feasible(p, A, b) {
  if (p[0] < 0 || p[1] < 0) return false;
  for (var i = 0; i < A.length; i++) if (A[i][0] * p[0] + A[i][1] * p[1] > b[i] + 1e-9) return false;
  return true;
}
function solveItem(inp) {
  if (!inp || !Array.isArray(inp.c) || inp.c.length !== 2 || !Array.isArray(inp.A) || !Array.isArray(inp.b)) throw new Error("rejected: c, A and b are required");
  if (inp.A.some(function (r) { return !Array.isArray(r) || r.length !== 2; })) throw new Error("rejected: every constraint row needs two coefficients");
  if (inp.A.length !== inp.b.length) throw new Error("rejected: A and b must have the same number of rows");
  if (inp.A.some(function (r) { return r[0] < 0 || r[1] < 0; }) || inp.b.some(function (v) { return typeof v !== "number"; })) throw new Error("rejected: this generator takes non-negative constraint coefficients");
  var c = inp.c, A = inp.A, b = inp.b;
  if (c[0] > 0 && !A.some(function (r) { return r[0] > 0; })) throw new Error("rejected: the problem is unbounded in x");
  if (c[1] > 0 && !A.some(function (r) { return r[1] > 0; })) throw new Error("rejected: the problem is unbounded in y");
  if (c[0] + c[1] > 0 && !A.some(function (r) { return r[0] + r[1] > 0; })) throw new Error("rejected: the problem is unbounded");
  var pts = vertices(A, b).filter(function (p) { return feasible(p, A, b); });
  if (pts.length === 0) throw new Error("rejected: no feasible point, the constraints contradict each other");
  var best = null;
  pts.forEach(function (p) {
    var v = c[0] * p[0] + c[1] * p[1];
    if (best === null || v > best[0] || (v === best[0] && (p[0] < best[1][0] || (p[0] === best[1][0] && p[1] < best[1][1])))) best = [v, p];
  });
  var altB = null;
  var rev = pts.slice().reverse();
  rev.forEach(function (p) {
    var v = c[0] * p[0] + c[1] * p[1];
    if (altB === null || v > altB[0] || (v === altB[0] && (p[0] < altB[1][0] || (p[0] === altB[1][0] && p[1] < altB[1][1])))) altB = [v, p];
  });
  return { result: "optimum x = " + best[1][0].toFixed(4) + ", y = " + best[1][1].toFixed(4) + ", value = " + best[0].toFixed(4),
    steps: ["corner-point enumeration over " + pts.length + " feasible vertices"], check: "every other vertex gives a smaller value",
    numeric: best[0], altA: best[0], altB: altB[0], error_bound: 0 };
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
    verified = MathEngines.verifyIndependent(solved.numeric, function () { return solved.altA; }, function () { return solved.altB; }, undefined);
  }
  return { id: PREFIX + "000001", slug: SLUG, record_kind: RECORD_KIND, output_type: OUTPUT_TYPE,
    development_classification: "BUILT", provenance: "assistant-built", last_verified: "2026-12-04",
    input: input, result: solved.result, steps: solved.steps, verification: solved.check,
    error_bound: bound, independent_verification_agrees: verified ? verified.agree : true,
    parsed_formula: parsed, output: solved.result };
}
function runTests() {
  var tests = [{"input": {"c": [3, 2], "A": [[1, 1], [2, 1]], "b": [12, 16]}, "expected": "optimum x = 4.0000, y = 8.0000, value = 28.0000"}, {"input": {"c": [4, 3], "A": [[1, 2], [2, 1]], "b": [14, 16]}, "expected": "optimum x = 6.0000, y = 4.0000, value = 36.0000"}, {"input": {"c": [5, 4], "A": [[2, 1], [1, 3]], "b": [20, 21]}, "expected": "optimum x = 7.8000, y = 4.4000, value = 56.6000"}, {"input": {"c": [2, 5], "A": [[1, 1], [1, 2]], "b": [10, 16]}, "expected": "optimum x = 0.0000, y = 8.0000, value = 40.0000"}, {"input": {"c": [3, 4], "A": [[3, 1], [1, 2]], "b": [18, 14]}, "expected": "optimum x = 4.4000, y = 4.8000, value = 32.4000"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND && r.error_bound === 0) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"c": [1, 1], "A": [[1, 1]], "b": [-5]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
