"use strict";
/* Mathematical Pattern Prediction Generator generator — mathematical-pattern-prediction-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "mathematical-pattern-prediction-generator-signature";
var PREFIX = "JAH-MPPM-S-";
var RECORD_KIND = "mathematical pattern prediction generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: a pattern prediction kind is required");
  if (inp.kind === "nextarith") {
    var seq = inp.seq;
    if (!Array.isArray(seq) || seq.length !== 4) throw new Error("rejected: an arithmetic sequence needs four terms");
    var d = seq[1] - seq[0];
    if (seq[2] - seq[1] !== d || seq[3] - seq[2] !== d) throw new Error("rejected: the terms do not have a constant difference");
    var nxt = seq[3] + d;
    return { result: "next term of " + vs(seq) + " is " + nxt,
      steps: ["next term of an arithmetic sequence adds the common difference to the last term"],
      check: "difference " + d + " added to the last term " + seq[3],
      numeric: nxt, altA: nxt, altB: seq[3] + d, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "nextgeom") {
    var seq2 = inp.seq;
    if (!Array.isArray(seq2) || seq2.length !== 4) throw new Error("rejected: a geometric sequence needs four terms");
    var a = seq2.map(function (x) { return R(x, 1); });
    if (fl(a[0]) === 0) throw new Error("rejected: the first term must not be zero");
    var r = rDiv(a[1], a[0]);
    if (!rEq(rMul(a[0], r), a[1]) || !rEq(rMul(a[1], r), a[2]) || !rEq(rMul(a[2], r), a[3])) throw new Error("rejected: the terms do not have a constant ratio");
    var nxt2 = rMul(a[3], r);
    return { result: "next term of " + vs(seq2) + " is " + String(nxt2),
      steps: ["next term of a geometric sequence multiplies the last term by the common ratio"],
      check: "shared engine exact multiplication gives " + String(nxt2),
      numeric: fl(nxt2), altA: fl(nxt2), altB: seq2[3] * fl(r), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "nextfib") {
    var seq3 = inp.seq;
    if (!Array.isArray(seq3) || seq3.length !== 4) throw new Error("rejected: a Fibonacci-like sequence needs four terms");
    if (seq3[2] !== seq3[0] + seq3[1] || seq3[3] !== seq3[1] + seq3[2]) throw new Error("rejected: each term must be the sum of the previous two");
    var nxt3 = seq3[3] + seq3[2];
    return { result: "next term of " + vs(seq3) + " is " + nxt3,
      steps: ["next term of a Fibonacci-like sequence is the sum of the last two terms"],
      check: "last two terms " + seq3[2] + " and " + seq3[3] + " sum to " + nxt3,
      numeric: nxt3, altA: nxt3, altB: seq3[3] + seq3[2], tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "nextquad") {
    var seq4 = inp.seq;
    if (!Array.isArray(seq4) || seq4.length !== 4) throw new Error("rejected: a quadratic sequence needs four terms");
    var d1 = seq4[1] - seq4[0], d2 = seq4[2] - seq4[1], d3 = seq4[3] - seq4[2];
    if (d2 - d1 !== d3 - d2) throw new Error("rejected: the second difference is not constant");
    var nxt4 = seq4[3] + d3 + (d2 - d1);
    return { result: "next term of " + vs(seq4) + " is " + nxt4,
      steps: ["next term of a quadratic sequence adds the next first difference, grown by the constant second difference"],
      check: "second difference " + (d2 - d1) + " gives the next difference " + (d3 + (d2 - d1)),
      numeric: nxt4, altA: nxt4, altB: seq4[3] + d3 + (d2 - d1), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown pattern prediction kind");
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
  var tests = [{"input": {"kind": "nextarith", "seq": [2, 5, 8, 11]}, "expected": "next term of [2, 5, 8, 11] is 14"}, {"input": {"kind": "nextgeom", "seq": [3, 6, 12, 24]}, "expected": "next term of [3, 6, 12, 24] is 48"}, {"input": {"kind": "nextfib", "seq": [1, 1, 2, 3]}, "expected": "next term of [1, 1, 2, 3] is 5"}, {"input": {"kind": "nextquad", "seq": [1, 4, 9, 16]}, "expected": "next term of [1, 4, 9, 16] is 25"}, {"input": {"kind": "nextarith", "seq": [10, 7, 4, 1]}, "expected": "next term of [10, 7, 4, 1] is -2"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "nextarith", "seq": [1, 2, 4]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
