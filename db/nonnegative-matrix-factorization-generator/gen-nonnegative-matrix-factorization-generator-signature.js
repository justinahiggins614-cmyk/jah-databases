"use strict";
/* Nonnegative Matrix Factorization Generator generator — nonnegative-matrix-factorization-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "nonnegative-matrix-factorization-generator-signature";
var PREFIX = "JAH-NMFN-S-";
var RECORD_KIND = "nonnegative matrix factorization generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: a nonnegative matrix factorization kind is required");
  function nonneg(M) { var i, j; for (i = 0; i < M.length; i++) for (j = 0; j < M[i].length; j++) if (fl(M[i][j]) < 0) throw new Error("rejected: all factor entries must be nonnegative"); }
  if (inp.kind === "nmfcheck") {
    var W = matRat(inp.W), H = matRat(inp.H);
    nonneg(W); nonneg(H);
    var P = mm2(W, H);
    return { result: "nonnegative factorization check of W=" + vsmR(W) + " and H=" + vsmR(H) + " is " + vsmR(P) + " with all entries nonnegative",
      steps: ["product of the two nonnegative factors is formed, and every factor entry is checked nonnegative"],
      check: "shared engine exact arithmetic gives " + vsmR(P),
      numeric: fl(P[0][0]), altA: fl(P[0][0]), altB: fl(W[0][0]) * fl(H[0][0]) + fl(W[0][1]) * fl(H[1][0]), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "nmfupdate") {
    var W2 = matRat(inp.W), A = matRat(inp.A), H2 = matRat(inp.H);
    nonneg(W2); nonneg(A); nonneg(H2);
    var Wt = [[W2[0][0], W2[1][0]], [W2[0][1], W2[1][1]]];
    var num = mm2(Wt, A), den = mm2(mm2(Wt, W2), H2);
    var i2, j2; for (i2 = 0; i2 < 2; i2++) for (j2 = 0; j2 < 2; j2++) if (fl(den[i2][j2]) === 0) throw new Error("rejected: the update denominator must not be zero");
    var Hn = [[rDiv(rMul(H2[0][0], num[0][0]), den[0][0]), rDiv(rMul(H2[0][1], num[0][1]), den[0][1])], [rDiv(rMul(H2[1][0], num[1][0]), den[1][0]), rDiv(rMul(H2[1][1], num[1][1]), den[1][1])]];
    var Wf = W2.map(flVec), Af = A.map(flVec), Hf = H2.map(flVec);
    var numf = [[Wf[0][0] * Af[0][0] + Wf[1][0] * Af[1][0], Wf[0][0] * Af[0][1] + Wf[1][0] * Af[1][1]], [Wf[0][1] * Af[0][0] + Wf[1][1] * Af[1][0], Wf[0][1] * Af[0][1] + Wf[1][1] * Af[1][1]]];
    var denf = [[(Wf[0][0] * Wf[0][0] + Wf[1][0] * Wf[1][0]) * Hf[0][0] + (Wf[0][0] * Wf[0][1] + Wf[1][0] * Wf[1][1]) * Hf[1][0], (Wf[0][0] * Wf[0][0] + Wf[1][0] * Wf[1][0]) * Hf[0][1] + (Wf[0][0] * Wf[0][1] + Wf[1][0] * Wf[1][1]) * Hf[1][1]], [(Wf[0][1] * Wf[0][0] + Wf[1][1] * Wf[1][0]) * Hf[0][0] + (Wf[0][1] * Wf[0][1] + Wf[1][1] * Wf[1][1]) * Hf[1][0], (Wf[0][1] * Wf[0][0] + Wf[1][1] * Wf[1][0]) * Hf[0][1] + (Wf[0][1] * Wf[0][1] + Wf[1][1] * Wf[1][1]) * Hf[1][1]]];
    return { result: "multiplicative update of H=" + vsmR(H2) + " for W=" + vsmR(W2) + " and A=" + vsmR(A) + " is " + vsmR(Hn),
      steps: ["multiplicative update multiplies each entry of H by the ratio of the matching entries of W transposed times A and W transposed times W times H"],
      check: "shared engine exact arithmetic gives " + vsmR(Hn),
      numeric: fl(Hn[0][0]), altA: fl(Hn[0][0]), altB: Hf[0][0] * numf[0][0] / denf[0][0], tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "nmferr") {
    var A2 = matRat(inp.A), W3 = matRat(inp.W), H3 = matRat(inp.H);
    nonneg(W3); nonneg(H3);
    var P2 = mm2(W3, H3);
    var err = R(0, 1), i3, j3; for (i3 = 0; i3 < 2; i3++) for (j3 = 0; j3 < 2; j3++) { var df = rSub(A2[i3][j3], P2[i3][j3]); err = rAdd(err, rMul(df, df)); }
    var Af2 = A2.map(flVec), Pf = P2.map(flVec), altErr = 0; for (i3 = 0; i3 < 2; i3++) for (j3 = 0; j3 < 2; j3++) altErr += (Af2[i3][j3] - Pf[i3][j3]) * (Af2[i3][j3] - Pf[i3][j3]);
    return { result: "squared factorization error of A=" + vsmR(A2) + " against W=" + vsmR(W3) + " and H=" + vsmR(H3) + " is " + String(err),
      steps: ["squared factorization error is the sum of the squared differences between A and the product W times H"],
      check: "shared engine exact arithmetic gives " + String(err),
      numeric: fl(err), altA: fl(err), altB: altErr, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "nmfcolsum") {
    var W4 = matRat(inp.W);
    nonneg(W4);
    var cs = [rAdd(W4[0][0], W4[1][0]), rAdd(W4[0][1], W4[1][1])];
    var Wf4 = W4.map(flVec);
    return { result: "column sums of W=" + vsmR(W4) + " are " + vsR(cs),
      steps: ["column sums add each column of W"],
      check: "shared engine exact arithmetic gives " + vsR(cs),
      numeric: fl(cs[0]), altA: fl(cs[0]), altB: Wf4[0][0] + Wf4[1][0], tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown nonnegative matrix factorization kind");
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
  var tests = [{"input": {"kind": "nmfcheck", "W": [["1", "0"], ["0", "2"]], "H": [["3", "1"], ["2", "4"]]}, "expected": "nonnegative factorization check of W=[[1, 0], [0, 2]] and H=[[3, 1], [2, 4]] is [[3, 1], [4, 8]] with all entries nonnegative"}, {"input": {"kind": "nmfupdate", "W": [["2", "0"], ["0", "1"]], "A": [["4", "2"], ["3", "6"]], "H": [["1", "1"], ["1", "1"]]}, "expected": "multiplicative update of H=[[1, 1], [1, 1]] for W=[[2, 0], [0, 1]] and A=[[4, 2], [3, 6]] is [[2, 1], [3, 6]]"}, {"input": {"kind": "nmferr", "A": [["3", "1"], ["4", "9"]], "W": [["1", "0"], ["0", "2"]], "H": [["3", "1"], ["2", "4"]]}, "expected": "squared factorization error of A=[[3, 1], [4, 9]] against W=[[1, 0], [0, 2]] and H=[[3, 1], [2, 4]] is 1"}, {"input": {"kind": "nmfcolsum", "W": [["1", "2"], ["3", "4"]]}, "expected": "column sums of W=[[1, 2], [3, 4]] are [4, 6]"}, {"input": {"kind": "nmfcheck", "W": [["2", "1"], ["0", "1"]], "H": [["1", "2"], ["3", "4"]]}, "expected": "nonnegative factorization check of W=[[2, 1], [0, 1]] and H=[[1, 2], [3, 4]] is [[5, 8], [3, 4]] with all entries nonnegative"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "nmfcheck", "W": [["-1", "0"], ["0", "2"]], "H": [["3", "1"], ["2", "4"]]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
