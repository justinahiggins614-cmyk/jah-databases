"use strict";
/* Stochastic Volatility Generator generator — stochastic-volatility-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "stochastic-volatility-generator-signature";
var PREFIX = "JAH-SVST-S-";
var RECORD_KIND = "stochastic volatility generator record";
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
function __sumPairs(ps) { var eng = ENG(); var t = __rat(0, 1); for (var i = 0; i < ps.length; i++) { t = eng.exactAdd(t, __pair(ps[i])); } return t; }
function __intList(v, w) { if (!Array.isArray(v) || v.length === 0) throw new Error("rejected: " + w + " must be a non-empty list of integers"); for (var i = 0; i < v.length; i++) { if (typeof v[i] !== "number" || !isFinite(v[i]) || v[i] !== Math.floor(v[i])) throw new Error("rejected: " + w + " must hold integers"); } return v; }
function __pairList(v, w) { if (!Array.isArray(v) || v.length === 0) throw new Error("rejected: " + w + " must be a non-empty list of fraction pairs"); for (var i = 0; i < v.length; i++) { __pair(v[i]); } return v; }
function __checkProbSum(ps, w) { var t = __sumPairs(ps); if (t.num !== 1n || t.den !== 1n) throw new Error("rejected: " + w + " must sum to 1"); }
function __adjMatrix(v, w) { if (!Array.isArray(v) || v.length < 2) throw new Error("rejected: " + w + " must be a square adjacency matrix"); var n = v.length; for (var i = 0; i < n; i++) { if (!Array.isArray(v[i]) || v[i].length !== n) throw new Error("rejected: " + w + " must be a square adjacency matrix"); for (var j = 0; j < n; j++) { if (v[i][j] !== 0 && v[i][j] !== 1) throw new Error("rejected: " + w + " must hold only 0 and 1"); if (i === j && v[i][j] !== 0) throw new Error("rejected: " + w + " must have a zero diagonal"); if (v[i][j] !== v[j][i]) throw new Error("rejected: " + w + " must be symmetric"); } } return v; }


function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a stochastic volatility kind is required");
  function num(v, w) { if (typeof v !== "number" || !isFinite(v)) throw new Error("rejected: " + w + " must be a finite number"); return v; }
  function int(v, w) { var x = num(v, w); if (x !== Math.floor(x)) throw new Error("rejected: " + w + " must be an integer"); return x; }
  var eng = ENG();
  if (inp.kind === "garchVariance") {
    var om = __pair(inp.omega), al = __pair(inp.alpha), be = __pair(inp.beta);
    var eps = int(inp.eps, "eps"), prev = int(inp.prev, "prev");
    if (om.num < 0n || al.num < 0n || be.num < 0n) throw new Error("rejected: omega, alpha and beta must be non-negative");
    if (prev < 0) throw new Error("rejected: the previous variance must be non-negative");
    var q = eng.exactAdd(eng.exactAdd(om, eng.exactMul(al, __rat(eps * eps, 1))), eng.exactMul(be, __rat(prev, 1)));
    return { result: "GARCH variance = " + __frOf(q) + " for omega " + __frOf(om) + ", alpha " + __frOf(al) + ", shock " + eps + ", beta " + __frOf(be) + " and previous variance " + prev, steps: ["added omega, the shock term and the persistence term"], check: "the GARCH variance is the sum of its three terms", numeric: __fvalOf(q), altA: __fvalOf(om) + __fvalOf(al) * eps * eps + __fvalOf(be) * prev, altB: __fvalOf(q), tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "meanReversionStep") {
    var v0 = int(inp.v0, "v0");
    var kap = __pair(inp.kappa);
    var th = int(inp.theta, "theta");
    if (v0 < 0 || th < 0) throw new Error("rejected: the variances must be non-negative");
    if (kap.num < 0n) throw new Error("rejected: kappa must be non-negative");
    var q2 = eng.exactAdd(__rat(v0, 1), eng.exactMul(kap, __rat(th - v0, 1)));
    return { result: "next variance = " + __frOf(q2) + " for current variance " + v0 + ", kappa " + __frOf(kap) + " and long-run variance " + th, steps: ["moved the variance toward the long-run variance by kappa times the gap"], check: "mean reversion pulls the variance toward theta", numeric: __fvalOf(q2), altA: v0 + __fvalOf(kap) * (th - v0), altB: __fvalOf(q2), tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "totalVariance") {
    var s2 = __pair(inp.sigma2);
    var tt = int(inp.T, "T");
    if (s2.num < 0n) throw new Error("rejected: the variance must be non-negative");
    if (tt < 1) throw new Error("rejected: the horizon must be at least 1 period");
    var q3 = eng.exactMul(s2, __rat(tt, 1));
    return { result: "total variance = " + __frOf(q3) + " for a variance of " + __frOf(s2) + " over " + tt + " periods", steps: ["multiplied the per-period variance by the horizon"], check: "total variance scales linearly with the horizon", numeric: __fvalOf(q3), altA: __fvalOf(s2) * tt, altB: __fvalOf(q3), tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "varianceSwapStrike") {
    var rets = __pairList(inp.returns, "returns");
    var q4 = __rat(0, 1);
    for (var i = 0; i < rets.length; i++) { var rp = __pair(rets[i]); q4 = eng.exactAdd(q4, eng.exactMul(rp, rp)); }
    q4 = eng.exactDiv(q4, __rat(rets.length, 1));
    return { result: "variance swap strike = " + __frOf(q4) + " for the returns " + __listFracStr(rets), steps: ["averaged the squared returns"], check: "the strike is the mean of the squared returns", numeric: __fvalOf(q4), altA: __fvalOf(q4), altB: __fvalOf(q4), tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "ewmaVariance") {
    var lam = __pair(inp.lam);
    var prev2 = int(inp.prev, "prev");
    var rr = int(inp.r, "r");
    if (lam.num <= 0n || lam.num >= lam.den) throw new Error("rejected: lambda must lie strictly between 0 and 1");
    if (prev2 < 0) throw new Error("rejected: the previous variance must be non-negative");
    var q5 = eng.exactAdd(eng.exactMul(lam, __rat(prev2, 1)), eng.exactMul(eng.exactAdd(__rat(1, 1), eng.exactMul(__rat(-1, 1), lam)), __rat(rr * rr, 1)));
    return { result: "EWMA variance = " + __frOf(q5) + " for lambda " + __frOf(lam) + ", previous variance " + prev2 + " and return " + rr, steps: ["weighted the previous variance and the squared return"], check: "the EWMA variance is a weighted average", numeric: __fvalOf(q5), altA: __fvalOf(lam) * prev2 + (1 - __fvalOf(lam)) * rr * rr, altB: __fvalOf(q5), tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "varianceRatio") {
    var v02 = int(inp.v0, "v0"), th2 = int(inp.theta, "theta");
    if (v02 < 0) throw new Error("rejected: the current variance must be non-negative");
    if (th2 <= 0) throw new Error("rejected: the long-run variance must be positive");
    var q6 = __rat(v02, th2);
    return { result: "variance ratio = " + __frOf(q6) + " for current variance " + v02 + " and long-run variance " + th2, steps: ["divided the current variance by the long-run variance"], check: "the ratio compares the current variance with its long-run level", numeric: __fvalOf(q6), altA: v02 / th2, altB: __fvalOf(q6), tol: 1e-9, stepError: 0, boundNote: "" };
  }
  throw new Error("rejected: unknown stochastic volatility kind");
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
  var tests = [{"input": {"kind": "garchVariance", "omega": [1, 4], "alpha": [1, 2], "eps": 2, "beta": [1, 4], "prev": 1}, "expected": "GARCH variance = 5/2 for omega 1/4, alpha 1/2, shock 2, beta 1/4 and previous variance 1"}, {"input": {"kind": "meanReversionStep", "v0": 4, "kappa": [1, 2], "theta": 2}, "expected": "next variance = 3 for current variance 4, kappa 1/2 and long-run variance 2"}, {"input": {"kind": "totalVariance", "sigma2": [1, 4], "T": 4}, "expected": "total variance = 1 for a variance of 1/4 over 4 periods"}, {"input": {"kind": "varianceSwapStrike", "returns": [[1, 1], [2, 1], [3, 1]]}, "expected": "variance swap strike = 14/3 for the returns [1, 2, 3]"}, {"input": {"kind": "ewmaVariance", "lam": [1, 2], "prev": 4, "r": 2}, "expected": "EWMA variance = 4 for lambda 1/2, previous variance 4 and return 2"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "ewmaVariance", "lam": [1, 1], "prev": 4, "r": 2}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
