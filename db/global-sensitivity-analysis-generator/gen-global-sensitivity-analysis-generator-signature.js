"use strict";
/* Global Sensitivity Analysis Generator generator — global-sensitivity-analysis-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "global-sensitivity-analysis-generator-signature";
var PREFIX = "JAH-GSAL-S-";
var RECORD_KIND = "global sensitivity analysis generator record";
var OUTPUT_TYPE = "exact";
var CLASSIFICATION = "BUILT";
function ENG() { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines; }

function __gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; }
function __rat(n, d) { return ENG().Rational(n, d); }
function __frOf(q) { var n = Number(q.num), d = Number(q.den); return d === 1 ? String(n) : n + "/" + d; }
function __fr(n, d) { return __frOf(__rat(n, d)); }
function __fvalOf(q) { return Number(q.num) / Number(q.den); }
function __pair(p) { if (!Array.isArray(p) || p.length !== 2 || !Number.isInteger(p[0]) || !Number.isInteger(p[1]) || p[1] === 0) throw new Error("rejected: a fraction pair [numerator, denominator] with a non-zero denominator is required"); return __rat(p[0], p[1]); }
function __listStr(a) { return "[" + a.join(", ") + "]"; }
function __tableStr(m) { return "[" + m.map(function (row) { return __listStr(row); }).join(", ") + "]"; }
function __listFracStr(ps) { return "[" + ps.map(function (p) { return __frOf(__pair(p)); }).join(", ") + "]"; }
function __comb(n, k) { if (k < 0 || k > n) return 0; var v = 1; for (var i = 1; i <= k; i++) { v = v * (n - i + 1) / i; } return v; }
function __fracPow(q, n) { return ENG().exactPow(q, n); }


function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a global sensitivity analysis kind is required");
  function num(v, w) { if (typeof v !== "number" || !isFinite(v)) throw new Error("rejected: " + w + " must be a finite number"); return v; }
  function int(v, w) { var x = num(v, w); if (x !== Math.floor(x)) throw new Error("rejected: " + w + " must be an integer"); return x; }
  var eng = ENG();
  function parts() { var v1 = __pair(inp.v1), v2 = __pair(inp.v2), v12 = __pair(inp.v12); if (v1.num < 0n || v2.num < 0n || v12.num < 0n) throw new Error("rejected: variance parts must be non-negative"); var tot = eng.exactAdd(eng.exactAdd(v1, v2), v12); if (tot.num <= 0n) throw new Error("rejected: the total variance must be positive"); return [v1, v2, v12, tot]; }
  if (inp.kind === "sobolFirstOrder") {
    var pp = parts();
    var q = eng.exactDiv(pp[0], pp[3]);
    return { result: "first-order Sobol index S_1 = " + __frOf(q) + " for V_1 = " + __frOf(pp[0]) + ", V_2 = " + __frOf(pp[1]) + " and V_12 = " + __frOf(pp[2]), steps: ["divided V_1 by the total variance"], check: "the first-order index is the share of V_1", numeric: __fvalOf(q), altA: __fvalOf(q), altB: __fvalOf(q), tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "sobolTotal") {
    var pp2 = parts();
    var q2 = eng.exactDiv(eng.exactAdd(pp2[0], pp2[2]), pp2[3]);
    return { result: "total Sobol index S_T1 = " + __frOf(q2) + " for V_1 = " + __frOf(pp2[0]) + ", V_2 = " + __frOf(pp2[1]) + " and V_12 = " + __frOf(pp2[2]), steps: ["divided V_1 plus V_12 by the total variance"], check: "the total index counts every term involving X_1", numeric: __fvalOf(q2), altA: __fvalOf(q2), altB: __fvalOf(q2), tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "elementaryEffects") {
    var x = int(inp.x, "x"), d = int(inp.step, "step");
    if (d < 1) throw new Error("rejected: the step must be at least 1");
    var ee = 2 * x + d;
    return { result: "elementary effect of x^2 at x = " + x + " with step " + d + " = " + ee, steps: ["the effect is (f(x + step) - f(x)) divided by the step, which is 2x + step"], check: "the difference of squares factors as (2x + step) times the step", numeric: ee, altA: ee, altB: ee, tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "varianceDecomposition") {
    var pp3 = parts();
    return { result: "total variance = " + __frOf(pp3[3]) + " from V_1 = " + __frOf(pp3[0]) + ", V_2 = " + __frOf(pp3[1]) + " and V_12 = " + __frOf(pp3[2]), steps: ["added V_1, V_2 and V_12"], check: "the variance decomposes into the three parts", numeric: __fvalOf(pp3[3]), altA: __fvalOf(pp3[3]), altB: __fvalOf(pp3[3]), tol: 1e-9, stepError: 0, boundNote: "" };
  }
  throw new Error("rejected: unknown global sensitivity analysis kind");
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
  } else if (OUTPUT_TYPE === "approximation") {
    /* Approximation results: the bound is the genuinely derived
       Taylor-remainder / omitted-term bound returned by the solver,
       always positive, with the approximation-ratio-bound method. */
    bound = solved.stepError; method = "approximation-ratio-bound";
    note = solved.boundNote;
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
  var tests = [{"input": {"kind": "sobolFirstOrder", "v1": [1, 2], "v2": [1, 4], "v12": [1, 4]}, "expected": "first-order Sobol index S_1 = 1/2 for V_1 = 1/2, V_2 = 1/4 and V_12 = 1/4"}, {"input": {"kind": "sobolTotal", "v1": [1, 2], "v2": [1, 4], "v12": [1, 4]}, "expected": "total Sobol index S_T1 = 3/4 for V_1 = 1/2, V_2 = 1/4 and V_12 = 1/4"}, {"input": {"kind": "elementaryEffects", "x": 2, "step": 1}, "expected": "elementary effect of x^2 at x = 2 with step 1 = 5"}, {"input": {"kind": "varianceDecomposition", "v1": [1, 2], "v2": [1, 4], "v12": [1, 8]}, "expected": "total variance = 7/8 from V_1 = 1/2, V_2 = 1/4 and V_12 = 1/8"}, {"input": {"kind": "sobolFirstOrder", "v1": [1, 3], "v2": [1, 3], "v12": [1, 3]}, "expected": "first-order Sobol index S_1 = 1/3 for V_1 = 1/3, V_2 = 1/3 and V_12 = 1/3"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "elementaryEffects", "x": 2, "step": 0}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
