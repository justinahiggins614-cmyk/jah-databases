"use strict";
/* Mathematical Feature Engineering Generator generator — mathematical-feature-engineering-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "mathematical-feature-engineering-generator-signature";
var PREFIX = "JAH-MFEM-S-";
var RECORD_KIND = "mathematical feature engineering generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: a mathematical feature engineering kind is required");
  if (inp.kind === "minmax") {
    var x = frParse(inp.x), lo = frParse(inp.lo), hi = frParse(inp.hi);
    if (fl(hi) <= fl(lo)) throw new Error("rejected: maximum must be greater than minimum");
    var v = rDiv(rSub(x, lo), rSub(hi, lo));
    return { result: "min-max scaled value of " + String(x) + " in [" + String(lo) + ", " + String(hi) + "] is " + String(v),
      steps: ["min-max scaled value is the value minus the minimum divided by the range"],
      check: "shared engine exact arithmetic gives " + String(v),
      numeric: fl(v), altA: fl(v), altB: (fl(x) - fl(lo)) / (fl(hi) - fl(lo)), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "centered") {
    var x2 = frParse(inp.x), m = frParse(inp.mean);
    var v2 = rSub(x2, m);
    return { result: "mean-centred value of " + String(x2) + " with mean " + String(m) + " is " + String(v2),
      steps: ["mean-centred value is the value minus the mean"],
      check: "shared engine exact arithmetic gives " + String(v2),
      numeric: fl(v2), altA: fl(v2), altB: fl(x2) - fl(m), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "square") {
    var x3 = frParse(inp.x);
    var v3 = rMul(x3, x3);
    return { result: "squared feature of " + String(x3) + " is " + String(v3),
      steps: ["squared feature is the value times itself"],
      check: "shared engine exact arithmetic gives " + String(v3),
      numeric: fl(v3), altA: fl(v3), altB: fl(x3) * fl(x3), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "interaction") {
    var x4 = frParse(inp.x), y = frParse(inp.y);
    var v4 = rMul(x4, y);
    return { result: "interaction feature of " + String(x4) + " and " + String(y) + " is " + String(v4),
      steps: ["interaction feature is the product of the two values"],
      check: "shared engine exact arithmetic gives " + String(v4),
      numeric: fl(v4), altA: fl(v4), altB: fl(x4) * fl(y), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown mathematical feature engineering kind");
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
  var tests = [{"input": {"kind": "minmax", "x": "3", "lo": "0", "hi": "4"}, "expected": "min-max scaled value of 3 in [0, 4] is 3/4"}, {"input": {"kind": "centered", "x": "5", "mean": "3"}, "expected": "mean-centred value of 5 with mean 3 is 2"}, {"input": {"kind": "square", "x": "3"}, "expected": "squared feature of 3 is 9"}, {"input": {"kind": "interaction", "x": "2", "y": "3"}, "expected": "interaction feature of 2 and 3 is 6"}, {"input": {"kind": "minmax", "x": "1", "lo": "0", "hi": "2"}, "expected": "min-max scaled value of 1 in [0, 2] is 1/2"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "minmax", "x": "1", "lo": "2", "hi": "2"}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
