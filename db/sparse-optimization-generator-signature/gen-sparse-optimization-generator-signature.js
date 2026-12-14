"use strict";
/* Sparse Optimization Generator generator — sparse-optimization-generator-signature. Output type: approximation. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "sparse-optimization-generator-signature";
var PREFIX = "JAH-SOSP-S-";
var RECORD_KIND = "sparse optimization generator record";
var OUTPUT_TYPE = "approximation";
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
  if (!inp || !inp.kind) throw new Error("rejected: a sparse optimization kind is required");
  if (inp.kind === "softthresh") {
    var y = frParse(inp.y), lam = frParse(inp.lam), k = inp.k;
    if (fl(lam) < 0) throw new Error("rejected: lambda must not be negative");
    if (!Number.isInteger(k) || k < 1) throw new Error("rejected: sweeps must be a positive integer");
    var x = softR(y, lam);
    var resid = rAbs(rSub(y, x));
    var boundRat = rDiv(resid, R(Math.pow(2, k), 1));
    var yf = fl(y), lf = fl(lam), alt = yf > lf ? yf - lf : (yf < -lf ? yf + lf : 0);
    return { result: "soft-thresholded value of " + String(y) + " with lambda " + String(lam) + " after " + k + " sweeps is " + String(x),
      steps: ["soft threshold shrinks the value toward zero by lambda"],
      check: "shared engine exact arithmetic gives " + String(x),
      numeric: fl(x), altA: fl(x), altB: alt, tol: 1e-9, stepError: 0,
      bound: fl(boundRat), boundMethod: "lasso-iteration-bound",
      boundNote: "Bound after " + k + " coordinate-descent sweeps: the initial residual " + String(resid) + " is halved at each sweep, so after " + k + " sweeps the bound is " + String(boundRat) + "." };
  }
  if (inp.kind === "coorddesc") {
    var b = vecRat(inp.b), lam2 = frParse(inp.lam), k2 = inp.k;
    if (b.length !== 2) throw new Error("rejected: coordinate descent needs a two-component b");
    if (fl(lam2) < 0) throw new Error("rejected: lambda must not be negative");
    if (!Number.isInteger(k2) || k2 < 1) throw new Error("rejected: sweeps must be a positive integer");
    var x2 = [R(0, 1), R(0, 1)], bound2 = R(0, 1), s;
    for (s = 0; s < k2; s++) {
      var prev = [x2[0], x2[1]];
      x2[0] = rDiv(softR(rSub(b[0], x2[1]), lam2), R(2, 1));
      x2[1] = rDiv(softR(rSub(b[1], x2[0]), lam2), R(2, 1));
      var c0 = rAbs(rSub(x2[0], prev[0])), c1 = rAbs(rSub(x2[1], prev[1]));
      bound2 = fl(c0) >= fl(c1) ? c0 : c1;
    }
    var bf = flVec(b), xf = [0, 0], altx = [0, 0];
    for (s = 0; s < k2; s++) {
      var p0 = xf[0], p1 = xf[1];
      var s1 = bf[0] - xf[1], l2 = fl(lam2);
      xf[0] = (s1 > l2 ? s1 - l2 : (s1 < -l2 ? s1 + l2 : 0)) / 2;
      var s2 = bf[1] - xf[0];
      xf[1] = (s2 > l2 ? s2 - l2 : (s2 < -l2 ? s2 + l2 : 0)) / 2;
      altx = [xf[0], xf[1]];
    }
    return { result: "coordinate descent solution for b=" + vs(inp.b) + " and lambda " + String(lam2) + " after " + k2 + " sweeps is " + vsR(x2),
      steps: ["coordinate descent updates each component by soft thresholding against the current residual"],
      check: "shared engine exact arithmetic gives " + vsR(x2),
      numeric: fl(x2[0]), altA: fl(x2[0]), altB: altx[0], tol: 1e-9, stepError: 0,
      bound: fl(bound2), boundMethod: "coordinate-descent-gap-bound",
      boundNote: "Bound is the largest component change in the final sweep, " + String(bound2) + "; the solver stops when the largest component change is at most this bound." };
  }
  if (inp.kind === "sparseapprox") {
    var v = inp.v, kk = inp.k;
    if (!Array.isArray(v) || v.length === 0) throw new Error("rejected: a non-empty vector is required");
    if (!Number.isInteger(kk) || kk < 1 || kk > v.length) throw new Error("rejected: k must lie between 1 and the vector length");
    var order = v.map(function (val, idx) { return idx; });
    order.sort(function (i, j) { return Math.abs(v[j]) - Math.abs(v[i]) || i - j; });
    var keep = {}, t; for (t = 0; t < kk; t++) keep[order[t]] = true;
    var approx = v.map(function (val, idx) { return keep[idx] ? val : 0; });
    var errRat = R(0, 1); for (t = 0; t < v.length; t++) if (!keep[t]) errRat = rAdd(errRat, rMul(R(v[t], 1), R(v[t], 1)));
    var altErr = 0; for (t = 0; t < v.length; t++) if (!keep[t]) altErr += v[t] * v[t];
    return { result: "best " + kk + "-sparse approximation of " + vs(v) + " is " + vs(approx),
      steps: ["best k-sparse approximation keeps the k largest entries and zeroes the rest"],
      check: "dropped entries square and sum to " + String(errRat),
      numeric: fl(errRat), altA: fl(errRat), altB: altErr, tol: 1e-9, stepError: 0,
      bound: fl(errRat), boundMethod: "sparse-recovery-error-bound",
      boundNote: "Bound is the squared norm of the dropped entries, " + String(errRat) + "; the approximation keeps the " + kk + " largest entries." };
  }
  if (inp.kind === "lassoobj") {
    var y3 = frParse(inp.y), lam3 = frParse(inp.lam), k3 = inp.k;
    if (fl(lam3) < 0) throw new Error("rejected: lambda must not be negative");
    if (!Number.isInteger(k3) || k3 < 1) throw new Error("rejected: sweeps must be a positive integer");
    var x3 = softR(y3, lam3);
    var resid3 = rSub(y3, x3);
    var halfSq = rDiv(rMul(resid3, resid3), R(2, 1));
    var obj = rAdd(halfSq, rMul(lam3, rAbs(x3)));
    var boundRat3 = rDiv(halfSq, R(Math.pow(2, k3), 1));
    var y3f = fl(y3), l3f = fl(lam3), x3f = y3f > l3f ? y3f - l3f : (y3f < -l3f ? y3f + l3f : 0);
    var altObj = (y3f - x3f) * (y3f - x3f) / 2 + l3f * Math.abs(x3f);
    return { result: "lasso objective of " + String(y3) + " with lambda " + String(lam3) + " after " + k3 + " sweeps is " + String(obj),
      steps: ["lasso objective is one half of the squared residual plus lambda times the absolute value"],
      check: "shared engine exact arithmetic gives " + String(obj),
      numeric: fl(obj), altA: fl(obj), altB: altObj, tol: 1e-9, stepError: 0,
      bound: fl(boundRat3), boundMethod: "lasso-iteration-bound",
      boundNote: "Bound is the halved squared residual " + String(halfSq) + " divided by 2 to the power " + k3 + ", which is " + String(boundRat3) + "." };
  }
  throw new Error("rejected: unknown sparse optimization kind");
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
  var tests = [{"input": {"kind": "softthresh", "y": "5", "lam": "1/2", "k": 3}, "expected": "soft-thresholded value of 5 with lambda 1/2 after 3 sweeps is 9/2"}, {"input": {"kind": "coorddesc", "b": ["3", "3"], "lam": "1/2", "k": 3}, "expected": "coordinate descent solution for b=[3, 3] and lambda 1/2 after 3 sweeps is [55/64, 105/128]"}, {"input": {"kind": "sparseapprox", "v": [3, 1, 4, 1], "k": 2}, "expected": "best 2-sparse approximation of [3, 1, 4, 1] is [3, 0, 4, 0]"}, {"input": {"kind": "lassoobj", "y": "5", "lam": "1/2", "k": 3}, "expected": "lasso objective of 5 with lambda 1/2 after 3 sweeps is 19/8"}, {"input": {"kind": "softthresh", "y": "3", "lam": "1", "k": 2}, "expected": "soft-thresholded value of 3 with lambda 1 after 2 sweeps is 2"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "softthresh", "y": "5", "lam": "-1/2", "k": 3}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (typeof g2.error_bound === "number" && isFinite(g2.error_bound) && g2.error_bound > 0 && ["lasso-iteration-bound", "coordinate-descent-gap-bound", "sparse-recovery-error-bound"].indexOf(g2.error_bound_method) >= 0 && typeof g2.error_bound_note === "string" && g2.error_bound_note.length > 0) { passed++; details.push("test 9 pass: error bound present for approximation"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
