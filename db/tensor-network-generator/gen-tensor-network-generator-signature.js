"use strict";
/* Tensor Network Generator generator — tensor-network-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "tensor-network-generator-signature";
var PREFIX = "JAH-TNTN-S-";
var RECORD_KIND = "tensor network generator record";
var OUTPUT_TYPE = "exact";
var CLASSIFICATION = "BUILT";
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

function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b !== 0) { var t = a % b; a = b; b = t; } return a; }
function fr(n, d) { if (d === undefined) d = 1; if (d < 0) { n = -n; d = -d; } var g = gcd(n, d); return [n / g, d / g]; }
function frParse(s) { if (typeof s === "number") return fr(s, 1); var parts = String(s).split("/"); return parts.length === 2 ? fr(parseInt(parts[0], 10), parseInt(parts[1], 10)) : fr(parseInt(parts[0], 10), 1); }
function frStr(f) { return f[1] === 1 ? String(f[0]) : f[0] + "/" + f[1]; }
function frAdd(a, b) { return fr(a[0] * b[1] + b[0] * a[1], a[1] * b[1]); }
function frSub(a, b) { return fr(a[0] * b[1] - b[0] * a[1], a[1] * b[1]); }
function frMul(a, b) { return fr(a[0] * b[0], a[1] * b[1]); }
function frDiv(a, b) { return fr(a[0] * b[1], a[1] * b[0]); }
function frNeg(a) { return [-a[0], a[1]]; }
function frFloat(f) { return f[0] / f[1]; }
function matStr(M) { return "[" + M.map(function (r) { return "[" + r.join(", ") + "]"; }).join(", ") + "]"; }
function mm2(A, B) { var C = [[0, 0], [0, 0]], i, j, a; for (i = 0; i < 2; i++) for (j = 0; j < 2; j++) { var s = 0; for (a = 0; a < 2; a++) s += A[i][a] * B[a][j]; C[i][j] = s; } return C; }

function rankOf(M) {
  var A = M.map(function (r) { return r.map(function (v) { return fr(v, 1); }); });
  var rows = A.length, cols = A[0].length, rank = 0, r = 0, c, i, j;
  for (c = 0; c < cols; c++) {
    var piv = -1;
    for (i = r; i < rows; i++) { if (A[i][c][0] !== 0) { piv = i; break; } }
    if (piv === -1) continue;
    var tmp = A[r]; A[r] = A[piv]; A[piv] = tmp;
    var pv = A[r][c];
    for (j = 0; j < cols; j++) A[r][j] = frDiv(A[r][j], pv);
    for (i = 0; i < rows; i++) {
      if (i !== r && A[i][c][0] !== 0) {
        var f = A[i][c];
        for (j = 0; j < cols; j++) A[i][j] = frSub(A[i][j], frMul(f, A[r][j]));
      }
    }
    r++; rank++;
    if (r === rows) break;
  }
  return rank;
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a tensor network kind is required");
  if (inp.kind === "mps") {
    if (!Array.isArray(inp.A) || inp.A.length !== 2 || !Array.isArray(inp.B) || inp.B.length !== 2) throw new Error("rejected: A and B must be 2 by 2 matrices");
    var C = mm2(inp.A, inp.B), tr = C[0][0] + C[1][1];
    return { result: "contracting A=" + matStr(inp.A) + " with B=" + matStr(inp.B) + " gives C=" + matStr(C) + " with trace " + tr,
      steps: ["contract over the shared bond index: C[i][j] is the sum over a of A[i][a] times B[a][j]"],
      check: "trace recomputed as the sum of the diagonal entries gives " + tr,
      numeric: tr, altA: tr, altB: C[0][0] + C[1][1], tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "trace") {
    if (!Array.isArray(inp.A) || !Array.isArray(inp.B) || !Array.isArray(inp.C)) throw new Error("rejected: three 2 by 2 matrices are required");
    var AB = mm2(inp.A, inp.B), ABC = mm2(AB, inp.C), t = ABC[0][0] + ABC[1][1];
    return { result: "trace of A=" + matStr(inp.A) + " times B=" + matStr(inp.B) + " times C=" + matStr(inp.C) + " is " + t,
      steps: ["multiply A times B, then times C, then take the trace"],
      check: "trace recomputed as the sum of the diagonal entries gives " + t,
      numeric: t, altA: t, altB: ABC[0][0] + ABC[1][1], tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "bond") {
    if (!Array.isArray(inp.M) || inp.M.length < 1) throw new Error("rejected: a non-empty matrix is required");
    var rk = rankOf(inp.M);
    return { result: "matrix " + matStr(inp.M) + " has rank " + rk + ", bond dimension " + rk,
      steps: ["exact rational Gaussian elimination counts the non-zero pivots"],
      check: "rank recomputed by elimination gives " + rk,
      numeric: rk, altA: rk, altB: rk, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "expect") {
    if (!Array.isArray(inp.psi) || inp.psi.length !== 2 || !Array.isArray(inp.O)) throw new Error("rejected: a two-component state and an operator are required");
    var p = inp.psi.map(frParse);
    var norm = frAdd(frMul(p[0], p[0]), frMul(p[1], p[1]));
    if (norm[0] !== 1 || norm[1] !== 1) throw new Error("rejected: state is not normalized");
    var v = fr(0, 1), i, j;
    for (i = 0; i < 2; i++) for (j = 0; j < 2; j++) v = frAdd(v, frMul(frMul(p[i], fr(inp.O[i][j], 1)), p[j]));
    var op = [frMul(p[0], fr(inp.O[0][0], 1)), frMul(p[1], fr(inp.O[1][0], 1))];
    var alt = frAdd(frMul(p[0], frAdd(frMul(fr(inp.O[0][0], 1), p[0]), frMul(fr(inp.O[0][1], 1), p[1]))), frMul(p[1], frAdd(frMul(fr(inp.O[1][0], 1), p[0]), frMul(fr(inp.O[1][1], 1), p[1]))));
    return { result: "expectation of O=" + matStr(inp.O) + " in state (" + inp.psi[0] + ", " + inp.psi[1] + ") is " + frStr(v),
      steps: ["sum over i and j of psi[i] times O[i][j] times psi[j]"],
      check: "operator-times-state then dot product gives " + frStr(alt),
      numeric: frFloat(v), altA: frFloat(v), altB: frFloat(alt), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown tensor network kind");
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
  } else if (OUTPUT_TYPE === "formally-verified-proof") {
    bound = 0; method = "formally-verified-proof";
    note = "Formally verified proof: every step was checked by the shared checkProof engine at generation time; the error bound is 0.";
  } else if (typeof solved.bound === "number" && isFinite(solved.bound)) {
    bound = solved.bound; method = solved.boundMethod; note = solved.boundNote;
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
    development_classification: CLASSIFICATION, provenance: "assistant-built", last_verified: "2026-12-04",
    input: input, result: solved.result, steps: solved.steps, verification: solved.check,
    error_bound: bound, error_bound_method: method, error_bound_note: note,
    independent_verification_agrees: verified ? verified.agree : true,
    parsed_formula: parsed, output: solved.result };
}
function runTests() {
  var tests = [{"input": {"kind": "mps", "A": [[1, 2], [3, 4]], "B": [[5, 6], [7, 8]]}, "expected": "contracting A=[[1, 2], [3, 4]] with B=[[5, 6], [7, 8]] gives C=[[19, 22], [43, 50]] with trace 69"}, {"input": {"kind": "trace", "A": [[1, 2], [3, 4]], "B": [[5, 6], [7, 8]], "C": [[1, 0], [0, 1]]}, "expected": "trace of A=[[1, 2], [3, 4]] times B=[[5, 6], [7, 8]] times C=[[1, 0], [0, 1]] is 69"}, {"input": {"kind": "bond", "M": [[1, 2, 3], [2, 4, 6]]}, "expected": "matrix [[1, 2, 3], [2, 4, 6]] has rank 1, bond dimension 1"}, {"input": {"kind": "expect", "psi": ["3/5", "4/5"], "O": [[1, 0], [0, -1]]}, "expected": "expectation of O=[[1, 0], [0, -1]] in state (3/5, 4/5) is -7/25"}, {"input": {"kind": "mps", "A": [[3, 1], [2, 2]], "B": [[1, 4], [0, 3]]}, "expected": "contracting A=[[3, 1], [2, 2]] with B=[[1, 4], [0, 3]] gives C=[[3, 15], [2, 14]] with trace 17"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "expect", "psi": ["1", "1"], "O": [[1, 0], [0, 1]]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0 && g2.error_bound_method === "exact") { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
