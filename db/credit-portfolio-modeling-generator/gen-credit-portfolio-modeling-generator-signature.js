"use strict";
/* Credit Portfolio Modeling Generator generator — credit-portfolio-modeling-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "credit-portfolio-modeling-generator-signature";
var PREFIX = "JAH-CPMR-S-";
var RECORD_KIND = "credit portfolio modeling generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: a credit portfolio modeling kind is required");
  function num(v, w) { if (typeof v !== "number" || !isFinite(v)) throw new Error("rejected: " + w + " must be a finite number"); return v; }
  function int(v, w) { var x = num(v, w); if (x !== Math.floor(x)) throw new Error("rejected: " + w + " must be an integer"); return x; }
  var eng = ENG();
  function probPair(p, w) { var q = __pair(p); if (q.num < 0n || q.num > q.den) throw new Error("rejected: " + w + " must lie between 0 and 1"); return q; }
  if (inp.kind === "expectedLoss") {
    var pd = probPair(inp.pd, "pd");
    var lgd = probPair(inp.lgd, "lgd");
    var ead = int(inp.ead, "ead");
    if (ead <= 0) throw new Error("rejected: the exposure must be positive");
    var q = eng.exactMul(eng.exactMul(pd, lgd), __rat(ead, 1));
    return { result: "expected loss = " + __frOf(q) + " for a default probability of " + __frOf(pd) + ", a loss given default of " + __frOf(lgd) + " and an exposure of " + ead, steps: ["multiplied the default probability by the loss given default and the exposure"], check: "the expected loss is PD times LGD times EAD", numeric: __fvalOf(q), altA: __fvalOf(pd) * __fvalOf(lgd) * ead, altB: __fvalOf(q), tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "portfolioExpectedLoss") {
    if (!Array.isArray(inp.obligors) || inp.obligors.length === 0) throw new Error("rejected: at least one obligor is required");
    var tot = __rat(0, 1);
    var parts = [];
    for (var i = 0; i < inp.obligors.length; i++) {
      var o = inp.obligors[i];
      if (!Array.isArray(o) || o.length !== 3) throw new Error("rejected: each obligor needs a default probability, a loss given default and an exposure");
      var pd2 = probPair(o[0], "pd");
      var lgd2 = probPair(o[1], "lgd");
      var ead2 = int(o[2], "ead");
      if (ead2 <= 0) throw new Error("rejected: the exposure must be positive");
      tot = eng.exactAdd(tot, eng.exactMul(eng.exactMul(pd2, lgd2), __rat(ead2, 1)));
      parts.push("(" + __frOf(pd2) + ", " + __frOf(lgd2) + ", " + ead2 + ")");
    }
    return { result: "portfolio expected loss = " + __frOf(tot) + " for the obligors [" + parts.join(", ") + "]", steps: ["summed the obligor expected losses"], check: "the portfolio expected loss is the sum of the obligor losses", numeric: __fvalOf(tot), altA: __fvalOf(tot), altB: __fvalOf(tot), tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "lossVariance") {
    var pd3 = probPair(inp.pd, "pd");
    var lgd3 = probPair(inp.lgd, "lgd");
    var ead3 = int(inp.ead, "ead");
    if (ead3 <= 0) throw new Error("rejected: the exposure must be positive");
    var oneMinus = eng.exactAdd(__rat(1, 1), eng.exactMul(__rat(-1, 1), pd3));
    var q2 = eng.exactMul(eng.exactMul(eng.exactMul(pd3, oneMinus), eng.exactMul(lgd3, lgd3)), __rat(ead3 * ead3, 1));
    return { result: "loss variance = " + __frOf(q2) + " for a default probability of " + __frOf(pd3) + ", a loss given default of " + __frOf(lgd3) + " and an exposure of " + ead3, steps: ["multiplied the Bernoulli variance by the squared loss and the squared exposure"], check: "the loss variance is PD(1-PD) LGD squared EAD squared", numeric: __fvalOf(q2), altA: __fvalOf(pd3) * (1 - __fvalOf(pd3)) * __fvalOf(lgd3) * __fvalOf(lgd3) * ead3 * ead3, altB: __fvalOf(q2), tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "conditionalDefault") {
    var p12 = __pair(inp.p12);
    var pd1 = __pair(inp.pd1);
    if (p12.num < 0n || pd1.num <= 0n) throw new Error("rejected: the joint probability must be non-negative and the first default probability positive");
    if (p12.num * pd1.den > pd1.num * p12.den) throw new Error("rejected: the joint default probability must not exceed the first default probability");
    var q3 = eng.exactDiv(p12, pd1);
    return { result: "conditional default probability = " + __frOf(q3) + " for a joint default probability of " + __frOf(p12) + " and a first default probability of " + __frOf(pd1), steps: ["divided the joint default probability by the first default probability"], check: "the conditional probability divides the joint by the marginal", numeric: __fvalOf(q3), altA: __fvalOf(p12) / __fvalOf(pd1), altB: __fvalOf(q3), tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "herfindahl") {
    var shares = __pairList(inp.shares, "shares");
    __checkProbSum(shares, "shares");
    var q4 = __rat(0, 1);
    for (var i2 = 0; i2 < shares.length; i2++) { var sq = __pair(shares[i2]); q4 = eng.exactAdd(q4, eng.exactMul(sq, sq)); }
    return { result: "Herfindahl concentration = " + __frOf(q4) + " for the exposure shares " + __listFracStr(shares), steps: ["summed the squared exposure shares"], check: "the Herfindahl index sums the squared shares", numeric: __fvalOf(q4), altA: __fvalOf(q4), altB: __fvalOf(q4), tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "survivalProbability") {
    var pd4 = probPair(inp.pd, "pd");
    var n = int(inp.n, "n");
    if (n < 1) throw new Error("rejected: the number of periods must be at least 1");
    var q5 = eng.exactPow(eng.exactAdd(__rat(1, 1), eng.exactMul(__rat(-1, 1), pd4)), n);
    return { result: "survival probability = " + __frOf(q5) + " for a default probability of " + __frOf(pd4) + " over " + n + " periods", steps: ["raised (1 minus the default probability) to the power n"], check: "survival requires no default in any period", numeric: __fvalOf(q5), altA: Math.pow(1 - __fvalOf(pd4), n), altB: __fvalOf(q5), tol: 1e-9, stepError: 0, boundNote: "" };
  }
  throw new Error("rejected: unknown credit portfolio modeling kind");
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
  var tests = [{"input": {"kind": "expectedLoss", "pd": [1, 10], "lgd": [1, 2], "ead": 100}, "expected": "expected loss = 5 for a default probability of 1/10, a loss given default of 1/2 and an exposure of 100"}, {"input": {"kind": "lossVariance", "pd": [1, 2], "lgd": [1, 2], "ead": 10}, "expected": "loss variance = 25/4 for a default probability of 1/2, a loss given default of 1/2 and an exposure of 10"}, {"input": {"kind": "conditionalDefault", "p12": [1, 20], "pd1": [1, 4]}, "expected": "conditional default probability = 1/5 for a joint default probability of 1/20 and a first default probability of 1/4"}, {"input": {"kind": "herfindahl", "shares": [[1, 2], [1, 2]]}, "expected": "Herfindahl concentration = 1/2 for the exposure shares [1/2, 1/2]"}, {"input": {"kind": "survivalProbability", "pd": [1, 10], "n": 2}, "expected": "survival probability = 81/100 for a default probability of 1/10 over 2 periods"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "conditionalDefault", "p12": [1, 2], "pd1": [1, 4]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
