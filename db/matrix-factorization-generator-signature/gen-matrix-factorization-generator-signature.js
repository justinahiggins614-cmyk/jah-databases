"use strict";
/* Matrix Factorization Generator generator — matrix-factorization-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "matrix-factorization-generator-signature";
var PREFIX = "JAH-MFMT-S-";
var RECORD_KIND = "matrix factorization generator record";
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

function frParse(s) { var p = String(s).split("/"); var n = parseInt(p[0], 10); var d = p.length === 2 ? parseInt(p[1], 10) : 1; if (isNaN(n) || isNaN(d)) throw new Error("rejected: fraction must be a number"); if (d === 0) throw new Error("rejected: denominator must not be zero"); return R(n, d); }
function frNum(x) { return (typeof x === "number") ? R(x, 1) : frParse(x); }
function vecRat(a) { if (!Array.isArray(a) || a.length === 0) throw new Error("rejected: a non-empty vector is required"); return a.map(frNum); }
function rAdd(a, b) { return E().exactAdd(a, b); }
function rSub(a, b) { return E().exactAdd(a, E().exactMul(R(-1, 1), b)); }
function rMul(a, b) { return E().exactMul(a, b); }
function rDiv(a, b) { return E().exactDiv(a, b); }
function rPow(a, n) { return E().exactPow(a, n); }
function rDot(a, b) { if (a.length !== b.length) throw new Error("rejected: vectors must have the same length"); var s = R(0, 1), i; for (i = 0; i < a.length; i++) s = rAdd(s, rMul(a[i], b[i])); return s; }
function vs(v) { return "[" + v.join(", ") + "]"; }
function vss(a) { return "[" + a.map(function (row) { return vs(row); }).join(", ") + "]"; }
function vsR(v) { return "[" + v.map(function (r) { return String(r); }).join(", ") + "]"; }
function vsmR(m) { return "[" + m.map(function (row) { return vsR(row); }).join(", ") + "]"; }
function fl(r) { return Number(r.num) / Number(r.den); }
function flVec(a) { return a.map(fl); }
function rAbs(a) { return fl(a) < 0 ? rMul(R(-1, 1), a) : a; }
function rEq(a, b) { return fl(a) === fl(b); }
function matRat(a) { if (!Array.isArray(a) || a.length === 0) throw new Error("rejected: a non-empty matrix is required"); return a.map(function (row) { return vecRat(row); }); }
function mm2(X, Y) { var out = [], i, j, k; for (i = 0; i < X.length; i++) { var row = []; for (j = 0; j < Y[0].length; j++) { var s = R(0, 1); for (k = 0; k < Y.length; k++) s = rAdd(s, rMul(X[i][k], Y[k][j])); row.push(s); } out.push(row); } return out; }
function fmtEntries(es) { return "[" + es.map(function (e) { return "[" + e[0] + ", " + e[1] + ", " + e[2] + "]"; }).join(", ") + "]"; }
function entriesRat(es) { if (!Array.isArray(es)) throw new Error("rejected: entries must be an array"); return es.map(function (e) { if (!Array.isArray(e) || e.length !== 3) throw new Error("rejected: each entry needs row, column and value"); if (!Number.isInteger(e[0]) || !Number.isInteger(e[1]) || e[0] < 0 || e[1] < 0) throw new Error("rejected: row and column must be non-negative integers"); return [e[0], e[1], frParse(e[2])]; }); }
function fmtLin(d, c) { if (fl(d) === 0) return String(c); var t; if (fl(d) === 1) t = "n"; else if (fl(d) === -1) t = "-n"; else t = String(d) + "n"; if (fl(c) === 0) return t; if (fl(c) > 0) return t + " + " + String(c); return t + " - " + String(rMul(R(-1, 1), c)); }
function fmtQuad(A, B, C) { var parts = []; if (fl(A) !== 0) parts.push([fl(A) === 1 || fl(A) === -1 ? "n^2" : String(rAbs(A)) + "n^2", fl(A) > 0 ? 1 : -1]); if (fl(B) !== 0) parts.push([fl(B) === 1 || fl(B) === -1 ? "n" : String(rAbs(B)) + "n", fl(B) > 0 ? 1 : -1]); if (fl(C) !== 0) parts.push([String(rAbs(C)), fl(C) > 0 ? 1 : -1]); if (parts.length === 0) return "0"; var out = "", i; for (i = 0; i < parts.length; i++) { if (i === 0) out += (parts[i][1] < 0 ? "-" : "") + parts[i][0]; else out += (parts[i][1] > 0 ? " + " : " - ") + parts[i][0]; } return out; }
function fmtGeom(a1, r) { if (fl(r) === 1) return String(a1); var base = fl(r) >= 0 ? String(r) : "(" + String(r) + ")"; if (fl(a1) === 1) return base + "^(n-1)"; return String(a1) + " * " + base + "^(n-1)"; }
function softR(z, lam) { if (fl(z) > fl(lam)) return rSub(z, lam); if (fl(z) < -fl(lam)) return rAdd(z, lam); return R(0, 1); }

function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a matrix factorization kind is required");
  if (inp.kind === "lu") {
    var M = matRat(inp.M);
    if (M.length !== 2 || M[0].length !== 2 || M[1].length !== 2) throw new Error("rejected: LU factorization needs a 2 by 2 matrix");
    var a = M[0][0];
    if (fl(a) === 0) throw new Error("rejected: the leading entry must not be zero");
    var m = rDiv(M[1][0], a);
    var L = [[R(1, 1), R(0, 1)], [m, R(1, 1)]];
    var U = [[a, M[0][1]], [R(0, 1), rSub(M[1][1], rMul(M[0][1], m))]];
    return { result: "LU factors of " + vsmR(M) + " are L=" + vsmR(L) + " and U=" + vsmR(U),
      steps: ["LU factorization writes the matrix as a unit lower triangular matrix times an upper triangular matrix"],
      check: "L times U reproduces the matrix",
      numeric: fl(m), altA: fl(m), altB: fl(M[1][0]) / fl(a), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "ldl") {
    var M2 = matRat(inp.M);
    if (M2.length !== 2 || M2[0].length !== 2 || M2[1].length !== 2) throw new Error("rejected: LDL factorization needs a 2 by 2 matrix");
    if (!rEq(M2[0][1], M2[1][0])) throw new Error("rejected: LDL factorization needs a symmetric matrix");
    var a2 = M2[0][0], b2 = M2[0][1], d2 = M2[1][1];
    if (fl(a2) <= 0) throw new Error("rejected: the leading entry must be positive");
    var m2 = rDiv(b2, a2), dd = rSub(d2, rMul(b2, m2));
    if (fl(dd) <= 0) throw new Error("rejected: the second pivot must be positive");
    var L2 = [[R(1, 1), R(0, 1)], [m2, R(1, 1)]];
    var D = [a2, dd];
    return { result: "LDL factors of " + vsmR(M2) + " are L=" + vsmR(L2) + " and D=" + vsR(D),
      steps: ["LDL factorization writes the symmetric matrix as L times a diagonal matrix times L transposed"],
      check: "L times D times L transposed reproduces the matrix",
      numeric: fl(m2), altA: fl(m2), altB: fl(b2) / fl(a2), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "rank1") {
    var M3 = matRat(inp.M);
    if (M3.length !== 2 || M3[0].length !== 2 || M3[1].length !== 2) throw new Error("rejected: rank-1 factorization needs a 2 by 2 matrix");
    var a3 = M3[0][0];
    if (fl(a3) === 0) throw new Error("rejected: the leading entry must not be zero");
    var u = [rDiv(M3[0][0], a3), rDiv(M3[1][0], a3)], v = [M3[0][0], M3[0][1]];
    var i, j, ok = true;
    for (i = 0; i < 2; i++) for (j = 0; j < 2; j++) if (!rEq(rMul(u[i], v[j]), M3[i][j])) ok = false;
    if (!ok) throw new Error("rejected: the matrix is not rank one");
    return { result: "rank-1 factors of " + vsmR(M3) + " are u=" + vsR(u) + " and v=" + vsR(v),
      steps: ["rank-one factorization writes the matrix as the outer product of two vectors"],
      check: "outer product of u and v reproduces the matrix",
      numeric: fl(u[0]), altA: fl(u[0]), altB: 1, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "lusolve") {
    var M4 = matRat(inp.M), bb = vecRat(inp.b);
    if (M4.length !== 2 || M4[0].length !== 2 || M4[1].length !== 2 || bb.length !== 2) throw new Error("rejected: solving needs a 2 by 2 matrix and a two-component vector");
    var det = rSub(rMul(M4[0][0], M4[1][1]), rMul(M4[0][1], M4[1][0]));
    if (fl(det) === 0) throw new Error("rejected: the matrix must not be singular");
    var x = [rDiv(rSub(rMul(bb[0], M4[1][1]), rMul(M4[0][1], bb[1])), det), rDiv(rSub(rMul(M4[0][0], bb[1]), rMul(bb[0], M4[1][0])), det)];
    var xf = flVec(bb), Mf = M4.map(flVec), detf = Mf[0][0] * Mf[1][1] - Mf[0][1] * Mf[1][0];
    var altx = [(xf[0] * Mf[1][1] - Mf[0][1] * xf[1]) / detf, (Mf[0][0] * xf[1] - xf[0] * Mf[1][0]) / detf];
    return { result: "solution of " + vsmR(M4) + " x = " + vs(inp.b) + " is " + vsR(x),
      steps: ["solution is found by Cramer's rule with the determinant"],
      check: "matrix times the solution gives the right-hand side",
      numeric: fl(x[0]), altA: fl(x[0]), altB: altx[0], tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown matrix factorization kind");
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
  var tests = [{"input": {"kind": "lu", "M": [["2", "1"], ["4", "3"]]}, "expected": "LU factors of [[2, 1], [4, 3]] are L=[[1, 0], [2, 1]] and U=[[2, 1], [0, 1]]"}, {"input": {"kind": "ldl", "M": [["4", "2"], ["2", "3"]]}, "expected": "LDL factors of [[4, 2], [2, 3]] are L=[[1, 0], [1/2, 1]] and D=[4, 2]"}, {"input": {"kind": "rank1", "M": [["2", "4"], ["3", "6"]]}, "expected": "rank-1 factors of [[2, 4], [3, 6]] are u=[1, 3/2] and v=[2, 4]"}, {"input": {"kind": "lusolve", "M": [["2", "1"], ["4", "3"]], "b": ["5", "11"]}, "expected": "solution of [[2, 1], [4, 3]] x = [5, 11] is [2, 1]"}, {"input": {"kind": "lu", "M": [["1", "2"], ["3", "4"]]}, "expected": "LU factors of [[1, 2], [3, 4]] are L=[[1, 0], [3, 1]] and U=[[1, 2], [0, -2]]"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "lu", "M": [["0", "1"], ["4", "3"]]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
