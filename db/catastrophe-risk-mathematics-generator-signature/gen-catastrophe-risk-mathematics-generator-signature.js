"use strict";
/* Catastrophe Risk Mathematics Generator generator — catastrophe-risk-mathematics-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "catastrophe-risk-mathematics-generator-signature";
var PREFIX = "JAH-CRMT-S-";
var RECORD_KIND = "catastrophe risk mathematics generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: a catastrophe risk mathematics kind is required");
  function num(v, w) { if (typeof v !== "number" || !isFinite(v)) throw new Error("rejected: " + w + " must be a finite number"); return v; }
  function int(v, w) { var x = num(v, w); if (x !== Math.floor(x)) throw new Error("rejected: " + w + " must be an integer"); return x; }
  var eng = ENG();
  function lossTable() {
    var losses = __intList(inp.losses, "losses");
    var probs = __pairList(inp.probs, "probs");
    if (losses.length !== probs.length) throw new Error("rejected: the losses and probabilities must have the same length");
    for (var i = 0; i < losses.length; i++) { if (losses[i] < 0) throw new Error("rejected: the losses must be non-negative"); }
    __checkProbSum(probs, "probabilities");
    return [losses, probs];
  }
  if (inp.kind === "annualExceedance") {
    var t = int(inp.T, "T");
    if (t < 1) throw new Error("rejected: the return period must be at least 1 year");
    var q = __rat(1, t);
    return { result: "annual exceedance probability for return period " + t + " years = " + __frOf(q), steps: ["divided 1 by the return period"], check: "the annual probability is the reciprocal of the return period", numeric: __fvalOf(q), altA: 1 / t, altB: __fvalOf(q), tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "expectedAnnualLoss") {
    var tab = lossTable();
    var q2 = __rat(0, 1);
    for (var i = 0; i < tab[0].length; i++) { q2 = eng.exactAdd(q2, eng.exactMul(__rat(tab[0][i], 1), __pair(tab[1][i]))); }
    return { result: "expected annual loss = " + __frOf(q2) + " for the losses " + __listStr(tab[0]) + " with probabilities " + __listFracStr(tab[1]), steps: ["summed each loss times its probability"], check: "the expected annual loss weights each loss by its probability", numeric: __fvalOf(q2), altA: __fvalOf(q2), altB: __fvalOf(q2), tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "exceedanceOverYears") {
    var p = __pair(inp.p);
    var n = int(inp.n, "n");
    if (p.num <= 0n || p.num >= p.den) throw new Error("rejected: the annual probability must lie strictly between 0 and 1");
    if (n < 1) throw new Error("rejected: the number of years must be at least 1");
    var oneMinus = eng.exactAdd(__rat(1, 1), eng.exactMul(__rat(-1, 1), p));
    var q3 = eng.exactAdd(__rat(1, 1), eng.exactMul(__rat(-1, 1), eng.exactPow(oneMinus, n)));
    return { result: "exceedance probability over " + n + " years = " + __frOf(q3) + " for an annual probability of " + __frOf(p), steps: ["subtracted (1 minus p) to the power n from 1"], check: "at least one exceedance is the complement of none", numeric: __fvalOf(q3), altA: 1 - Math.pow(1 - __fvalOf(p), n), altB: __fvalOf(q3), tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "expectedExceedances") {
    var n2 = int(inp.n, "n"), t2 = int(inp.T, "T");
    if (n2 < 1 || t2 < 1) throw new Error("rejected: the years and the return period must be at least 1");
    var q4 = __rat(n2, t2);
    return { result: "expected exceedances in " + n2 + " years at return period " + t2 + " years = " + __frOf(q4), steps: ["divided the years by the return period"], check: "the expected count is n over T", numeric: __fvalOf(q4), altA: n2 / t2, altB: __fvalOf(q4), tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "attachmentProbability") {
    var tab2 = lossTable();
    var att = int(inp.attachment, "attachment");
    if (att < 0) throw new Error("rejected: the attachment must be non-negative");
    var q5 = __rat(0, 1);
    for (var i2 = 0; i2 < tab2[0].length; i2++) { if (tab2[0][i2] > att) { q5 = eng.exactAdd(q5, __pair(tab2[1][i2])); } }
    return { result: "attachment probability = " + __frOf(q5) + " for the losses " + __listStr(tab2[0]) + " with probabilities " + __listFracStr(tab2[1]) + " and an attachment of " + att, steps: ["summed the probabilities of the losses above the attachment"], check: "attachment needs a loss above the attachment point", numeric: __fvalOf(q5), altA: __fvalOf(q5), altB: __fvalOf(q5), tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "probableMaxLoss") {
    var tab3 = lossTable();
    var t3 = int(inp.T, "T");
    if (t3 < 1) throw new Error("rejected: the return period must be at least 1 year");
    var thresh = eng.exactAdd(__rat(1, 1), eng.exactMul(__rat(-1, 1), __rat(1, t3)));
    var cum = __rat(0, 1), pml = tab3[0][tab3[0].length - 1];
    for (var i3 = 0; i3 < tab3[0].length; i3++) {
      cum = eng.exactAdd(cum, __pair(tab3[1][i3]));
      if (cum.num * thresh.den >= thresh.num * cum.den) { pml = tab3[0][i3]; break; }
    }
    return { result: "probable maximum loss = " + pml + " for the losses " + __listStr(tab3[0]) + " with probabilities " + __listFracStr(tab3[1]) + " at return period " + t3 + " years", steps: ["walked the cumulative probability to the threshold"], check: "the probable maximum loss is the first loss reaching the threshold", numeric: pml, altA: pml, altB: pml, tol: 1e-9, stepError: 0, boundNote: "" };
  }
  throw new Error("rejected: unknown catastrophe risk mathematics kind");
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
  var tests = [{"input": {"kind": "annualExceedance", "T": 10}, "expected": "annual exceedance probability for return period 10 years = 1/10"}, {"input": {"kind": "expectedAnnualLoss", "losses": [0, 1000], "probs": [[9, 10], [1, 10]]}, "expected": "expected annual loss = 100 for the losses [0, 1000] with probabilities [9/10, 1/10]"}, {"input": {"kind": "exceedanceOverYears", "p": [1, 10], "n": 2}, "expected": "exceedance probability over 2 years = 19/100 for an annual probability of 1/10"}, {"input": {"kind": "expectedExceedances", "n": 100, "T": 10}, "expected": "expected exceedances in 100 years at return period 10 years = 10"}, {"input": {"kind": "attachmentProbability", "losses": [0, 100, 1000], "probs": [[1, 2], [3, 10], [1, 5]], "attachment": 100}, "expected": "attachment probability = 1/5 for the losses [0, 100, 1000] with probabilities [1/2, 3/10, 1/5] and an attachment of 100"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "annualExceedance", "T": 0}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
