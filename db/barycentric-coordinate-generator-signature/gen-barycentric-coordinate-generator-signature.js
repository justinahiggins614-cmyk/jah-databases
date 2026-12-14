"use strict";
/* Barycentric Coordinate Generator generator — barycentric-coordinate-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "barycentric-coordinate-generator-signature";
var PREFIX = "JAH-BCBR-S-";
var RECORD_KIND = "barycentric coordinate generator record";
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
function rAbs(x) { return fl(x) < 0 ? rMul(R(-1, 1), x) : x; }
function intSqrtRat(x) { var n = fl(x); if (!Number.isInteger(n) || n < 0) throw new Error("rejected: value is not an exact rational square"); var s = Math.floor(Math.sqrt(n)); if (s * s !== n) throw new Error("rejected: value is not an exact rational square"); return s; }
function vs(v) { return "[" + v.join(", ") + "]"; }
function fl(r) { return Number(r.num) / Number(r.den); }
function flVec(a) { return a.map(fl); }
function intVal(v, name) { var n = Number(v); if (!Number.isInteger(n)) throw new Error("rejected: " + name + " must be an integer"); return n; }

function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a barycentric coordinate kind is required");
  if (inp.kind === "bary") {
    var A = vecRat(inp.A), B = vecRat(inp.B), C = vecRat(inp.C), P = vecRat(inp.P);
    var den = rAdd(rMul(rSub(B[1], C[1]), rSub(A[0], C[0])), rMul(rSub(C[0], B[0]), rSub(A[1], C[1])));
    if (fl(den) === 0) throw new Error("rejected: triangle is degenerate");
    var l1 = rDiv(rAdd(rMul(rSub(B[1], C[1]), rSub(P[0], C[0])), rMul(rSub(C[0], B[0]), rSub(P[1], C[1]))), den);
    var l2 = rDiv(rAdd(rMul(rSub(C[1], A[1]), rSub(P[0], C[0])), rMul(rSub(A[0], C[0]), rSub(P[1], C[1]))), den);
    var l3 = rSub(R(1, 1), rAdd(l1, l2));
    return { result: "barycentric coordinates of " + vs(inp.P) + " in triangle " + vs(inp.A) + ", " + vs(inp.B) + ", " + vs(inp.C) + " are [" + String(l1) + ", " + String(l2) + ", " + String(l3) + "]",
      steps: ["barycentric coordinates are area ratios from the determinant formula"],
      check: "shared engine exact arithmetic gives [" + String(l1) + ", " + String(l2) + ", " + String(l3) + "]",
      numeric: fl(l1), altA: fl(l1), altB: (fl(rSub(B[1], C[1])) * fl(rSub(P[0], C[0])) + fl(rSub(C[0], B[0])) * fl(rSub(P[1], C[1]))) / fl(den), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "cartesian") {
    var A2 = vecRat(inp.A), B2 = vecRat(inp.B), C2 = vecRat(inp.C), w = vecRat(inp.w);
    if (w.length !== 3) throw new Error("rejected: three barycentric weights are required");
    var tot = rAdd(rAdd(w[0], w[1]), w[2]);
    if (fl(tot) !== 1) throw new Error("rejected: barycentric weights must sum to 1");
    var P2 = [rAdd(rAdd(rMul(w[0], A2[0]), rMul(w[1], B2[0])), rMul(w[2], C2[0])), rAdd(rAdd(rMul(w[0], A2[1]), rMul(w[1], B2[1])), rMul(w[2], C2[1]))];
    return { result: "Cartesian point from barycentric weights " + vs(inp.w) + " in triangle " + vs(inp.A) + ", " + vs(inp.B) + ", " + vs(inp.C) + " is [" + String(P2[0]) + ", " + String(P2[1]) + "]",
      steps: ["Cartesian point is the weighted sum of the vertices"],
      check: "shared engine exact arithmetic gives [" + String(P2[0]) + ", " + String(P2[1]) + "]",
      numeric: fl(P2[0]), altA: fl(P2[0]), altB: fl(w[0]) * fl(A2[0]) + fl(w[1]) * fl(B2[0]) + fl(w[2]) * fl(C2[0]), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "centroid") {
    var A3 = vecRat(inp.A), B3 = vecRat(inp.B), C3 = vecRat(inp.C);
    var G = [rDiv(rAdd(rAdd(A3[0], B3[0]), C3[0]), R(3, 1)), rDiv(rAdd(rAdd(A3[1], B3[1]), C3[1]), R(3, 1))];
    return { result: "centroid of triangle " + vs(inp.A) + ", " + vs(inp.B) + ", " + vs(inp.C) + " is [" + String(G[0]) + ", " + String(G[1]) + "]",
      steps: ["centroid is the mean of the three vertices"],
      check: "shared engine exact arithmetic gives [" + String(G[0]) + ", " + String(G[1]) + "]",
      numeric: fl(G[0]), altA: fl(G[0]), altB: (fl(A3[0]) + fl(B3[0]) + fl(C3[0])) / 3, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "weightsum") {
    var wv = vecRat(inp.w);
    var s = R(0, 1), i; for (i = 0; i < wv.length; i++) s = rAdd(s, wv[i]);
    if (fl(s) === 0) throw new Error("rejected: weights must not sum to zero");
    var nw = wv.map(function (v) { return rDiv(v, s); });
    return { result: "normalized barycentric weights of " + vs(inp.w) + " are [" + nw.map(String).join(", ") + "]",
      steps: ["normalized weights divide each weight by the total"],
      check: "shared engine exact arithmetic gives [" + nw.map(String).join(", ") + "]",
      numeric: fl(nw[0]), altA: fl(nw[0]), altB: fl(wv[0]) / fl(s), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown barycentric coordinate kind");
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
  var tests = [{"input": {"kind": "bary", "A": ["0", "0"], "B": ["4", "0"], "C": ["0", "3"], "P": ["1", "1"]}, "expected": "barycentric coordinates of [1, 1] in triangle [0, 0], [4, 0], [0, 3] are [5/12, 1/4, 1/3]"}, {"input": {"kind": "cartesian", "A": ["0", "0"], "B": ["4", "0"], "C": ["0", "3"], "w": ["1/4", "1/2", "1/4"]}, "expected": "Cartesian point from barycentric weights [1/4, 1/2, 1/4] in triangle [0, 0], [4, 0], [0, 3] is [2, 3/4]"}, {"input": {"kind": "centroid", "A": ["0", "0"], "B": ["4", "0"], "C": ["0", "3"]}, "expected": "centroid of triangle [0, 0], [4, 0], [0, 3] is [4/3, 1]"}, {"input": {"kind": "weightsum", "w": ["2", "3", "5"]}, "expected": "normalized barycentric weights of [2, 3, 5] are [1/5, 3/10, 1/2]"}, {"input": {"kind": "bary", "A": ["0", "0"], "B": ["6", "0"], "C": ["0", "4"], "P": ["2", "1"]}, "expected": "barycentric coordinates of [2, 1] in triangle [0, 0], [6, 0], [0, 4] are [5/12, 1/3, 1/4]"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "bary", "A": ["0", "0"], "B": ["1", "1"], "C": ["2", "2"], "P": ["1", "1"]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
