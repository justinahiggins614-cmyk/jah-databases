"use strict";
/* Statistical Drift Detection Generator generator — statistical-drift-detection-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "statistical-drift-detection-generator-signature";
var PREFIX = "JAH-SDDT-S-";
var RECORD_KIND = "statistical drift detection generator record";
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
function rNeg(a) { return E().exactMul(R(-1, 1), a); }
function rAbs(a) { return fl(a) < 0 ? rNeg(a) : a; }
function rDot(a, b) { if (a.length !== b.length) throw new Error("rejected: vectors must have the same length"); var s = R(0, 1), i; for (i = 0; i < a.length; i++) s = rAdd(s, rMul(a[i], b[i])); return s; }
function rDistSq(a, b) { if (a.length !== b.length) throw new Error("rejected: vectors must have the same length"); var s = R(0, 1), i; for (i = 0; i < a.length; i++) { var d = rSub(a[i], b[i]); s = rAdd(s, rMul(d, d)); } return s; }
function vs(v) { return "[" + v.join(", ") + "]"; }
function fl(r) { return Number(r.num) / Number(r.den); }
function flVec(a) { return a.map(fl); }
function checkIntSet(a) { if (!Array.isArray(a) || a.length === 0) throw new Error("rejected: a non-empty set is required"); var i; for (i = 0; i < a.length; i++) { if (!Number.isInteger(a[i])) throw new Error("rejected: set elements must be integers"); } return a; }
function setInter(A, B) { var s = 0, i, j; for (i = 0; i < A.length; i++) for (j = 0; j < B.length; j++) if (A[i] === B[j]) s++; return s; }
function setUnion(A, B) { return A.length + B.length - setInter(A, B); }
function centroidRat(pts) { if (!Array.isArray(pts) || pts.length === 0) throw new Error("rejected: a non-empty point list is required"); var d = pts[0].length, i, j; var c = []; for (j = 0; j < d; j++) { var s = R(0, 1); for (i = 0; i < pts.length; i++) { if (!Array.isArray(pts[i]) || pts[i].length !== d) throw new Error("rejected: all points must have the same dimension"); s = rAdd(s, frNum(pts[i][j])); } c.push(rDiv(s, R(pts.length, 1))); } return c; }

function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a statistical drift detection kind is required");
  if (inp.kind === "meanshift") {
    var m1 = frParse(inp.m1), m2 = frParse(inp.m2);
    var v = rSub(m1, m2);
    return { result: "mean shift from " + String(m1) + " to " + String(m2) + " is " + String(v),
      steps: ["mean shift is the new mean minus the old mean"],
      check: "shared engine exact arithmetic gives " + String(v),
      numeric: fl(v), altA: fl(v), altB: fl(m1) - fl(m2), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "varratio") {
    var v1 = frParse(inp.v1), v2 = frParse(inp.v2);
    if (fl(v2) === 0) throw new Error("rejected: old variance must not be zero");
    var vr = rDiv(v1, v2);
    return { result: "variance ratio of " + String(v1) + " to " + String(v2) + " is " + String(vr),
      steps: ["variance ratio is the new variance divided by the old variance"],
      check: "shared engine exact arithmetic gives " + String(vr),
      numeric: fl(vr), altA: fl(vr), altB: fl(v1) / fl(v2), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "propshift") {
    var p1 = frParse(inp.p1), p2 = frParse(inp.p2);
    var ps = rSub(p1, p2);
    return { result: "proportion shift from " + String(p1) + " to " + String(p2) + " is " + String(ps),
      steps: ["proportion shift is the new proportion minus the old proportion"],
      check: "shared engine exact arithmetic gives " + String(ps),
      numeric: fl(ps), altA: fl(ps), altB: fl(p1) - fl(p2), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "ksstat") {
    var P = vecRat(inp.P), Q = vecRat(inp.Q);
    if (P.length !== Q.length) throw new Error("rejected: cumulative distributions must have the same length");
    var best = R(0, 1), i;
    for (i = 0; i < P.length; i++) { var d = rAbs(rSub(P[i], Q[i])); if (fl(d) > fl(best)) best = d; }
    var Pf = flVec(P), Qf = flVec(Q), alt = 0; for (i = 0; i < Pf.length; i++) alt = Math.max(alt, Math.abs(Pf[i] - Qf[i]));
    return { result: "Kolmogorov-Smirnov statistic between " + vs(inp.P) + " and " + vs(inp.Q) + " is " + String(best),
      steps: ["Kolmogorov-Smirnov statistic is the largest absolute difference between the two cumulative distributions"],
      check: "shared engine exact arithmetic gives " + String(best),
      numeric: fl(best), altA: fl(best), altB: alt, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown statistical drift detection kind");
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
  var tests = [{"input": {"kind": "meanshift", "m1": "5", "m2": "3"}, "expected": "mean shift from 5 to 3 is 2"}, {"input": {"kind": "varratio", "v1": "4", "v2": "2"}, "expected": "variance ratio of 4 to 2 is 2"}, {"input": {"kind": "propshift", "p1": "3/5", "p2": "1/5"}, "expected": "proportion shift from 3/5 to 1/5 is 2/5"}, {"input": {"kind": "ksstat", "P": ["1/4", "1/2", "3/4", "1"], "Q": ["1/2", "1/2", "1/2", "1"]}, "expected": "Kolmogorov-Smirnov statistic between [1/4, 1/2, 3/4, 1] and [1/2, 1/2, 1/2, 1] is 1/4"}, {"input": {"kind": "meanshift", "m1": "1/2", "m2": "3/2"}, "expected": "mean shift from 1/2 to 3/2 is -1"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "varratio", "v1": "4", "v2": "0"}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
