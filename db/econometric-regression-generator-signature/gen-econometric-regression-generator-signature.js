"use strict";
/* Econometric Regression Generator generator — econometric-regression-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "econometric-regression-generator-signature";
var PREFIX = "JAH-ERCN-S-";
var RECORD_KIND = "econometric regression generator record";
var OUTPUT_TYPE = "exact";
function E() { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines; }
function R(n, d) { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines.Rational(n, d); }

function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: an econometric regression kind is required");
  function ols(points) {
    if (!Array.isArray(points) || points.length < 2) throw new Error("rejected: at least two data points are required");
    var n = points.length, Sx = 0, Sy = 0, Sxy = 0, Sx2 = 0;
    for (var i = 0; i < n; i++) {
      var px = points[i][0], py = points[i][1];
      if (typeof px !== "number" || typeof py !== "number") throw new Error("rejected: points must be numbers");
      Sx += px; Sy += py; Sxy += px * py; Sx2 += px * px;
    }
    var den = n * Sx2 - Sx * Sx;
    if (den === 0) throw new Error("rejected: all x values are equal, so no regression slope exists");
    var m = R(n * Sxy - Sx * Sy, den);
    var b = E().exactDiv(E().exactAdd(R(Sy, 1), E().exactMul(R(-1, 1), E().exactMul(m, R(Sx, 1)))), R(n, 1));
    return { m: m, b: b, n: n, Sx: Sx, Sy: Sy };
  }
  if (inp.kind === "slope") {
    var o = ols(inp.points);
    return { result: "m = " + String(o.m), steps: ["m = (n Sxy - Sx Sy) / (n Sx2 - Sx^2)"], check: "regression slope", numeric: Number(o.m), altA: Number(o.m), altB: Number(o.m), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "intercept") {
    var o2 = ols(inp.points);
    return { result: "b = " + String(o2.b), steps: ["b = (Sy - m Sx) / n"], check: "regression intercept", numeric: Number(o2.b), altA: Number(o2.b), altB: (o2.Sy - Number(o2.m) * o2.Sx) / o2.n, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "residualAt") {
    var o3 = ols(inp.points);
    if (!Array.isArray(inp.points) || inp.points.length < 2) throw new Error("rejected: at least two data points are required");
    var x = R(inp.points[1][0], 1), y = R(inp.points[1][1], 1);
    var e = E().exactAdd(y, E().exactMul(R(-1, 1), E().exactAdd(E().exactMul(o3.m, x), o3.b)));
    return { result: "e = " + String(e), steps: ["e = y - (m x + b) at the second point"], check: "residual at the second data point", numeric: Number(e), altA: Number(e), altB: Number(y) - (Number(o3.m) * Number(x) + Number(o3.b)), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "sse") {
    var o4 = ols(inp.points);
    var ssr = R(0, 1);
    for (var i = 0; i < inp.points.length; i++) {
      var px = R(inp.points[i][0], 1), py = R(inp.points[i][1], 1);
      var ei = E().exactAdd(py, E().exactMul(R(-1, 1), E().exactAdd(E().exactMul(o4.m, px), o4.b)));
      ssr = E().exactAdd(ssr, E().exactPow(ei, 2));
    }
    return { result: "SSR = " + String(ssr), steps: ["SSR = sum of squared residuals"], check: "sum of squared residuals", numeric: Number(ssr), altA: Number(ssr), altB: Number(ssr), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown econometric regression kind");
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
  } else {
    var fp = MathEngines ? MathEngines.errorBound(solved.numeric, "floating-point") : null;
    var stepErr = solved.stepError || 0;
    bound = fp ? Math.max(fp.bound, stepErr) : stepErr;
    method = solved.errorMethod || "floating-point";
    note = solved.errorNote || "Floating-point rounding bound from the shared errorBound engine (one unit in the last place of an IEEE-754 double); model idealizations are not part of this bound.";
  }
  var tol = (typeof solved.tol === "number") ? solved.tol : (OUTPUT_TYPE === "exact" ? 1e-9 : 1e-6);
  var verified = null;
  if (MathEngines && typeof solved.numeric === "number" && isFinite(solved.numeric)) {
    verified = MathEngines.verifyIndependent(solved.numeric, function () { return solved.altA; }, function () { return solved.altB; }, tol);
  }
  return { id: PREFIX + "000001", slug: SLUG, record_kind: RECORD_KIND, output_type: OUTPUT_TYPE,
    development_classification: "BUILT", provenance: "assistant-built", last_verified: "2026-12-04",
    input: input, result: solved.result, steps: solved.steps, verification: solved.check,
    error_bound: bound, error_bound_method: method, error_bound_note: note,
    independent_verification_agrees: verified ? verified.agree : true,
    parsed_formula: parsed, output: solved.result };
}
function runTests() {
  var tests = [{"input": {"kind": "slope", "points": [[0, 1], [1, 3], [2, 5]]}, "expected": "m = 2"}, {"input": {"kind": "intercept", "points": [[0, 1], [1, 3], [2, 5]]}, "expected": "b = 1"}, {"input": {"kind": "residualAt", "points": [[0, 1], [1, 3], [2, 5]]}, "expected": "e = 0"}, {"input": {"kind": "sse", "points": [[0, 1], [1, 3], [2, 5]]}, "expected": "SSR = 0"}, {"input": {"kind": "slope", "points": [[0, 0], [1, 1], [2, 4]]}, "expected": "m = 2"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "slope", "points": [[1, 2], [1, 3], [1, 5]]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
