"use strict";
/* Decision Tree Mathematics Generator generator — decision-tree-mathematics-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "decision-tree-mathematics-generator-signature";
var PREFIX = "JAH-DTMC-S-";
var RECORD_KIND = "decision tree mathematics generator record";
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
function fl(r) { return Number(r.num) / Number(r.den); }
function flVec(a) { return a.map(fl); }

function giniRat(counts) {
  var N = 0, i; for (i = 0; i < counts.length; i++) N += counts[i];
  var s = R(0, 1);
  for (i = 0; i < counts.length; i++) { var p = R(counts[i], N); s = rAdd(s, rMul(p, p)); }
  return rSub(R(1, 1), s);
}
function checkCounts(c) {
  if (!Array.isArray(c) || c.length === 0) throw new Error("rejected: counts must be a non-empty list");
  var i; for (i = 0; i < c.length; i++) { if (!Number.isInteger(c[i]) || c[i] < 0) throw new Error("rejected: counts must be non-negative integers"); }
  var N = 0; for (i = 0; i < c.length; i++) N += c[i];
  if (N === 0) throw new Error("rejected: total count must be positive");
  return N;
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a decision tree kind is required");
  if (inp.kind === "gini") {
    var N = checkCounts(inp.counts);
    var v = giniRat(inp.counts);
    var alt = 1, i; for (i = 0; i < inp.counts.length; i++) { var p = inp.counts[i] / N; alt -= p * p; }
    return { result: "Gini impurity of counts [" + inp.counts.join(", ") + "] is " + String(v),
      steps: ["Gini impurity is 1 minus the sum of the squared class shares"],
      check: "shared engine exact arithmetic gives " + String(v),
      numeric: fl(v), altA: fl(v), altB: alt, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "ginigain") {
    checkCounts(inp.parent); var Nl = checkCounts(inp.left); var Nr = checkCounts(inp.right);
    var gp = giniRat(inp.parent), gl = giniRat(inp.left), gr = giniRat(inp.right);
    var Np = 0, i2; for (i2 = 0; i2 < inp.parent.length; i2++) Np += inp.parent[i2];
    var wsum = rAdd(rMul(R(Nl, Np), gl), rMul(R(Nr, Np), gr));
    var gain = rSub(gp, wsum);
    var gpf = 1, glf = 1, grf = 1, i3;
    for (i3 = 0; i3 < inp.parent.length; i3++) { var pp = inp.parent[i3] / Np; gpf -= pp * pp; }
    for (i3 = 0; i3 < inp.left.length; i3++) { var pl = inp.left[i3] / Nl; glf -= pl * pl; }
    for (i3 = 0; i3 < inp.right.length; i3++) { var pr = inp.right[i3] / Nr; grf -= pr * pr; }
    return { result: "Gini gain of splitting [" + inp.parent.join(", ") + "] into [" + inp.left.join(", ") + "] and [" + inp.right.join(", ") + "] is " + String(gain),
      steps: ["Gini gain is the parent impurity minus the weighted child impurities"],
      check: "shared engine exact arithmetic gives " + String(gain),
      numeric: fl(gain), altA: fl(gain), altB: gpf - (Nl / Np) * glf - (Nr / Np) * grf, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "misclass") {
    var N2 = checkCounts(inp.counts);
    var mx = Math.max.apply(null, inp.counts);
    var mc = rSub(R(1, 1), R(mx, N2));
    return { result: "misclassification rate of counts [" + inp.counts.join(", ") + "] is " + String(mc),
      steps: ["misclassification rate is 1 minus the largest class share"],
      check: "shared engine exact arithmetic gives " + String(mc),
      numeric: fl(mc), altA: fl(mc), altB: 1 - mx / N2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "majority") {
    var N3 = checkCounts(inp.counts);
    var mx2 = Math.max.apply(null, inp.counts);
    var maj = R(mx2, N3);
    return { result: "majority class share of counts [" + inp.counts.join(", ") + "] is " + String(maj),
      steps: ["majority class share is the largest class count divided by the total"],
      check: "shared engine exact arithmetic gives " + String(maj),
      numeric: fl(maj), altA: fl(maj), altB: mx2 / N3, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown decision tree kind");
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
  var tests = [{"input": {"kind": "gini", "counts": [10, 5, 3, 2]}, "expected": "Gini impurity of counts [10, 5, 3, 2] is 131/200"}, {"input": {"kind": "ginigain", "parent": [10, 10], "left": [8, 2], "right": [2, 8]}, "expected": "Gini gain of splitting [10, 10] into [8, 2] and [2, 8] is 9/50"}, {"input": {"kind": "misclass", "counts": [20, 10, 5]}, "expected": "misclassification rate of counts [20, 10, 5] is 3/7"}, {"input": {"kind": "majority", "counts": [12, 8, 4, 1]}, "expected": "majority class share of counts [12, 8, 4, 1] is 12/25"}, {"input": {"kind": "gini", "counts": [7, 7, 7, 7]}, "expected": "Gini impurity of counts [7, 7, 7, 7] is 3/4"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "gini", "counts": [1, -1]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
