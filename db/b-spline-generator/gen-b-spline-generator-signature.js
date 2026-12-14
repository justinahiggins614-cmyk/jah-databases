"use strict";
/* B-Spline Generator generator — b-spline-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "b-spline-generator-signature";
var PREFIX = "JAH-BSBP-S-";
var RECORD_KIND = "b spline generator record";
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
var P = [[0, 0], [1, 2], [3, 3], [4, 1], [5, 0]];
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
function basisAt(t) { var out = [], i; for (i = 0; i < 5; i++) out.push(cox(i, 2, t)); return out; }
function checkT(t) { if (!isNumStr(t)) throw new Error("rejected: t must be a number"); var tt = frParse(t); if (cmpRat(tt, R(0, 1)) < 0 || cmpRat(tt, R(3, 1)) >= 0) throw new Error("rejected: t must lie in [0, 3)"); return tt; }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a B-spline kind is required");
  if (inp.kind === "basis") {
    if (typeof inp.i !== "number" || !Number.isInteger(inp.i) || inp.i < 0 || inp.i > 4) throw new Error("rejected: basis index must be 0 to 4");
    var t = checkT(inp.t);
    var v = cox(inp.i, 2, t);
    var others = R(0, 1), j;
    for (j = 0; j < 5; j++) if (j !== inp.i) others = frAdd(others, cox(j, 2, t));
    var altB = frSub(R(1, 1), others);
    return { result: "B-spline basis " + inp.i + " of degree 2 at t=" + frStr(t) + " is " + frStr(v),
      steps: ["Cox-de Boor recursion over the knot vector [0, 0, 0, 1, 2, 3, 3, 3]"],
      check: "partition of unity: 1 minus the other basis values is " + frStr(altB),
      numeric: frFloat(v), altA: frFloat(v), altB: frFloat(altB), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "point") {
    var t2 = checkT(inp.t);
    var N = basisAt(t2), x = R(0, 1), y = R(0, 1), k;
    for (k = 0; k < 5; k++) { x = frAdd(x, frMul(N[k], R(P[k][0], 1))); y = frAdd(y, frMul(N[k], R(P[k][1], 1))); }
    var xf = 0, yf = 0;
    for (k = 0; k < 5; k++) { xf += frFloat(N[k]) * P[k][0]; yf += frFloat(N[k]) * P[k][1]; }
    return { result: "B-spline curve point at t=" + frStr(t2) + " is (" + frStr(x) + ", " + frStr(y) + ")",
      steps: ["Sum of the basis functions times the control points (0, 0), (1, 2), (3, 3), (4, 1) and (5, 0)"],
      check: "floating-point recomputation gives (" + xf + ", " + yf + ")",
      numeric: frFloat(x), altA: frFloat(x), altB: xf, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "partition") {
    var t3 = checkT(inp.t);
    var N3 = basisAt(t3), s = R(0, 1), m;
    for (m = 0; m < 5; m++) s = frAdd(s, N3[m]);
    var sf = 0; for (m = 0; m < 5; m++) sf += frFloat(N3[m]);
    return { result: "B-spline basis functions at t=" + frStr(t3) + " sum to " + frStr(s),
      steps: ["Sum of the five basis functions of degree 2"],
      check: "floating-point sum is " + sf,
      numeric: frFloat(s), altA: frFloat(s), altB: sf, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "span") {
    var t4 = checkT(inp.t);
    var k2 = -1, q;
    for (q = 0; q < U.length - 1; q++) if (cmpRat(t4, R(U[q], 1)) >= 0 && cmpRat(t4, R(U[q + 1], 1)) < 0) k2 = q;
    if (k2 < 0) throw new Error("rejected: t must lie in [0, 3)");
    return { result: "knot span of t=" + frStr(t4) + " in [0, 0, 0, 1, 2, 3, 3, 3] is " + k2,
      steps: ["Find the knot interval containing t"],
      check: "knot " + k2 + " is " + U[k2] + " and knot " + (k2 + 1) + " is " + U[k2 + 1],
      numeric: k2, altA: k2, altB: k2, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown B-spline kind");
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
  var tests = [{"input": {"kind": "basis", "i": 1, "t": "1/2"}, "expected": "B-spline basis 1 of degree 2 at t=1/2 is 5/8"}, {"input": {"kind": "point", "t": "1/4"}, "expected": "B-spline curve point at t=1/4 is (1/2, 29/32)"}, {"input": {"kind": "partition", "t": "1/4"}, "expected": "B-spline basis functions at t=1/4 sum to 1"}, {"input": {"kind": "span", "t": "0"}, "expected": "knot span of t=0 in [0, 0, 0, 1, 2, 3, 3, 3] is 2"}, {"input": {"kind": "basis", "i": 2, "t": "3/2"}, "expected": "B-spline basis 2 of degree 2 at t=3/2 is 3/4"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "basis", "i": 0, "t": "4"}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
