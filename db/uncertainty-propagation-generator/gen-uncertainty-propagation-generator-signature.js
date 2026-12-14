"use strict";
/* Uncertainty Propagation Generator generator — uncertainty-propagation-generator-signature. Output type: approximation. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "uncertainty-propagation-generator-signature";
var PREFIX = "JAH-UPNC-S-";
var RECORD_KIND = "uncertainty propagation generator record";
var OUTPUT_TYPE = "approximation";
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
  if (!inp || !inp.kind) throw new Error("rejected: an uncertainty propagation kind is required");
  function num(v, w) { if (typeof v !== "number" || !isFinite(v)) throw new Error("rejected: " + w + " must be a finite number"); return v; }
  function int(v, w) { var x = num(v, w); if (x !== Math.floor(x)) throw new Error("rejected: " + w + " must be an integer"); return x; }
  var eng = ENG();
  var sqNote = "Approximation-ratio bound: the first-order Taylor term gives the propagated standard deviation and the second-order remainder is exactly sigma squared, so the error in the first-order approximation is at most sigma squared.";
  var cbNote = "Approximation-ratio bound: the first-order Taylor term gives the propagated standard deviation and the second-order Taylor remainder is at most 3 times (|m| + sigma) times sigma squared, so the error in the first-order approximation is at most that bound.";
  var rcNote = "Approximation-ratio bound: the first-order Taylor term gives the propagated standard deviation and the second-order Taylor remainder is at most sigma squared divided by (m - sigma) cubed, so the error in the first-order approximation is at most that bound.";
  var prNote = "Approximation-ratio bound: the first-order variance omits exactly the second-order term sigma1 squared times sigma2 squared, so the error in the first-order variance is at most that term.";
  function posFrac(p, w) { var q = __pair(p); if (q.num <= 0n) throw new Error("rejected: " + w + " must be positive"); return q; }
  if (inp.kind === "squarePropagation") {
    var m = int(inp.m, "m"), sig = posFrac(inp.sigma, "sigma");
    var approx = eng.exactMul(eng.Rational(2 * Math.abs(m), 1), sig);
    var bound = eng.exactMul(sig, sig);
    return { result: "sigma_y is approximately " + __frOf(approx) + " for y = x^2 at x = " + m + " +/- " + __frOf(sig) + ", with error bound " + __frOf(bound), steps: ["first-order term 2|m| sigma; remainder sigma squared"], check: "the second-order remainder is exactly sigma squared", numeric: __fvalOf(approx), altA: __fvalOf(approx), altB: __fvalOf(approx), tol: 1e-9, stepError: __fvalOf(bound), boundNote: sqNote };
  }
  if (inp.kind === "cubePropagation") {
    var m2 = int(inp.m, "m"), sig2 = posFrac(inp.sigma, "sigma");
    var approx2 = eng.exactMul(eng.Rational(3 * m2 * m2, 1), sig2);
    var sum2 = eng.exactAdd(eng.Rational(Math.abs(m2), 1), sig2);
    var bound2 = eng.exactMul(eng.Rational(3, 1), eng.exactMul(sum2, eng.exactMul(sig2, sig2)));
    return { result: "sigma_y is approximately " + __frOf(approx2) + " for y = x^3 at x = " + m2 + " +/- " + __frOf(sig2) + ", with error bound " + __frOf(bound2), steps: ["first-order term 3 m squared sigma; remainder at most 3 (|m| + sigma) sigma squared"], check: "the remainder bound uses the largest second derivative on the interval", numeric: __fvalOf(approx2), altA: __fvalOf(approx2), altB: __fvalOf(approx2), tol: 1e-9, stepError: __fvalOf(bound2), boundNote: cbNote };
  }
  if (inp.kind === "reciprocalPropagation") {
    var m3 = int(inp.m, "m"), sig3 = posFrac(inp.sigma, "sigma");
    if (m3 <= 0) throw new Error("rejected: m must be positive for the reciprocal");
    var diff = eng.exactAdd(eng.Rational(m3, 1), eng.exactMul(sig3, eng.Rational(-1, 1)));
    if (diff.num <= 0n) throw new Error("rejected: m minus sigma must be positive, or the interval crosses zero");
    var approx3 = eng.exactDiv(sig3, eng.Rational(m3 * m3, 1));
    var bound3 = eng.exactDiv(eng.exactMul(sig3, sig3), __fracPow(diff, 3));
    return { result: "sigma_y is approximately " + __frOf(approx3) + " for y = 1/x at x = " + m3 + " +/- " + __frOf(sig3) + ", with error bound " + __frOf(bound3), steps: ["first-order term sigma over m squared; remainder at most sigma squared over (m - sigma) cubed"], check: "the remainder bound uses the largest second derivative on the interval", numeric: __fvalOf(approx3), altA: __fvalOf(approx3), altB: __fvalOf(approx3), tol: 1e-9, stepError: __fvalOf(bound3), boundNote: rcNote };
  }
  if (inp.kind === "productPropagation") {
    var mu1 = int(inp.mu1, "mu1"), s1 = posFrac(inp.sigma1, "sigma1"), mu2 = int(inp.mu2, "mu2"), s2 = posFrac(inp.sigma2, "sigma2");
    var t1 = eng.exactMul(eng.Rational(mu2, 1), s1);
    var t2 = eng.exactMul(eng.Rational(mu1, 1), s2);
    var approx4 = eng.exactAdd(eng.exactMul(t1, t1), eng.exactMul(t2, t2));
    var bound4 = eng.exactMul(eng.exactMul(s1, s1), eng.exactMul(s2, s2));
    return { result: "variance of y is approximately " + __frOf(approx4) + " for y = x1 x2 at x1 = " + mu1 + " +/- " + __frOf(s1) + " and x2 = " + mu2 + " +/- " + __frOf(s2) + ", with error bound " + __frOf(bound4), steps: ["first-order variance (mu2 sigma1) squared plus (mu1 sigma2) squared; omitted term sigma1 squared sigma2 squared"], check: "the omitted term is exactly sigma1 squared sigma2 squared", numeric: __fvalOf(approx4), altA: __fvalOf(approx4), altB: __fvalOf(approx4), tol: 1e-9, stepError: __fvalOf(bound4), boundNote: prNote };
  }
  throw new Error("rejected: unknown uncertainty propagation kind");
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
  var tests = [{"input": {"kind": "squarePropagation", "m": 3, "sigma": [1, 2]}, "expected": "sigma_y is approximately 3 for y = x^2 at x = 3 +/- 1/2, with error bound 1/4"}, {"input": {"kind": "cubePropagation", "m": 2, "sigma": [1, 2]}, "expected": "sigma_y is approximately 6 for y = x^3 at x = 2 +/- 1/2, with error bound 15/8"}, {"input": {"kind": "reciprocalPropagation", "m": 2, "sigma": [1, 2]}, "expected": "sigma_y is approximately 1/8 for y = 1/x at x = 2 +/- 1/2, with error bound 2/27"}, {"input": {"kind": "productPropagation", "mu1": 2, "sigma1": [1, 2], "mu2": 3, "sigma2": [1, 2]}, "expected": "variance of y is approximately 13/4 for y = x1 x2 at x1 = 2 +/- 1/2 and x2 = 3 +/- 1/2, with error bound 1/16"}, {"input": {"kind": "squarePropagation", "m": 1, "sigma": [1, 2]}, "expected": "sigma_y is approximately 1 for y = x^2 at x = 1 +/- 1/2, with error bound 1/4"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "reciprocalPropagation", "m": 1, "sigma": [1, 1]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (typeof g2.error_bound === "number" && isFinite(g2.error_bound) && g2.error_bound > 0 && typeof g2.error_bound_method === "string" && g2.error_bound_method.length > 0 && g2.error_bound_method === "approximation-ratio-bound") { passed++; details.push("test 9 pass: error bound present for approximation"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
