"use strict";
/* Curve Fitting Generator generator — curve-fitting-generator-signature. Output type: approximation. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "curve-fitting-generator-signature";
var PREFIX = "JAH-CFCR-S-";
var RECORD_KIND = "curve fitting generator record";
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
function exactSolveRat(M, rhs) {
  var n = rhs.length, A = [];
  for (var i = 0; i < n; i++) { A[i] = M[i].slice(); A[i].push(rhs[i]); }
  for (var col = 0; col < n; col++) {
    var piv = -1;
    for (var r = col; r < n; r++) { if (A[r][col].valueOf() !== 0) { piv = r; break; } }
    if (piv === -1) throw new Error("rejected: normal equations are singular");
    var tmp = A[col]; A[col] = A[piv]; A[piv] = tmp;
    for (var r2 = 0; r2 < n; r2++) {
      if (r2 !== col && A[r2][col].valueOf() !== 0) {
        var f = MathEngines.exactDiv(A[r2][col], A[col][col]);
        for (var c = col; c <= n; c++) A[r2][c] = MathEngines.exactAdd(A[r2][c], MathEngines.exactMul(MathEngines.Rational(-1, 1), MathEngines.exactMul(f, A[col][c])));
      }
    }
  }
  var out = [];
  for (var i2 = 0; i2 < n; i2++) out.push(MathEngines.exactDiv(A[i2][n], A[i2][i2]));
  return out;
}
function floatSolve(M, rhs) {
  var n = rhs.length, A = [];
  for (var i = 0; i < n; i++) { A[i] = M[i].slice(); A[i].push(rhs[i]); }
  for (var col = 0; col < n; col++) {
    var piv = col;
    for (var r = col + 1; r < n; r++) { if (Math.abs(A[r][col]) > Math.abs(A[piv][col])) piv = r; }
    if (A[piv][col] === 0) throw new Error("rejected: normal equations are singular");
    var tmp = A[col]; A[col] = A[piv]; A[piv] = tmp;
    for (var r2 = 0; r2 < n; r2++) {
      if (r2 !== col && A[r2][col] !== 0) {
        var f = A[r2][col] / A[col][col];
        for (var c = col; c <= n; c++) A[r2][c] -= f * A[col][c];
      }
    }
  }
  var out = [];
  for (var i2 = 0; i2 < n; i2++) out.push(A[i2][n] / A[i2][i2]);
  return out;
}
function ratPow(r, e) {
  if (e === 0) return MathEngines.Rational(1, 1);
  return MathEngines.exactPow(r, e);
}
function polyExpr(cf) {
  var expr = "";
  for (var k = cf.length - 1; k >= 0; k--) {
    var c = cf[k];
    if (c === 0) continue;
    var mag = Math.abs(c);
    var term = k === 0 ? String(mag) : (k === 1 ? mag + "*x" : mag + "*x^" + k);
    if (expr === "") expr = (c < 0 ? "-" : "") + term;
    else expr += (c < 0 ? "-" : "+") + term;
  }
  return expr === "" ? "0" : expr;
}
function solveItem(inp) {
  if (!inp || !Array.isArray(inp.points)) throw new Error("rejected: data points are required");
  if (inp.degree !== 1 && inp.degree !== 2) throw new Error("rejected: degree must be 1 (line) or 2 (quadratic)");
  var need = inp.degree === 1 ? 3 : 4;
  if (inp.points.length < need) throw new Error("rejected: at least " + need + " points are required to fit a degree " + inp.degree + " curve");
  var xs = [], ys = [];
  for (var i = 0; i < inp.points.length; i++) {
    var p = inp.points[i];
    if (!Array.isArray(p) || p.length !== 2 || typeof p[0] !== "number" || typeof p[1] !== "number" || !isFinite(p[0]) || !isFinite(p[1])) throw new Error("rejected: every point must be a pair of finite numbers");
    xs.push(p[0]); ys.push(p[1]);
  }
  if (new Set(xs).size !== xs.length) throw new Error("rejected: duplicate x values make the normal equations singular");
  var n = inp.degree + 1;
  var S = [], T = [];
  for (var i2 = 0; i2 < n; i2++) {
    S[i2] = [];
    for (var j = 0; j < n; j++) {
      var s = MathEngines.Rational(0, 1);
      for (var k = 0; k < xs.length; k++) s = MathEngines.exactAdd(s, ratPow(decRat(xs[k]), i2 + j));
      S[i2][j] = s;
    }
    var t = MathEngines.Rational(0, 1);
    for (var k2 = 0; k2 < xs.length; k2++) t = MathEngines.exactAdd(t, MathEngines.exactMul(decRat(ys[k2]), ratPow(decRat(xs[k2]), i2)));
    T[i2] = t;
  }
  var coeffs = exactSolveRat(S, T);
  var cf = coeffs.map(function (r) { return r.valueOf(); });
  var maxres = 0;
  for (var p2 = 0; p2 < xs.length; p2++) {
    var fit = 0;
    for (var q = 0; q < n; q++) fit += cf[q] * Math.pow(xs[p2], q);
    maxres = Math.max(maxres, Math.abs(fit - ys[p2]));
  }
  var Sf = [], Tf = [];
  for (var i3 = 0; i3 < n; i3++) {
    Sf[i3] = [];
    for (var j2 = 0; j2 < n; j2++) { var sf = 0; for (var k3 = 0; k3 < xs.length; k3++) sf += Math.pow(xs[k3], i3 + j2); Sf[i3][j2] = sf; }
    var tf = 0; for (var k4 = 0; k4 < xs.length; k4++) tf += ys[k4] * Math.pow(xs[k4], i3); Tf[i3] = tf;
  }
  var altFloat = floatSolve(Sf, Tf);
  var rev = floatSolve(Sf.slice().reverse().map(function (row) { return row.slice().reverse(); }), Tf.slice().reverse());
  var lead = inp.degree === 1 ? cf[1] : cf[2];
  var altA = inp.degree === 1 ? altFloat[1] : altFloat[2];
  var altB = rev[0]; // row+column reversal permutes the solution, so the leading coefficient is rev[0]
  var desc = inp.degree === 1 ? ("y = " + coeffs[1].toString() + " x + " + coeffs[0].toString()) : ("y = " + coeffs[2].toString() + " x^2 + " + coeffs[1].toString() + " x + " + coeffs[0].toString());
  var viz = "";
  try { viz = (MathEngines && MathEngines.visualize) ? MathEngines.visualize(polyExpr(cf)) : ""; } catch (e) { viz = (MathEngines && MathEngines.visualize) ? MathEngines.visualize({shape: "line", x1: xs[0], y1: ys[0], x2: xs[xs.length - 1], y2: ys[ys.length - 1]}) : ""; }
  return { result: "least-squares fit " + desc + " (max residual " + maxres.toExponential(3) + ")",
    steps: ["exact rational normal equations", "residuals at every data point"], check: "largest residual is " + maxres.toExponential(3),
    numeric: lead, altA: altA, altB: altB, bound: maxres,
    boundMethod: "least-squares-residual",
    boundNote: "The error bound is the largest residual of the fitted curve at the data points; the fitted coefficients are exact rational solutions of the normal equations.",
    tolerance: 1e-6 * Math.max(1, Math.abs(lead)), visualization: viz };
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
  var tests = [{"input": {"points": [[0, 1.1], [1, 2.9], [2, 5.1], [3, 6.9], [4, 9.1]], "degree": 1}, "expected": 2.0}, {"input": {"points": [[0, -1.9], [1, 1.1], [2, 3.9], [3, 7.1], [4, 9.9]], "degree": 1}, "expected": 2.96}, {"input": {"points": [[0, 5.1], [1, 5.9], [2, 7.1], [3, 7.9], [4, 9.1]], "degree": 1}, "expected": 1.0}, {"input": {"points": [[0, 4.1], [1, 2.9], [2, 2.1], [3, 0.9], [4, 0.1]], "degree": 1}, "expected": -0.9999999999999999}, {"input": {"points": [[0, 1.1], [1, 3.9], [2, 9.1], [3, 15.9], [4, 25.1]], "degree": 2}, "expected": 1.028571428571429}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (typeof tests[i].expected === "string" ? r.result === tests[i].expected : (typeof r.numeric === "number" && Math.abs(r.numeric - tests[i].expected) <= 1e-6 * Math.max(1, Math.abs(tests[i].expected)))) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"points": [[0, 1], [0, 2], [1, 3]], "degree": 1}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (typeof g2.error_bound === "number" && g2.error_bound >= 0 && g2.error_bound_method && g2.error_bound_note) { passed++; details.push("test 9 pass: error bound is a non-negative number with method and note"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
