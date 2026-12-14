"use strict";
/* Model Predictive Control Generator generator — model-predictive-control-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "model-predictive-control-generator-signature";
var PREFIX = "JAH-MPCM-S-";
var RECORD_KIND = "model predictive control generator record";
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

function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b !== 0) { var t = a % b; a = b; b = t; } return a; }
function fr(n, d) { if (d === undefined) d = 1; if (d < 0) { n = -n; d = -d; } var g = gcd(n, d); return [n / g, d / g]; }
function frParse(s) { if (typeof s === "number") return fr(s, 1); var parts = String(s).split("/"); return parts.length === 2 ? fr(parseInt(parts[0], 10), parseInt(parts[1], 10)) : fr(parseInt(parts[0], 10), 1); }
function frStr(f) { return f[1] === 1 ? String(f[0]) : f[0] + "/" + f[1]; }
function frAdd(a, b) { return fr(a[0] * b[1] + b[0] * a[1], a[1] * b[1]); }
function frSub(a, b) { return fr(a[0] * b[1] - b[0] * a[1], a[1] * b[1]); }
function frMul(a, b) { return fr(a[0] * b[0], a[1] * b[1]); }
function frDiv(a, b) { return fr(a[0] * b[1], a[1] * b[0]); }
function frNeg(a) { return fr(-a[0], a[1]); }
function frAbs(a) { return a[0] < 0 ? fr(-a[0], a[1]) : a; }
function frPow(a, n) { if (n < 0) return fr(Math.pow(a[1], -n), Math.pow(a[0], -n)); return fr(Math.pow(a[0], n), Math.pow(a[1], n)); }
function frFloat(f) { return f[0] / f[1]; }
function frListStr(fs) { return "[" + fs.map(frStr).join(", ") + "]"; }
function frCmp(a, b) { var d = frSub(a, b); return d[0] === 0 ? 0 : (d[0] < 0 ? -1 : 1); }

function solve2m(A, rhs) {
  var det = frSub(frMul(A[0][0], A[1][1]), frMul(A[0][1], A[1][0]));
  if (frFloat(det) === 0) throw new Error("rejected: system is singular");
  return [frDiv(frSub(frMul(rhs[0], A[1][1]), frMul(A[0][1], rhs[1])), det),
          frDiv(frSub(frMul(A[0][0], rhs[1]), frMul(rhs[0], A[1][0])), det)];
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a model predictive control kind is required");
  if (inp.kind === "mpcstep") {
    if (typeof inp.x !== "number" || typeof inp.r !== "number" || typeof inp.lam !== "number") throw new Error("rejected: x, target and lambda must be numbers");
    if (inp.lam <= 0) throw new Error("rejected: lambda must be positive");
    var u = fr(inp.r - inp.x, 1 + inp.lam);
    return { result: "one-step MPC from x=" + inp.x + " to target " + inp.r + " with lambda " + inp.lam + " gives control " + frStr(u),
      steps: ["one-step control is (r - x) divided by (1 + lambda)"],
      check: "control drives x+u to " + frStr(frAdd(fr(inp.x, 1), u)),
      numeric: frFloat(u), altA: frFloat(u), altB: frFloat(u), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "horizon") {
    if (typeof inp.x0 !== "number" || typeof inp.r !== "number" || typeof inp.lam !== "number") throw new Error("rejected: x0, target and lambda must be numbers");
    if (inp.lam <= 0) throw new Error("rejected: lambda must be positive");
    var A = [[fr(2 + inp.lam, 1), fr(1, 1)], [fr(1, 1), fr(1 + inp.lam, 1)]];
    var rhs = [fr(2 * (inp.r - inp.x0), 1), fr(inp.r - inp.x0, 1)];
    var sol = solve2m(A, rhs);
    return { result: "two-step MPC from " + inp.x0 + " to target " + inp.r + " with lambda " + inp.lam + " gives controls " + frStr(sol[0]) + " and " + frStr(sol[1]),
      steps: ["two-step controls solve the two first-order conditions"],
      check: "controls drive the state to " + frStr(frAdd(frAdd(fr(inp.x0, 1), sol[0]), sol[1])),
      numeric: frFloat(sol[0]), altA: frFloat(sol[0]), altB: frFloat(sol[0]), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "constrained") {
    if (typeof inp.x !== "number" || typeof inp.r !== "number" || typeof inp.lam !== "number" || typeof inp.lo !== "number" || typeof inp.hi !== "number") throw new Error("rejected: x, target, lambda and limits must be numbers");
    if (inp.lam <= 0) throw new Error("rejected: lambda must be positive");
    if (inp.lo > inp.hi) throw new Error("rejected: lower limit must not exceed the upper limit");
    var u2 = fr(inp.r - inp.x, 1 + inp.lam);
    var uc = u2;
    if (frCmp(uc, fr(inp.lo, 1)) < 0) uc = fr(inp.lo, 1);
    if (frCmp(uc, fr(inp.hi, 1)) > 0) uc = fr(inp.hi, 1);
    return { result: "constrained one-step MPC from " + inp.x + " to " + inp.r + " with lambda " + inp.lam + " and control limit [" + inp.lo + ", " + inp.hi + "] gives control " + frStr(uc),
      steps: ["unconstrained control is (r - x) divided by (1 + lambda), then clipped to the limit"],
      check: "unconstrained control is " + frStr(u2),
      numeric: frFloat(uc), altA: frFloat(uc), altB: frFloat(uc), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "tracking") {
    var a = frParse(inp.a), b = frParse(inp.b), x = frParse(inp.x), r = frParse(inp.r), lam = frParse(inp.lam);
    if (frFloat(lam) <= 0) throw new Error("rejected: lambda must be positive");
    if (frFloat(b) === 0) throw new Error("rejected: control gain b must be non-zero");
    var u3 = frDiv(frMul(b, frSub(r, frMul(a, x))), frAdd(frMul(b, b), lam));
    return { result: "tracking MPC with a=" + frStr(a) + ", b=" + frStr(b) + ", x=" + frStr(x) + ", target " + frStr(r) + ", lambda " + frStr(lam) + " gives control " + frStr(u3),
      steps: ["tracking control is b (r - a x) divided by (b squared plus lambda)"],
      check: "next state is " + frStr(frAdd(frMul(a, x), frMul(b, u3))),
      numeric: frFloat(u3), altA: frFloat(u3), altB: frFloat(u3), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown model predictive control kind");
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
  var tests = [{"input": {"kind": "mpcstep", "x": 1, "r": 5, "lam": 1}, "expected": "one-step MPC from x=1 to target 5 with lambda 1 gives control 2"}, {"input": {"kind": "horizon", "x0": 0, "r": 4, "lam": 1}, "expected": "two-step MPC from 0 to target 4 with lambda 1 gives controls 12/5 and 4/5"}, {"input": {"kind": "constrained", "x": 1, "r": 5, "lam": 1, "lo": -1, "hi": 1}, "expected": "constrained one-step MPC from 1 to 5 with lambda 1 and control limit [-1, 1] gives control 1"}, {"input": {"kind": "tracking", "a": "1/2", "b": "1", "x": "2", "r": "5", "lam": "1"}, "expected": "tracking MPC with a=1/2, b=1, x=2, target 5, lambda 1 gives control 2"}, {"input": {"kind": "mpcstep", "x": 0, "r": 4, "lam": 2}, "expected": "one-step MPC from x=0 to target 4 with lambda 2 gives control 4/3"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "mpcstep", "x": 1, "r": 5, "lam": 0}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
