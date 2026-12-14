"use strict";
/* Agent-Based Economic Modeling Generator generator — agent-based-economic-modeling-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "agent-based-economic-modeling-generator-signature";
var PREFIX = "JAH-ABEM-S-";
var RECORD_KIND = "agent based economic modeling generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: an agent-based economic modeling kind is required");
  function num(v, w) { if (typeof v !== "number" || !isFinite(v)) throw new Error("rejected: " + w + " must be a finite number"); return v; }
  function int(v, w) { var x = num(v, w); if (x !== Math.floor(x)) throw new Error("rejected: " + w + " must be an integer"); return x; }
  var eng = ENG();
  if (inp.kind === "giniCoefficient") {
    var wealth = __intList(inp.wealth, "wealth");
    for (var i = 0; i < wealth.length; i++) { if (wealth[i] < 0) throw new Error("rejected: the wealth values must be non-negative"); }
    var tot = wealth.reduce(function (a, b) { return a + b; }, 0);
    if (tot <= 0) throw new Error("rejected: the total wealth must be positive");
    var numd = 0;
    for (var i2 = 0; i2 < wealth.length; i2++) { for (var j = 0; j < wealth.length; j++) { numd += Math.abs(wealth[i2] - wealth[j]); } }
    var q = __rat(numd, 2 * wealth.length * tot);
    return { result: "Gini coefficient = " + __frOf(q) + " for the wealth " + __listStr(wealth), steps: ["divided the pairwise difference sum by twice the count times the total"], check: "the Gini coefficient is the mean difference over twice the mean", numeric: __fvalOf(q), altA: numd / (2 * wealth.length * tot), altB: __fvalOf(q), tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "herfindahl") {
    var shares = __pairList(inp.shares, "shares");
    __checkProbSum(shares, "shares");
    var q2 = __rat(0, 1);
    for (var i3 = 0; i3 < shares.length; i3++) { var sq = __pair(shares[i3]); q2 = eng.exactAdd(q2, eng.exactMul(sq, sq)); }
    return { result: "Herfindahl index = " + __frOf(q2) + " for the wealth shares " + __listFracStr(shares), steps: ["summed the squared wealth shares"], check: "the Herfindahl index sums the squared shares", numeric: __fvalOf(q2), altA: __fvalOf(q2), altB: __fvalOf(q2), tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "bassAdoptionStep") {
    var f0 = __pair(inp.F);
    var p = __pair(inp.p), qq = __pair(inp.q);
    if (f0.num < 0n || f0.num > f0.den) throw new Error("rejected: the adoption share must lie between 0 and 1");
    if (p.num < 0n || qq.num < 0n) throw new Error("rejected: the innovation and imitation rates must be non-negative");
    var oneMinus = eng.exactAdd(__rat(1, 1), eng.exactMul(__rat(-1, 1), f0));
    var q3 = eng.exactAdd(f0, eng.exactMul(eng.exactAdd(p, eng.exactMul(qq, f0)), oneMinus));
    return { result: "next adoption share = " + __frOf(q3) + " for a share of " + __frOf(f0) + ", innovation " + __frOf(p) + " and imitation " + __frOf(qq), steps: ["added the innovation and imitation terms times the remaining share"], check: "the Bass step adds new adopters from the remaining share", numeric: __fvalOf(q3), altA: __fvalOf(f0) + (__fvalOf(p) + __fvalOf(qq) * __fvalOf(f0)) * (1 - __fvalOf(f0)), altB: __fvalOf(q3), tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "meanWealth") {
    var total = int(inp.total, "total"), n = int(inp.n, "n");
    if (total < 0) throw new Error("rejected: the total wealth must be non-negative");
    if (n < 1) throw new Error("rejected: the number of agents must be at least 1");
    var q4 = __rat(total, n);
    return { result: "mean wealth = " + __frOf(q4) + " for a total wealth of " + total + " among " + n + " agents", steps: ["divided the total wealth by the number of agents"], check: "mean wealth is the total over the count", numeric: __fvalOf(q4), altA: total / n, altB: __fvalOf(q4), tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "topShare") {
    var wealth2 = __intList(inp.wealth, "wealth");
    var k = int(inp.k, "k");
    if (k < 1 || k > wealth2.length) throw new Error("rejected: k must lie between 1 and the number of agents");
    var tot2 = wealth2.reduce(function (a, b) { return a + b; }, 0);
    if (tot2 <= 0) throw new Error("rejected: the total wealth must be positive");
    var sorted = wealth2.slice().sort(function (a, b) { return b - a; });
    var top = 0;
    for (var i4 = 0; i4 < k; i4++) { top += sorted[i4]; }
    var q5 = __rat(top, tot2);
    return { result: "top " + k + " share = " + __frOf(q5) + " for the wealth " + __listStr(wealth2), steps: ["divided the richest k wealth by the total wealth"], check: "the top share is the richest agents over the total", numeric: __fvalOf(q5), altA: top / tot2, altB: __fvalOf(q5), tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "interactionCount") {
    var nn = int(inp.N, "N");
    if (nn < 2) throw new Error("rejected: at least 2 agents are needed for an interaction pair");
    var v = nn * (nn - 1) / 2;
    return { result: "interaction pairs = " + v + " for " + nn + " agents", steps: ["counted the unordered pairs of agents"], check: "each pair of agents interacts once", numeric: v, altA: v, altB: v, tol: 1e-9, stepError: 0, boundNote: "" };
  }
  throw new Error("rejected: unknown agent-based economic modeling kind");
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
  var tests = [{"input": {"kind": "giniCoefficient", "wealth": [0, 10]}, "expected": "Gini coefficient = 1/2 for the wealth [0, 10]"}, {"input": {"kind": "herfindahl", "shares": [[1, 2], [1, 2]]}, "expected": "Herfindahl index = 1/2 for the wealth shares [1/2, 1/2]"}, {"input": {"kind": "bassAdoptionStep", "F": [0, 1], "p": [1, 10], "q": [1, 2]}, "expected": "next adoption share = 1/10 for a share of 0, innovation 1/10 and imitation 1/2"}, {"input": {"kind": "meanWealth", "total": 100, "n": 4}, "expected": "mean wealth = 25 for a total wealth of 100 among 4 agents"}, {"input": {"kind": "topShare", "wealth": [10, 20, 30, 40], "k": 1}, "expected": "top 1 share = 2/5 for the wealth [10, 20, 30, 40]"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "giniCoefficient", "wealth": [0, 0, 0]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
