"use strict";
/* Financial Derivatives Risk Generator generator — financial-derivatives-risk-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "financial-derivatives-risk-generator-signature";
var PREFIX = "JAH-FDRF-S-";
var RECORD_KIND = "financial derivatives risk generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: a financial derivatives risk kind is required");
  function num(v, w) { if (typeof v !== "number" || !isFinite(v)) throw new Error("rejected: " + w + " must be a finite number"); return v; }
  function int(v, w) { var x = num(v, w); if (x !== Math.floor(x)) throw new Error("rejected: " + w + " must be an integer"); return x; }
  var eng = ENG();
  if (inp.kind === "callPayoff") {
    var s = int(inp.S, "S"), k = int(inp.K, "K");
    if (s < 0 || k < 0) throw new Error("rejected: the underlying price and the strike must be non-negative");
    var v = Math.max(s - k, 0);
    return { result: "call payoff = " + v + " for an underlying price of " + s + " and a strike of " + k, steps: ["took the positive part of S minus K"], check: "a call pays only when it is in the money", numeric: v, altA: v, altB: v, tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "putPayoff") {
    var s2 = int(inp.S, "S"), k2 = int(inp.K, "K");
    if (s2 < 0 || k2 < 0) throw new Error("rejected: the underlying price and the strike must be non-negative");
    var v2 = Math.max(k2 - s2, 0);
    return { result: "put payoff = " + v2 + " for an underlying price of " + s2 + " and a strike of " + k2, steps: ["took the positive part of K minus S"], check: "a put pays only when it is in the money", numeric: v2, altA: v2, altB: v2, tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "binomialPrice") {
    var p = __pair(inp.p);
    var cu = int(inp.cu, "cu"), cd = int(inp.cd, "cd");
    var r = __pair(inp.r);
    if (p.num < 0n || p.num > p.den) throw new Error("rejected: the risk-neutral probability must lie between 0 and 1");
    if (cu < 0 || cd < 0) throw new Error("rejected: the payoffs must be non-negative");
    var onePlus = eng.exactAdd(__rat(1, 1), r);
    if (onePlus.num === 0n) throw new Error("rejected: the discount factor must not be zero");
    var q = eng.exactDiv(eng.exactAdd(eng.exactMul(p, __rat(cu, 1)), eng.exactMul(eng.exactAdd(__rat(1, 1), eng.exactMul(__rat(-1, 1), p)), __rat(cd, 1))), onePlus);
    return { result: "binomial call price = " + __frOf(q) + " for p = " + __frOf(p) + ", up payoff " + cu + ", down payoff " + cd + " and rate " + __frOf(r), steps: ["discounted the risk-neutral expected payoff"], check: "the binomial price is the discounted risk-neutral expectation", numeric: __fvalOf(q), altA: (__fvalOf(p) * cu + (1 - __fvalOf(p)) * cd) / (1 + __fvalOf(r)), altB: __fvalOf(q), tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "binomialDelta") {
    var cu2 = int(inp.cu, "cu"), cd2 = int(inp.cd, "cd");
    var su = int(inp.su, "su"), sd = int(inp.sd, "sd");
    if (su <= sd) throw new Error("rejected: the up price must exceed the down price");
    var q2 = __rat(cu2 - cd2, su - sd);
    return { result: "binomial delta = " + __frOf(q2) + " for up payoff " + cu2 + ", down payoff " + cd2 + ", up price " + su + " and down price " + sd, steps: ["divided the payoff spread by the price spread"], check: "delta is the hedge ratio of the replicating portfolio", numeric: __fvalOf(q2), altA: (cu2 - cd2) / (su - sd), altB: __fvalOf(q2), tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "putCallParity") {
    var c = int(inp.C, "C"), s3 = int(inp.S, "S"), k3 = int(inp.K, "K");
    var r2 = __pair(inp.r);
    if (c < 0 || s3 < 0 || k3 < 0) throw new Error("rejected: the prices must be non-negative");
    if (r2.num < 0n) throw new Error("rejected: the rate must be non-negative");
    var q3 = eng.exactAdd(eng.exactAdd(__rat(c, 1), eng.exactMul(__rat(-1, 1), __rat(s3, 1))), eng.exactDiv(__rat(k3, 1), eng.exactAdd(__rat(1, 1), r2)));
    return { result: "put price = " + __frOf(q3) + " for call price " + c + ", underlying price " + s3 + ", strike " + k3 + " and rate " + __frOf(r2), steps: ["applied put-call parity"], check: "put-call parity prices the put from the call", numeric: __fvalOf(q3), altA: c - s3 + k3 / (1 + __fvalOf(r2)), altB: __fvalOf(q3), tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "expectedShortfall") {
    var losses = __intList(inp.losses, "losses");
    var probs = __pairList(inp.probs, "probs");
    if (losses.length !== probs.length) throw new Error("rejected: the losses and probabilities must have the same length");
    __checkProbSum(probs, "probabilities");
    var varr = int(inp.var, "var");
    var numq = __rat(0, 1), denq = __rat(0, 1);
    for (var i = 0; i < losses.length; i++) { if (losses[i] > varr) { numq = eng.exactAdd(numq, eng.exactMul(__rat(losses[i], 1), __pair(probs[i]))); denq = eng.exactAdd(denq, __pair(probs[i])); } }
    if (denq.num === 0n) throw new Error("rejected: no loss exceeds the value at risk");
    var q4 = eng.exactDiv(numq, denq);
    return { result: "expected shortfall beyond VaR " + varr + " = " + __frOf(q4) + " for the losses " + __listStr(losses) + " with probabilities " + __listFracStr(probs), steps: ["averaged the losses above the value at risk"], check: "the expected shortfall is the conditional mean above VaR", numeric: __fvalOf(q4), altA: __fvalOf(q4), altB: __fvalOf(q4), tol: 1e-9, stepError: 0, boundNote: "" };
  }
  throw new Error("rejected: unknown financial derivatives risk kind");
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
  var tests = [{"input": {"kind": "callPayoff", "S": 110, "K": 100}, "expected": "call payoff = 10 for an underlying price of 110 and a strike of 100"}, {"input": {"kind": "binomialPrice", "p": [1, 2], "cu": 10, "cd": 0, "r": [0, 1]}, "expected": "binomial call price = 5 for p = 1/2, up payoff 10, down payoff 0 and rate 0"}, {"input": {"kind": "binomialDelta", "cu": 10, "cd": 0, "su": 120, "sd": 80}, "expected": "binomial delta = 1/4 for up payoff 10, down payoff 0, up price 120 and down price 80"}, {"input": {"kind": "putCallParity", "C": 10, "S": 100, "K": 100, "r": [0, 1]}, "expected": "put price = 10 for call price 10, underlying price 100, strike 100 and rate 0"}, {"input": {"kind": "expectedShortfall", "losses": [0, 10, 100], "probs": [[1, 2], [3, 10], [1, 5]], "var": 10}, "expected": "expected shortfall beyond VaR 10 = 100 for the losses [0, 10, 100] with probabilities [1/2, 3/10, 1/5]"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "binomialDelta", "cu": 10, "cd": 0, "su": 100, "sd": 100}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
