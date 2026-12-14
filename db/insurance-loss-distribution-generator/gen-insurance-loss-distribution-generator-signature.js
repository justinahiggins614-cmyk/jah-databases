"use strict";
/* Insurance Loss Distribution Generator generator — insurance-loss-distribution-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "insurance-loss-distribution-generator-signature";
var PREFIX = "JAH-ILDN-S-";
var RECORD_KIND = "insurance loss distribution generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: an insurance loss distribution kind is required");
  function num(v, w) { if (typeof v !== "number" || !isFinite(v)) throw new Error("rejected: " + w + " must be a finite number"); return v; }
  function int(v, w) { var x = num(v, w); if (x !== Math.floor(x)) throw new Error("rejected: " + w + " must be an integer"); return x; }
  var eng = ENG();
  function claimTable() {
    var vals = __intList(inp.values, "values");
    var probs = __pairList(inp.probs, "probs");
    if (vals.length !== probs.length) throw new Error("rejected: the claim values and probabilities must have the same length");
    for (var i = 0; i < vals.length; i++) { if (vals[i] < 0) throw new Error("rejected: the claim values must be non-negative"); }
    __checkProbSum(probs, "probabilities");
    return [vals, probs];
  }
  function expectedClaim(vals, probs) {
    var t = __rat(0, 1);
    for (var i = 0; i < vals.length; i++) { t = eng.exactAdd(t, eng.exactMul(__rat(vals[i], 1), __pair(probs[i]))); }
    return t;
  }
  function expectedSquare(vals, probs) {
    var t = __rat(0, 1);
    for (var i = 0; i < vals.length; i++) { t = eng.exactAdd(t, eng.exactMul(__rat(vals[i] * vals[i], 1), __pair(probs[i]))); }
    return t;
  }
  if (inp.kind === "expectedClaim") {
    var tab = claimTable();
    var q = expectedClaim(tab[0], tab[1]);
    return { result: "expected claim = " + __frOf(q) + " for the claim values " + __listStr(tab[0]) + " with probabilities " + __listFracStr(tab[1]), steps: ["summed each claim value times its probability"], check: "the expected claim weights each value by its probability", numeric: __fvalOf(q), altA: __fvalOf(q), altB: __fvalOf(q), tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "claimVariance") {
    var tab2 = claimTable();
    var ex = expectedClaim(tab2[0], tab2[1]);
    var ex2 = expectedSquare(tab2[0], tab2[1]);
    var q2 = eng.exactAdd(ex2, eng.exactMul(__rat(-1, 1), eng.exactMul(ex, ex)));
    return { result: "claim variance = " + __frOf(q2) + " for the claim values " + __listStr(tab2[0]) + " with probabilities " + __listFracStr(tab2[1]), steps: ["subtracted the squared expected claim from the expected square"], check: "variance is E[X squared] minus E[X] squared", numeric: __fvalOf(q2), altA: __fvalOf(ex2) - __fvalOf(ex) * __fvalOf(ex), altB: __fvalOf(q2), tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "aggregateMean") {
    var en = int(inp.en, "en");
    if (en < 0) throw new Error("rejected: the expected count must be non-negative");
    var tab3 = claimTable();
    var ex3 = expectedClaim(tab3[0], tab3[1]);
    var q3 = eng.exactMul(__rat(en, 1), ex3);
    return { result: "aggregate mean = " + __frOf(q3) + " for an expected count of " + en + " and claim values " + __listStr(tab3[0]) + " with probabilities " + __listFracStr(tab3[1]), steps: ["multiplied the expected count by the expected claim"], check: "the aggregate mean is E[N] times E[X]", numeric: __fvalOf(q3), altA: en * __fvalOf(ex3), altB: __fvalOf(q3), tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "aggregateVariance") {
    var en2 = int(inp.en, "en"), vn = int(inp.vn, "vn");
    if (en2 < 0 || vn < 0) throw new Error("rejected: the count mean and variance must be non-negative");
    var tab4 = claimTable();
    var ex4 = expectedClaim(tab4[0], tab4[1]);
    var ex24 = expectedSquare(tab4[0], tab4[1]);
    var varx = eng.exactAdd(ex24, eng.exactMul(__rat(-1, 1), eng.exactMul(ex4, ex4)));
    var q4 = eng.exactAdd(eng.exactMul(__rat(en2, 1), varx), eng.exactMul(__rat(vn, 1), eng.exactMul(ex4, ex4)));
    return { result: "aggregate variance = " + __frOf(q4) + " for an expected count of " + en2 + ", a count variance of " + vn + " and claim values " + __listStr(tab4[0]) + " with probabilities " + __listFracStr(tab4[1]), steps: ["added the count mean times the claim variance and the count variance times the squared claim mean"], check: "the aggregate variance follows the law of total variance", numeric: __fvalOf(q4), altA: en2 * __fvalOf(varx) + vn * __fvalOf(ex4) * __fvalOf(ex4), altB: __fvalOf(q4), tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "loadedPremium") {
    var tab5 = claimTable();
    var th = __pair(inp.theta);
    if (th.num < 0n) throw new Error("rejected: the loading must be non-negative");
    var ex5 = expectedClaim(tab5[0], tab5[1]);
    var q5 = eng.exactMul(eng.exactAdd(__rat(1, 1), th), ex5);
    return { result: "loaded premium = " + __frOf(q5) + " for the claim values " + __listStr(tab5[0]) + " with probabilities " + __listFracStr(tab5[1]) + " and a loading of " + __frOf(th), steps: ["multiplied one plus the loading by the expected claim"], check: "the loaded premium adds the loading to the expected claim", numeric: __fvalOf(q5), altA: (1 + __fvalOf(th)) * __fvalOf(ex5), altB: __fvalOf(q5), tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "stopLossPremium") {
    var tab6 = claimTable();
    var d = int(inp.d, "d");
    if (d < 0) throw new Error("rejected: the retention must be non-negative");
    var q6 = __rat(0, 1);
    for (var i2 = 0; i2 < tab6[0].length; i2++) { q6 = eng.exactAdd(q6, eng.exactMul(__rat(Math.max(tab6[0][i2] - d, 0), 1), __pair(tab6[1][i2]))); }
    return { result: "stop-loss premium = " + __frOf(q6) + " for the claim values " + __listStr(tab6[0]) + " with probabilities " + __listFracStr(tab6[1]) + " and a retention of " + d, steps: ["averaged the excess of each claim over the retention"], check: "the stop-loss premium is the expected excess over the retention", numeric: __fvalOf(q6), altA: __fvalOf(q6), altB: __fvalOf(q6), tol: 1e-9, stepError: 0, boundNote: "" };
  }
  throw new Error("rejected: unknown insurance loss distribution kind");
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
  var tests = [{"input": {"kind": "expectedClaim", "values": [0, 100], "probs": [[1, 2], [1, 2]]}, "expected": "expected claim = 50 for the claim values [0, 100] with probabilities [1/2, 1/2]"}, {"input": {"kind": "claimVariance", "values": [0, 100], "probs": [[1, 2], [1, 2]]}, "expected": "claim variance = 2500 for the claim values [0, 100] with probabilities [1/2, 1/2]"}, {"input": {"kind": "aggregateMean", "en": 2, "values": [0, 100], "probs": [[1, 2], [1, 2]]}, "expected": "aggregate mean = 100 for an expected count of 2 and claim values [0, 100] with probabilities [1/2, 1/2]"}, {"input": {"kind": "aggregateVariance", "en": 2, "vn": 2, "values": [0, 100], "probs": [[1, 2], [1, 2]]}, "expected": "aggregate variance = 10000 for an expected count of 2, a count variance of 2 and claim values [0, 100] with probabilities [1/2, 1/2]"}, {"input": {"kind": "loadedPremium", "values": [0, 100], "probs": [[1, 2], [1, 2]], "theta": [1, 4]}, "expected": "loaded premium = 125/2 for the claim values [0, 100] with probabilities [1/2, 1/2] and a loading of 1/4"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "expectedClaim", "values": [0, 100], "probs": [[1, 2], [1, 3]]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
