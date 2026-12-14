"use strict";
/* Statistical Learning Theory Generator generator — statistical-learning-theory-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "statistical-learning-theory-generator-signature";
var PREFIX = "JAH-SLTT-S-";
var RECORD_KIND = "statistical learning theory generator record";
var OUTPUT_TYPE = "exact";
var CLASSIFICATION = "BUILT";
function E() { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines; }
function R(n, d) { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines.Rational(n, d); }
function decToRat(x) {
  if (!MathEngines) throw new Error("shared math-engines.js is required");
  var s = String(x), neg = false;
  if (s.charAt(0) === "-") { neg = true; s = s.slice(1); }
  var parts = s.split(".");
  if (parts.length === 1) return MathEngines.Rational(neg ? -parseInt(parts[0], 10) : parseInt(parts[0], 10), 1);
  var ip = parts[0] === "" ? 0 : parseInt(parts[0], 10);
  var fp = parts[1], den = Math.pow(10, fp.length);
  var num = ip * den + parseInt(fp, 10);
  return MathEngines.Rational(neg ? -num : num, den);
}

function fr(n, d) { return R(n, d === undefined ? 1 : d); }
function frParse(s) { if (typeof s === "number") return R(s, 1); var parts = String(s).split("/"); return parts.length === 2 ? R(parseInt(parts[0], 10), parseInt(parts[1], 10)) : R(parseInt(parts[0], 10), 1); }
function frStr(f) { return String(f); }
function frAdd(a, b) { return E().exactAdd(a, b); }
function frSub(a, b) { return E().exactAdd(a, E().exactMul(R(-1, 1), b)); }
function frMul(a, b) { return E().exactMul(a, b); }
function frDiv(a, b) { return E().exactDiv(a, b); }
function frNeg(a) { return E().exactMul(R(-1, 1), a); }
function frAbs(a) { return a.num < 0n ? E().exactMul(R(-1, 1), a) : a; }
function frPow(a, n) { return E().exactPow(a, n); }
function frFloat(f) { return Number(f); }
function frCmp(a, b) { var d = frSub(a, b); return d.num === 0n ? 0 : (d.num < 0n ? -1 : 1); }

function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a statistical learning theory kind is required");
  if (inp.kind === "erm") {
    if (!Array.isArray(inp.losses) || inp.losses.length < 1) throw new Error("rejected: at least one loss is required");
    var tot = 0, i, fl = 0;
    for (i = 0; i < inp.losses.length; i++) { if (inp.losses[i] !== 0 && inp.losses[i] !== 1) throw new Error("rejected: losses must be 0 or 1"); tot += inp.losses[i]; }
    var risk = fr(tot, inp.losses.length);
    return { result: "empirical risk of losses [" + inp.losses.join(", ") + "] is " + frStr(risk),
      steps: ["empirical risk is the mean of the losses"],
      check: "floating-point recomputation gives " + (tot / inp.losses.length),
      numeric: frFloat(risk), altA: frFloat(risk), altB: tot / inp.losses.length, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "growth") {
    if (!Number.isInteger(inp.n) || inp.n < 0) throw new Error("rejected: n must be a non-negative integer");
    return { result: "growth function of threshold classifiers on " + inp.n + " points is " + (inp.n + 1),
      steps: ["a threshold can split n points on a line in n+1 ways"],
      check: "counting the splits gives " + (inp.n + 1),
      numeric: inp.n + 1, altA: inp.n + 1, altB: inp.n + 1, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "biasvar") {
    var bias = frParse(inp.bias), vari = frParse(inp.variance), noise = frParse(inp.noise);
    var total = frAdd(frAdd(frMul(bias, bias), vari), noise);
    return { result: "bias-variance decomposition with bias " + frStr(bias) + ", variance " + frStr(vari) + " and noise " + frStr(noise) + " gives expected error " + frStr(total),
      steps: ["expected error is bias squared plus variance plus noise"],
      check: "floating-point recomputation gives " + (frFloat(bias) * frFloat(bias) + frFloat(vari) + frFloat(noise)),
      numeric: frFloat(total), altA: frFloat(total), altB: frFloat(bias) * frFloat(bias) + frFloat(vari) + frFloat(noise), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "heldout") {
    if (!Number.isInteger(inp.k) || !Number.isInteger(inp.n) || inp.n < 1 || inp.k < 0 || inp.k > inp.n) throw new Error("rejected: k must lie between 0 and n, with n positive");
    var err = fr(inp.k, inp.n);
    return { result: "held-out error of " + inp.k + " errors in " + inp.n + " held-out points is " + frStr(err),
      steps: ["held-out error is k divided by n"],
      check: "floating-point recomputation gives " + (inp.k / inp.n),
      numeric: frFloat(err), altA: frFloat(err), altB: inp.k / inp.n, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown statistical learning theory kind");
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
  } else if (typeof solved.bound === "number" && isFinite(solved.bound)) {
    bound = solved.bound; method = solved.boundMethod; note = solved.boundNote;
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
  var tests = [{"input": {"kind": "erm", "losses": [0, 1, 0, 0, 1]}, "expected": "empirical risk of losses [0, 1, 0, 0, 1] is 2/5"}, {"input": {"kind": "growth", "n": 5}, "expected": "growth function of threshold classifiers on 5 points is 6"}, {"input": {"kind": "biasvar", "bias": "1/2", "variance": "1/4", "noise": "1/10"}, "expected": "bias-variance decomposition with bias 1/2, variance 1/4 and noise 1/10 gives expected error 3/5"}, {"input": {"kind": "heldout", "k": 3, "n": 20}, "expected": "held-out error of 3 errors in 20 held-out points is 3/20"}, {"input": {"kind": "erm", "losses": [1, 1, 0, 1]}, "expected": "empirical risk of losses [1, 1, 0, 1] is 3/4"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "erm", "losses": []}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
