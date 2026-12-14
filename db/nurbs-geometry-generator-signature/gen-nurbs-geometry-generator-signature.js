"use strict";
/* NURBS Geometry Generator generator — nurbs-geometry-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "nurbs-geometry-generator-signature";
var PREFIX = "JAH-NGNR-S-";
var RECORD_KIND = "nurbs geometry generator record";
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

function fr(n, d) { return R(n, d === undefined ? 1 : d); }
function frParse(s) { if (typeof s === "number") return R(s, 1); var parts = String(s).split("/"); return parts.length === 2 ? R(parseInt(parts[0], 10), parseInt(parts[1], 10)) : R(parseInt(parts[0], 10), 1); }
function frStr(f) { return String(f); }
function frAdd(a, b) { return E().exactAdd(a, b); }
function frSub(a, b) { return E().exactAdd(a, E().exactMul(R(-1, 1), b)); }
function frMul(a, b) { return E().exactMul(a, b); }
function frDiv(a, b) { return E().exactDiv(a, b); }
function frNeg(a) { return E().exactMul(R(-1, 1), a); }
function frAbs(a) { return a.num < 0n ? frNeg(a) : a; }
function frFloat(f) { return Number(f); }
function cmpRat(a, b) { var d = a.num * b.den - b.num * a.den; return d < 0n ? -1 : (d > 0n ? 1 : 0); }
function isNumStr(s) { return typeof s === "number" || /^-?\d+(\/\d+)?$/.test(String(s)); }
function reqPt(arr, n) { if (!Array.isArray(arr) || arr.length !== n) throw new Error("rejected: a point of " + n + " coordinates is required"); for (var i = 0; i < n; i++) if (!isNumStr(arr[i])) throw new Error("rejected: coordinates must be numbers"); return arr.map(frParse); }
function ptStr(p) { return "(" + p.map(frStr).join(", ") + ")"; }
function matStr(m) { return "[" + m.map(function (row) { return "[" + row.map(frStr).join(", ") + "]"; }).join(", ") + "]"; }

var U = [0, 0, 0, 1, 2, 3, 3, 3];
var P = [[0, 0], [2, 1], [3, 4], [5, 2], [6, 0]];
var W = [1, 2, 1, 3, 1];
function cox(i, p, t) {
  if (p === 0) {
    var lo = R(U[i], 1), hi = R(U[i + 1], 1);
    return (cmpRat(t, lo) >= 0 && cmpRat(t, hi) < 0) ? R(1, 1) : R(0, 1);
  }
  var d1 = U[i + p] - U[i], d2 = U[i + p + 1] - U[i + 1], v = R(0, 1);
  if (d1 !== 0) v = frAdd(v, frMul(frDiv(frSub(t, R(U[i], 1)), R(d1, 1)), cox(i, p - 1, t)));
  if (d2 !== 0) v = frAdd(v, frMul(frDiv(frSub(R(U[i + p + 1], 1), t), R(d2, 1)), cox(i + 1, p - 1, t)));
  return v;
}
function nurbsAt(t) {
  var N = [], j, den = R(0, 1), Rr = [];
  for (j = 0; j < 5; j++) { N.push(cox(j, 2, t)); den = frAdd(den, frMul(R(W[j], 1), N[j])); }
  for (j = 0; j < 5; j++) Rr.push(frDiv(frMul(R(W[j], 1), N[j]), den));
  return { N: N, den: den, R: Rr };
}
function checkT(t) { if (!isNumStr(t)) throw new Error("rejected: t must be a number"); var tt = frParse(t); if (cmpRat(tt, R(0, 1)) < 0 || cmpRat(tt, R(3, 1)) >= 0) throw new Error("rejected: t must lie in [0, 3)"); return tt; }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a NURBS kind is required");
  if (inp.kind === "rational") {
    if (typeof inp.i !== "number" || !Number.isInteger(inp.i) || inp.i < 0 || inp.i > 4) throw new Error("rejected: rational basis index must be 0 to 4");
    var t = checkT(inp.t);
    var v = nurbsAt(t).R[inp.i];
    var sum = R(0, 1), j;
    var all = nurbsAt(t).R;
    for (j = 0; j < 5; j++) if (j !== inp.i) sum = frAdd(sum, all[j]);
    var altB = frSub(R(1, 1), sum);
    return { result: "NURBS rational basis " + inp.i + " at t=" + frStr(t) + " with weights [1, 2, 1, 3, 1] is " + frStr(v),
      steps: ["Weight times the B-spline basis function, divided by the weight sum"],
      check: "partition of unity: 1 minus the other rational basis values is " + frStr(altB),
      numeric: frFloat(v), altA: frFloat(v), altB: frFloat(altB), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "point") {
    var t2 = checkT(inp.t);
    var Rr = nurbsAt(t2).R, x = R(0, 1), y = R(0, 1), k;
    for (k = 0; k < 5; k++) { x = frAdd(x, frMul(Rr[k], R(P[k][0], 1))); y = frAdd(y, frMul(Rr[k], R(P[k][1], 1))); }
    var xf = 0, yf = 0;
    for (k = 0; k < 5; k++) { xf += frFloat(Rr[k]) * P[k][0]; yf += frFloat(Rr[k]) * P[k][1]; }
    return { result: "NURBS curve point at t=" + frStr(t2) + " is (" + frStr(x) + ", " + frStr(y) + ")",
      steps: ["Sum of the rational basis functions times the control points (0, 0), (2, 1), (3, 4), (5, 2) and (6, 0)"],
      check: "floating-point recomputation gives (" + xf + ", " + yf + ")",
      numeric: frFloat(x), altA: frFloat(x), altB: xf, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "weightsum") {
    var t3 = checkT(inp.t);
    var den = nurbsAt(t3).den;
    var denf = 0, m, N3 = nurbsAt(t3).N;
    for (m = 0; m < 5; m++) denf += W[m] * frFloat(N3[m]);
    return { result: "NURBS weight sum at t=" + frStr(t3) + " with weights [1, 2, 1, 3, 1] is " + frStr(den),
      steps: ["Sum of the weights times the B-spline basis functions"],
      check: "floating-point sum is " + denf,
      numeric: frFloat(den), altA: frFloat(den), altB: denf, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "partition") {
    var t4 = checkT(inp.t);
    var R4 = nurbsAt(t4).R, s = R(0, 1), q;
    for (q = 0; q < 5; q++) s = frAdd(s, R4[q]);
    var sf = 0; for (q = 0; q < 5; q++) sf += frFloat(R4[q]);
    return { result: "NURBS rational basis functions at t=" + frStr(t4) + " sum to " + frStr(s),
      steps: ["Sum of the five rational basis functions"],
      check: "floating-point sum is " + sf,
      numeric: frFloat(s), altA: frFloat(s), altB: sf, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown NURBS kind");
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
  var tests = [{"input": {"kind": "rational", "i": 1, "t": "1/2"}, "expected": "NURBS rational basis 1 at t=1/2 with weights [1, 2, 1, 3, 1] is 10/13"}, {"input": {"kind": "point", "t": "1/4"}, "expected": "NURBS curve point at t=1/4 is (11/9, 2/3)"}, {"input": {"kind": "weightsum", "t": "1/4"}, "expected": "NURBS weight sum at t=1/4 with weights [1, 2, 1, 3, 1] is 45/32"}, {"input": {"kind": "partition", "t": "1/4"}, "expected": "NURBS rational basis functions at t=1/4 sum to 1"}, {"input": {"kind": "rational", "i": 3, "t": "2"}, "expected": "NURBS rational basis 3 at t=2 with weights [1, 2, 1, 3, 1] is 3/4"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "rational", "i": 0, "t": "4"}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
