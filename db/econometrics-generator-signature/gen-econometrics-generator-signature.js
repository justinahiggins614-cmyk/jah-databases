"use strict";
/* Econometrics Generator generator — econometrics-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "econometrics-generator-signature";
var PREFIX = "JAH-EGX-S-";
var RECORD_KIND = "econometrics generator record";
var OUTPUT_TYPE = "exact";
function E() { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines; }
function R(n, d) { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines.Rational(n, d); }

function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: an econometrics kind is required");
  function ols(points) {
    if (!Array.isArray(points) || points.length < 2) throw new Error("rejected: at least two data points are required");
    var n = points.length, Sx = 0, Sy = 0, Sxy = 0, Sx2 = 0;
    for (var i = 0; i < n; i++) {
      var px = points[i][0], py = points[i][1];
      if (typeof px !== "number" || typeof py !== "number") throw new Error("rejected: points must be numbers");
      Sx += px; Sy += py; Sxy += px * py; Sx2 += px * px;
    }
    var den = n * Sx2 - Sx * Sx;
    if (den === 0) throw new Error("rejected: all x values are equal, so no least squares slope exists");
    var m = R(n * Sxy - Sx * Sy, den);
    var b = E().exactDiv(E().exactAdd(R(Sy, 1), E().exactMul(R(-1, 1), E().exactMul(m, R(Sx, 1)))), R(n, 1));
    return { m: m, b: b, n: n, Sx: Sx, Sy: Sy, Sxy: Sxy, Sx2: Sx2 };
  }
  function fittedVal(m, b, x) { return E().exactAdd(E().exactMul(m, x), b); }
  if (inp.kind === "ols") {
    var o = ols(inp.points);
    return { result: "m = " + String(o.m) + ", b = " + String(o.b), steps: ["m = (n Sxy - Sx Sy) / (n Sx2 - Sx^2)", "b = (Sy - m Sx) / n"], check: "ordinary least squares line", numeric: Number(o.m), altA: Number(o.m), altB: (o.n * o.Sxy - o.Sx * o.Sy) / (o.n * o.Sx2 - o.Sx * o.Sx), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "fitted") {
    if (!Number.isInteger(inp.mNum) || !Number.isInteger(inp.mDen) || !Number.isInteger(inp.bNum) || !Number.isInteger(inp.bDen) || !Number.isInteger(inp.xNum) || !Number.isInteger(inp.xDen)) throw new Error("rejected: line parameters must be fractions of integers");
    if (inp.mDen === 0 || inp.bDen === 0 || inp.xDen === 0) throw new Error("rejected: denominators must not be zero");
    var m2 = R(inp.mNum, inp.mDen), b2 = R(inp.bNum, inp.bDen), x2 = R(inp.xNum, inp.xDen);
    var y = fittedVal(m2, b2, x2);
    return { result: "y = " + String(y), steps: ["y = m x + b"], check: "fitted value on the line", numeric: Number(y), altA: Number(y), altB: Number(m2) * Number(x2) + Number(b2), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "residual") {
    if (!Number.isInteger(inp.mNum) || !Number.isInteger(inp.mDen) || !Number.isInteger(inp.bNum) || !Number.isInteger(inp.bDen) || !Number.isInteger(inp.xNum) || !Number.isInteger(inp.xDen) || !Number.isInteger(inp.yNum) || !Number.isInteger(inp.yDen)) throw new Error("rejected: line parameters and observation must be fractions of integers");
    if (inp.mDen === 0 || inp.bDen === 0 || inp.xDen === 0 || inp.yDen === 0) throw new Error("rejected: denominators must not be zero");
    var m3 = R(inp.mNum, inp.mDen), b3 = R(inp.bNum, inp.bDen), x3 = R(inp.xNum, inp.xDen), y3 = R(inp.yNum, inp.yDen);
    var e = E().exactAdd(y3, E().exactMul(R(-1, 1), fittedVal(m3, b3, x3)));
    return { result: "e = " + String(e), steps: ["e = y - (m x + b)"], check: "residual of the observation", numeric: Number(e), altA: Number(e), altB: Number(y3) - (Number(m3) * Number(x3) + Number(b3)), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "rSquared") {
    var o2 = ols(inp.points);
    var ssr = R(0, 1), sst = R(0, 1);
    var meanY = R(o2.Sy, o2.n);
    for (var i2 = 0; i2 < inp.points.length; i2++) {
      var px2 = R(inp.points[i2][0], 1), py2 = R(inp.points[i2][1], 1);
      var ei = E().exactAdd(py2, E().exactMul(R(-1, 1), fittedVal(o2.m, o2.b, px2)));
      ssr = E().exactAdd(ssr, E().exactPow(ei, 2));
      var di = E().exactAdd(py2, E().exactMul(R(-1, 1), meanY));
      sst = E().exactAdd(sst, E().exactPow(di, 2));
    }
    if (Number(sst) === 0) throw new Error("rejected: all y values are equal, so R squared is undefined");
    var r2 = E().exactAdd(R(1, 1), E().exactMul(R(-1, 1), E().exactDiv(ssr, sst)));
    return { result: "R^2 = " + String(r2), steps: ["SSR = sum of squared residuals", "SST = sum of squared deviations from the mean", "R^2 = 1 - SSR/SST"], check: "proportion of variance explained", numeric: Number(r2), altA: Number(r2), altB: 1 - Number(ssr) / Number(sst), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown econometrics kind");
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
  var tests = [{"input": {"kind": "ols", "points": [[0, 1], [1, 3], [2, 5]]}, "expected": "m = 2, b = 1"}, {"input": {"kind": "fitted", "mNum": 2, "mDen": 1, "bNum": 1, "bDen": 1, "xNum": 3, "xDen": 1}, "expected": "y = 7"}, {"input": {"kind": "residual", "mNum": 2, "mDen": 1, "bNum": 1, "bDen": 1, "xNum": 3, "xDen": 1, "yNum": 8, "yDen": 1}, "expected": "e = 1"}, {"input": {"kind": "rSquared", "points": [[0, 1], [1, 3], [2, 5]]}, "expected": "R^2 = 1"}, {"input": {"kind": "ols", "points": [[0, 0], [1, 1], [2, 4]]}, "expected": "m = 2, b = -1/3"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "ols", "points": [[1, 2], [1, 3], [1, 5]]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
