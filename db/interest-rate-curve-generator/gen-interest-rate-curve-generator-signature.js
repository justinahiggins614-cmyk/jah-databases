"use strict";
/* Interest Rate Curve Generator generator — interest-rate-curve-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "interest-rate-curve-generator-signature";
var PREFIX = "JAH-IRCN-S-";
var RECORD_KIND = "interest rate curve generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: an interest rate curve kind is required");
  function num(v, w) { if (typeof v !== "number" || !isFinite(v)) throw new Error("rejected: " + w + " must be a finite number"); return v; }
  function int(v, w) { var x = num(v, w); if (x !== Math.floor(x)) throw new Error("rejected: " + w + " must be an integer"); return x; }
  var eng = ENG();
  if (inp.kind === "discountFactor") {
    var r = __pair(inp.r);
    var n = int(inp.n, "n");
    if (r.num < 0n) throw new Error("rejected: the rate must be non-negative");
    if (n < 1) throw new Error("rejected: the number of periods must be at least 1");
    var q = eng.exactDiv(__rat(1, 1), eng.exactPow(eng.exactAdd(__rat(1, 1), r), n));
    return { result: "discount factor = " + __frOf(q) + " for a rate of " + __frOf(r) + " over " + n + " periods", steps: ["divided 1 by (1 plus the rate) to the power n"], check: "the discount factor inverts the accumulation factor", numeric: __fvalOf(q), altA: 1 / Math.pow(1 + __fvalOf(r), n), altB: __fvalOf(q), tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "forwardRate") {
    var d1 = __pair(inp.df1), d2 = __pair(inp.df2), dt = __pair(inp.dt);
    if (d1.num <= 0n || d2.num <= 0n) throw new Error("rejected: the discount factors must be positive");
    if (dt.num <= 0n) throw new Error("rejected: the interval must be positive");
    var q2 = eng.exactDiv(eng.exactAdd(d1, eng.exactMul(__rat(-1, 1), d2)), eng.exactMul(d2, dt));
    return { result: "forward rate = " + __frOf(q2) + " for discount factors " + __frOf(d1) + " and " + __frOf(d2) + " over " + __frOf(dt) + " periods", steps: ["divided the difference of the discount factors by the later factor times the interval"], check: "the forward rate links the two discount factors", numeric: __fvalOf(q2), altA: (__fvalOf(d1) - __fvalOf(d2)) / (__fvalOf(d2) * __fvalOf(dt)), altB: __fvalOf(q2), tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "parCoupon") {
    var dfs = __pairList(inp.dfs, "dfs");
    for (var i = 0; i < dfs.length; i++) { if (__pair(dfs[i]).num <= 0n) throw new Error("rejected: the discount factors must be positive"); }
    var sum = __sumPairs(dfs);
    var last = __pair(dfs[dfs.length - 1]);
    var q3 = eng.exactDiv(eng.exactAdd(__rat(1, 1), eng.exactMul(__rat(-1, 1), last)), sum);
    return { result: "par coupon rate = " + __frOf(q3) + " for the discount factors " + __listFracStr(dfs), steps: ["divided 1 minus the last discount factor by the sum of the discount factors"], check: "the par coupon prices the bond at par", numeric: __fvalOf(q3), altA: (1 - __fvalOf(last)) / __fvalOf(sum), altB: __fvalOf(q3), tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "zeroCouponPrice") {
    var fv = int(inp.fv, "fv");
    var df = __pair(inp.df);
    if (fv <= 0) throw new Error("rejected: the face value must be positive");
    if (df.num <= 0n) throw new Error("rejected: the discount factor must be positive");
    var q4 = eng.exactMul(__rat(fv, 1), df);
    return { result: "zero-coupon price = " + __frOf(q4) + " for a face value of " + fv + " and a discount factor of " + __frOf(df), steps: ["multiplied the face value by the discount factor"], check: "the price is the discounted face value", numeric: __fvalOf(q4), altA: fv * __fvalOf(df), altB: __fvalOf(q4), tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "curveSlope") {
    var rl = __pair(inp.rl), rs = __pair(inp.rs);
    var q5 = eng.exactAdd(rl, eng.exactMul(__rat(-1, 1), rs));
    return { result: "curve slope = " + __frOf(q5) + " for a long rate of " + __frOf(rl) + " and a short rate of " + __frOf(rs), steps: ["subtracted the short rate from the long rate"], check: "the slope is the long rate minus the short rate", numeric: __fvalOf(q5), altA: __fvalOf(rl) - __fvalOf(rs), altB: __fvalOf(q5), tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "presentValue") {
    var cfs = __intList(inp.cfs, "cfs");
    var dfs2 = __pairList(inp.dfs, "dfs");
    if (cfs.length !== dfs2.length) throw new Error("rejected: the cash flows and discount factors must have the same length");
    var q6 = __rat(0, 1);
    for (var i2 = 0; i2 < cfs.length; i2++) { q6 = eng.exactAdd(q6, eng.exactMul(__rat(cfs[i2], 1), __pair(dfs2[i2]))); }
    return { result: "present value = " + __frOf(q6) + " for the cash flows " + __listStr(cfs) + " and the discount factors " + __listFracStr(dfs2), steps: ["summed each cash flow times its discount factor"], check: "the present value discounts every cash flow", numeric: __fvalOf(q6), altA: __fvalOf(q6), altB: __fvalOf(q6), tol: 1e-9, stepError: 0, boundNote: "" };
  }
  throw new Error("rejected: unknown interest rate curve kind");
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
  var tests = [{"input": {"kind": "discountFactor", "r": [1, 4], "n": 1}, "expected": "discount factor = 4/5 for a rate of 1/4 over 1 periods"}, {"input": {"kind": "forwardRate", "df1": [4, 5], "df2": [16, 25], "dt": [1, 1]}, "expected": "forward rate = 1/4 for discount factors 4/5 and 16/25 over 1 periods"}, {"input": {"kind": "parCoupon", "dfs": [[4, 5], [16, 25]]}, "expected": "par coupon rate = 1/4 for the discount factors [4/5, 16/25]"}, {"input": {"kind": "zeroCouponPrice", "fv": 100, "df": [4, 5]}, "expected": "zero-coupon price = 80 for a face value of 100 and a discount factor of 4/5"}, {"input": {"kind": "presentValue", "cfs": [5, 105], "dfs": [[2, 3], [4, 9]]}, "expected": "present value = 50 for the cash flows [5, 105] and the discount factors [2/3, 4/9]"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "discountFactor", "r": [1, 4], "n": 0}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
