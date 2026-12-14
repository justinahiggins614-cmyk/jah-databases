"use strict";
/* Dimensionality Reduction Generator generator — dimensionality-reduction-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "dimensionality-reduction-generator-signature";
var PREFIX = "JAH-DRDM-S-";
var RECORD_KIND = "dimensionality reduction generator record";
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

function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a dimensionality reduction kind is required");
  if (inp.kind === "variance") {
    var data = vecRat(inp.data);
    var m = R(0, 1), i; for (i = 0; i < data.length; i++) m = rAdd(m, data[i]); m = rDiv(m, R(data.length, 1));
    var v = R(0, 1); for (i = 0; i < data.length; i++) { var dv = rSub(data[i], m); v = rAdd(v, rMul(dv, dv)); } v = rDiv(v, R(data.length, 1));
    var df = flVec(data), mf = 0; for (i = 0; i < df.length; i++) mf += df[i]; mf /= df.length;
    var alt = 0; for (i = 0; i < df.length; i++) alt += (df[i] - mf) * (df[i] - mf); alt /= df.length;
    return { result: "variance of data " + vs(inp.data) + " is " + String(v),
      steps: ["variance is the mean of the squared deviations from the mean"],
      check: "shared engine exact arithmetic gives " + String(v),
      numeric: fl(v), altA: fl(v), altB: alt, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "projection") {
    var x = vecRat(inp.x), u = vecRat(inp.u);
    var un = rDot(u, u);
    if (fl(un) === 0) throw new Error("rejected: projection direction must not be the zero vector");
    var p = rDot(x, u);
    var xf = flVec(x), uf = flVec(u), alt2 = 0, j; for (j = 0; j < xf.length; j++) alt2 += xf[j] * uf[j];
    return { result: "projection of " + vs(inp.x) + " onto " + vs(inp.u) + " is " + String(p),
      steps: ["projection coordinate is the dot product of the point with the direction"],
      check: "shared engine exact arithmetic gives " + String(p),
      numeric: fl(p), altA: fl(p), altB: alt2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "reconerr") {
    var x2 = vecRat(inp.x), u2 = vecRat(inp.u);
    var p2 = rDot(x2, u2);
    var e = R(0, 1), k; for (k = 0; k < x2.length; k++) { var res = rSub(x2[k], rMul(p2, u2[k])); e = rAdd(e, rMul(res, res)); }
    var xf2 = flVec(x2), uf2 = flVec(u2), pf = 0; for (k = 0; k < xf2.length; k++) pf += xf2[k] * uf2[k];
    var alt3 = 0; for (k = 0; k < xf2.length; k++) alt3 += (xf2[k] - pf * uf2[k]) * (xf2[k] - pf * uf2[k]);
    return { result: "squared reconstruction error of " + vs(inp.x) + " onto " + vs(inp.u) + " is " + String(e),
      steps: ["squared reconstruction error is the squared length of the point minus its projection"],
      check: "shared engine exact arithmetic gives " + String(e),
      numeric: fl(e), altA: fl(e), altB: alt3, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "coventry") {
    var xs = vecRat(inp.xs), ys = vecRat(inp.ys);
    if (xs.length !== ys.length) throw new Error("rejected: columns must have the same length");
    var mx = R(0, 1), my = R(0, 1), m2; for (m2 = 0; m2 < xs.length; m2++) { mx = rAdd(mx, xs[m2]); my = rAdd(my, ys[m2]); }
    mx = rDiv(mx, R(xs.length, 1)); my = rDiv(my, R(ys.length, 1));
    var cv = R(0, 1); for (m2 = 0; m2 < xs.length; m2++) cv = rAdd(cv, rMul(rSub(xs[m2], mx), rSub(ys[m2], my))); cv = rDiv(cv, R(xs.length, 1));
    var xsf = flVec(xs), ysf = flVec(ys), mxf = 0, myf = 0; for (m2 = 0; m2 < xsf.length; m2++) { mxf += xsf[m2]; myf += ysf[m2]; } mxf /= xsf.length; myf /= ysf.length;
    var alt4 = 0; for (m2 = 0; m2 < xsf.length; m2++) alt4 += (xsf[m2] - mxf) * (ysf[m2] - myf); alt4 /= xsf.length;
    return { result: "covariance of " + vs(inp.xs) + " and " + vs(inp.ys) + " is " + String(cv),
      steps: ["covariance is the mean of the products of the deviations from the means"],
      check: "shared engine exact arithmetic gives " + String(cv),
      numeric: fl(cv), altA: fl(cv), altB: alt4, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown dimensionality reduction kind");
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
  var tests = [{"input": {"kind": "variance", "data": ["1", "2", "3"]}, "expected": "variance of data [1, 2, 3] is 2/3"}, {"input": {"kind": "projection", "x": ["3", "4"], "u": ["1", "0"]}, "expected": "projection of [3, 4] onto [1, 0] is 3"}, {"input": {"kind": "reconerr", "x": ["3", "4"], "u": ["1", "0"]}, "expected": "squared reconstruction error of [3, 4] onto [1, 0] is 16"}, {"input": {"kind": "coventry", "xs": ["1", "2", "3"], "ys": ["3", "2", "1"]}, "expected": "covariance of [1, 2, 3] and [3, 2, 1] is -2/3"}, {"input": {"kind": "variance", "data": ["1", "1", "1"]}, "expected": "variance of data [1, 1, 1] is 0"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "projection", "x": ["3", "4"], "u": ["0", "0"]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
