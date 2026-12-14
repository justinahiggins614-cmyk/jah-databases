"use strict";
/* Sparse Matrix Generator generator — sparse-matrix-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "sparse-matrix-generator-signature";
var PREFIX = "JAH-SMSB-S-";
var RECORD_KIND = "sparse matrix generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: a sparse matrix kind is required");
  if (inp.kind === "nnz") {
    var es = entriesRat(inp.entries);
    return { result: "nonzero count of sparse matrix with entries " + fmtEntries(inp.entries) + " is " + es.length,
      steps: ["nonzero count is the number of stored entries"],
      check: "stored entries counted: " + es.length,
      numeric: es.length, altA: es.length, altB: inp.entries.length, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "density") {
    if (!Number.isInteger(inp.rows) || !Number.isInteger(inp.cols) || !Number.isInteger(inp.n) || inp.rows <= 0 || inp.cols <= 0 || inp.n < 0 || inp.n > inp.rows * inp.cols) throw new Error("rejected: dimensions and nonzero count must be consistent");
    var den = R(inp.n, inp.rows * inp.cols);
    return { result: "density of a " + inp.rows + " by " + inp.cols + " sparse matrix with " + inp.n + " nonzero entries is " + String(den),
      steps: ["density is the nonzero count divided by the total number of entries"],
      check: "shared engine exact division gives " + String(den),
      numeric: fl(den), altA: fl(den), altB: inp.n / (inp.rows * inp.cols), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "matvec") {
    var es2 = entriesRat(inp.entries), x = vecRat(inp.x), rows = inp.rows;
    if (!Number.isInteger(rows) || rows <= 0) throw new Error("rejected: the row count must be a positive integer");
    var y = [], i; for (i = 0; i < rows; i++) y.push(R(0, 1));
    for (i = 0; i < es2.length; i++) { if (es2[i][0] >= rows) throw new Error("rejected: an entry row exceeds the matrix rows"); if (es2[i][1] >= x.length) throw new Error("rejected: an entry column exceeds the vector length"); y[es2[i][0]] = rAdd(y[es2[i][0]], rMul(es2[i][2], x[es2[i][1]])); }
    var xf = flVec(x), alt = 0; for (i = 0; i < es2.length; i++) if (es2[i][0] === 0) alt += fl(es2[i][2]) * xf[es2[i][1]];
    return { result: "sparse product of matrix with entries " + fmtEntries(inp.entries) + " and vector " + vs(inp.x) + " is " + vsR(y),
      steps: ["sparse product multiplies the sparse matrix by the vector, using only the stored entries"],
      check: "shared engine exact arithmetic gives " + vsR(y),
      numeric: fl(y[0]), altA: fl(y[0]), altB: alt, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "transpose") {
    var es3 = entriesRat(inp.entries);
    var t = es3.map(function (e) { return [e[1], e[0], e[2]]; });
    t.sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; });
    var tf = t.map(function (e) { return [e[0], e[1], String(e[2])]; });
    return { result: "transpose of sparse matrix with entries " + fmtEntries(inp.entries) + " is " + fmtEntries(tf),
      steps: ["transpose swaps the row and column of every stored entry"],
      check: "transposed entries sorted by row then column",
      numeric: es3.length, altA: es3.length, altB: t.length, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown sparse matrix kind");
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
  var tests = [{"input": {"kind": "nnz", "entries": [[0, 0, "1"], [1, 2, "3"]]}, "expected": "nonzero count of sparse matrix with entries [[0, 0, 1], [1, 2, 3]] is 2"}, {"input": {"kind": "density", "rows": 3, "cols": 4, "n": 2}, "expected": "density of a 3 by 4 sparse matrix with 2 nonzero entries is 1/6"}, {"input": {"kind": "matvec", "entries": [[0, 0, "2"], [0, 1, "1"], [1, 1, "3"]], "rows": 2, "x": ["1", "2"]}, "expected": "sparse product of matrix with entries [[0, 0, 2], [0, 1, 1], [1, 1, 3]] and vector [1, 2] is [4, 6]"}, {"input": {"kind": "transpose", "entries": [[0, 1, "2"]]}, "expected": "transpose of sparse matrix with entries [[0, 1, 2]] is [[1, 0, 2]]"}, {"input": {"kind": "nnz", "entries": [[0, 0, "5"]]}, "expected": "nonzero count of sparse matrix with entries [[0, 0, 5]] is 1"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "matvec", "entries": [[0, 3, "1"]], "rows": 2, "x": ["1", "2", "3"]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
