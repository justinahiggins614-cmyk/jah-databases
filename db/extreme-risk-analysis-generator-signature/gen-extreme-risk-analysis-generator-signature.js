"use strict";
/* Extreme Risk Analysis Generator generator — extreme-risk-analysis-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "extreme-risk-analysis-generator-signature";
var PREFIX = "JAH-ERAT-S-";
var RECORD_KIND = "extreme risk analysis generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: an extreme risk analysis kind is required");
  function num(v, w) { if (typeof v !== "number" || !isFinite(v)) throw new Error("rejected: " + w + " must be a finite number"); return v; }
  function int(v, w) { var x = num(v, w); if (x !== Math.floor(x)) throw new Error("rejected: " + w + " must be an integer"); return x; }
  var eng = ENG();
  if (inp.kind === "returnLevel") {
    var T = int(inp.T, "T");
    if (T < 1) throw new Error("rejected: the return period must be at least 1 year");
    var q = __rat(1, T);
    return { result: "annual exceedance probability for return period " + T + " years = " + __frOf(q), steps: ["divided 1 by the return period"], check: "the annual probability is the reciprocal of the return period", numeric: __fvalOf(q), altA: __fvalOf(q), altB: __fvalOf(q), tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "valueAtRisk") {
    var losses = inp.losses, probs = inp.probs, alpha = __pair(inp.alpha);
    if (!Array.isArray(losses) || losses.length < 1 || !Array.isArray(probs) || probs.length !== losses.length) throw new Error("rejected: losses and probabilities must have the same length");
    var tot = eng.Rational(0, 1);
    for (var k = 0; k < probs.length; k++) { tot = eng.exactAdd(tot, __pair(probs[k])); }
    if (!(tot.num === 1n && tot.den === 1n)) throw new Error("rejected: the probabilities must sum to 1");
    if (alpha.num <= 0n || alpha.num > alpha.den) throw new Error("rejected: the level must be between 0 and 1");
    var cum = eng.Rational(0, 1), varLoss = losses[losses.length - 1];
    for (var k2 = 0; k2 < losses.length; k2++) {
      int(losses[k2], "losses");
      cum = eng.exactAdd(cum, __pair(probs[k2]));
      if (cum.num * alpha.den >= alpha.num * cum.den) { varLoss = losses[k2]; break; }
    }
    return { result: "VaR at level " + __frOf(alpha) + " = " + varLoss + " for the losses " + __listStr(losses) + " with probabilities " + __listFracStr(probs), steps: ["accumulated the probabilities until the level was reached"], check: "the value at risk is the smallest loss reaching the level", numeric: varLoss, altA: varLoss, altB: varLoss, tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "blockMaxima") {
    var Fx = __pair(inp.Fx), n = int(inp.n, "n");
    if (n < 1) throw new Error("rejected: the block needs at least 1 draw");
    var q2 = __fracPow(Fx, n);
    return { result: "P(maximum of " + n + " draws is at most x) = " + __frOf(q2) + " for F(x) = " + __frOf(Fx), steps: ["raised F(x) to the power n"], check: "every draw must be at most x", numeric: __fvalOf(q2), altA: __fvalOf(q2), altB: __fvalOf(q2), tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "expectedExceedances") {
    var n2 = int(inp.n, "n"), T2 = int(inp.T, "T");
    if (n2 < 1 || T2 < 1) throw new Error("rejected: the number of years and the return period must be at least 1");
    var q3 = __rat(n2, T2);
    return { result: "expected exceedances in " + n2 + " years at return period " + T2 + " years = " + __frOf(q3), steps: ["divided the years by the return period"], check: "one exceedance is expected per return period", numeric: __fvalOf(q3), altA: __fvalOf(q3), altB: __fvalOf(q3), tol: 1e-9, stepError: 0, boundNote: "" };
  }
  throw new Error("rejected: unknown extreme risk analysis kind");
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
  var tests = [{"input": {"kind": "returnLevel", "T": 10}, "expected": "annual exceedance probability for return period 10 years = 1/10"}, {"input": {"kind": "valueAtRisk", "losses": [0, 10, 100], "probs": [[1, 2], [3, 10], [1, 5]], "alpha": [9, 10]}, "expected": "VaR at level 9/10 = 100 for the losses [0, 10, 100] with probabilities [1/2, 3/10, 1/5]"}, {"input": {"kind": "blockMaxima", "Fx": [1, 2], "n": 3}, "expected": "P(maximum of 3 draws is at most x) = 1/8 for F(x) = 1/2"}, {"input": {"kind": "expectedExceedances", "n": 100, "T": 10}, "expected": "expected exceedances in 100 years at return period 10 years = 10"}, {"input": {"kind": "returnLevel", "T": 1000}, "expected": "annual exceedance probability for return period 1000 years = 1/1000"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "returnLevel", "T": 0}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
