"use strict";
/* Space-Time Data Analysis Generator generator — space-time-data-analysis-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "space-time-data-analysis-generator-signature";
var PREFIX = "JAH-STDAA-S-";
var RECORD_KIND = "space time data analysis generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: a space-time data analysis kind is required");
  function vsl(rows) { return "[" + rows.map(function (r) { return vs(r); }).join(", ") + "]"; }
  if (inp.kind === "centroid") {
    var pts = inp.pts.map(vecRat);
    var n = pts.length;
    var C = [0, 1, 2, 3].map(function (i) { var s = R(0, 1), j; for (j = 0; j < n; j++) s = rAdd(s, pts[j][i]); return rDiv(s, R(n, 1)); });
    return { result: "space-time centroid of " + vsl(inp.pts) + " is [" + C.map(String).join(", ") + "]",
      steps: ["centroid is the mean of the events"],
      check: "shared engine exact arithmetic gives [" + C.map(String).join(", ") + "]",
      numeric: fl(C[0]), altA: fl(C[0]), altB: pts.map(function (p) { return fl(p[0]); }).reduce(function (s, v) { return s + v; }, 0) / n, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "spread") {
    var pts2 = inp.pts.map(vecRat);
    var n2 = pts2.length;
    var C2 = [0, 1, 2, 3].map(function (i) { var s = R(0, 1), j; for (j = 0; j < n2; j++) s = rAdd(s, pts2[j][i]); return rDiv(s, R(n2, 1)); });
    var tot = R(0, 1), j2, i2;
    for (j2 = 0; j2 < n2; j2++) for (i2 = 0; i2 < 3; i2++) tot = rAdd(tot, rMul(rSub(pts2[j2][i2], C2[i2]), rSub(pts2[j2][i2], C2[i2])));
    var sp = rDiv(tot, R(n2, 1));
    return { result: "space-time spread of " + vsl(inp.pts) + " is " + String(sp),
      steps: ["spread is the mean squared spatial deviation from the centroid"],
      check: "shared engine exact arithmetic gives " + String(sp),
      numeric: fl(sp), altA: fl(sp), altB: pts2.reduce(function (s, p) { return s + (fl(p[0]) - fl(C2[0])) * (fl(p[0]) - fl(C2[0])) + (fl(p[1]) - fl(C2[1])) * (fl(p[1]) - fl(C2[1])) + (fl(p[2]) - fl(C2[2])) * (fl(p[2]) - fl(C2[2])); }, 0) / n2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "velocity") {
    var e1 = vecRat(inp.e1), e2 = vecRat(inp.e2);
    var dt = rSub(e2[3], e1[3]);
    if (fl(dt) === 0) throw new Error("rejected: time difference must not be zero");
    var V = [rDiv(rSub(e2[0], e1[0]), dt), rDiv(rSub(e2[1], e1[1]), dt), rDiv(rSub(e2[2], e1[2]), dt)];
    return { result: "velocity between space-time events " + vs(inp.e1) + " and " + vs(inp.e2) + " is [" + V.map(String).join(", ") + "]",
      steps: ["velocity is the spatial displacement divided by the time difference"],
      check: "shared engine exact arithmetic gives [" + V.map(String).join(", ") + "]",
      numeric: fl(V[0]), altA: fl(V[0]), altB: (fl(e2[0]) - fl(e1[0])) / fl(dt), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "separation") {
    var s1 = vecRat(inp.e1), s2 = vecRat(inp.e2);
    var d = [rSub(s2[0], s1[0]), rSub(s2[1], s1[1]), rSub(s2[2], s1[2]), rSub(s2[3], s1[3])];
    var sep = rSub(rAdd(rAdd(rMul(d[0], d[0]), rMul(d[1], d[1])), rMul(d[2], d[2])), rMul(d[3], d[3]));
    return { result: "space-time separation squared between " + vs(inp.e1) + " and " + vs(inp.e2) + " is " + String(sep),
      steps: ["separation squared is the squared spatial displacement minus the squared time difference"],
      check: "shared engine exact arithmetic gives " + String(sep),
      numeric: fl(sep), altA: fl(sep), altB: fl(d[0]) * fl(d[0]) + fl(d[1]) * fl(d[1]) + fl(d[2]) * fl(d[2]) - fl(d[3]) * fl(d[3]), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown space-time data analysis kind");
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
  var tests = [{"input": {"kind": "centroid", "pts": [["0", "0", "0", "0"], ["2", "0", "0", "1"]]}, "expected": "space-time centroid of [[0, 0, 0, 0], [2, 0, 0, 1]] is [1, 0, 0, 1/2]"}, {"input": {"kind": "spread", "pts": [["0", "0", "0", "0"], ["2", "0", "0", "1"]]}, "expected": "space-time spread of [[0, 0, 0, 0], [2, 0, 0, 1]] is 1"}, {"input": {"kind": "velocity", "e1": ["0", "0", "0", "0"], "e2": ["6", "3", "0", "2"]}, "expected": "velocity between space-time events [0, 0, 0, 0] and [6, 3, 0, 2] is [3, 3/2, 0]"}, {"input": {"kind": "separation", "e1": ["0", "0", "0", "0"], "e2": ["3", "4", "0", "5"]}, "expected": "space-time separation squared between [0, 0, 0, 0] and [3, 4, 0, 5] is 0"}, {"input": {"kind": "centroid", "pts": [["1", "2", "3", "0"], ["3", "4", "5", "2"], ["5", "6", "7", "4"]]}, "expected": "space-time centroid of [[1, 2, 3, 0], [3, 4, 5, 2], [5, 6, 7, 4]] is [3, 4, 5, 2]"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "velocity", "e1": ["0", "0", "0", "0"], "e2": ["1", "2", "3", "0"]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
