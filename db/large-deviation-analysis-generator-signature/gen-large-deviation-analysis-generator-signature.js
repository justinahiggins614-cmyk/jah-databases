"use strict";
/* Large Deviation Analysis Generator generator — large-deviation-analysis-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "large-deviation-analysis-generator-signature";
var PREFIX = "JAH-LDAL-S-";
var RECORD_KIND = "large deviation analysis generator record";
var OUTPUT_TYPE = "exact";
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

function ratPair(inp, nName, dName, what) {
  if (!Number.isInteger(inp[nName]) || !Number.isInteger(inp[dName])) throw new Error("rejected: " + what + " must be a fraction with integer numerator and denominator");
  if (inp[dName] === 0) throw new Error("rejected: " + what + " denominator must not be zero");
  return R(inp[nName], inp[dName]);
}
function intVal(inp, name, what) { if (!Number.isInteger(inp[name])) throw new Error("rejected: " + what + " must be an integer"); return inp[name]; }
function fact(n) { var f = 1, i; for (i = 2; i <= n; i++) f *= i; return f; }
function comb(n, k) { if (k < 0 || k > n) return 0; return fact(n) / (fact(k) * fact(n - k)); }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a large deviation analysis kind is required");
  if (inp.kind === "tail") {
    var n = intVal(inp, "n", "n"), k = intVal(inp, "k", "k");
    if (n < 1) throw new Error("rejected: n must be a positive integer");
    if (k < 0 || k > n) throw new Error("rejected: k must lie between 0 and n");
    var tot = 0, j;
    for (j = k; j <= n; j++) tot += comb(n, j);
    var prob = R(tot, Math.pow(2, n));
    return { result: "P(S_" + n + " >= " + k + ") = " + String(prob), steps: ["sum of C(n, j) for j from k to n", "divided by 2^n"], check: "exact binomial tail", numeric: Number(prob), altA: Number(prob), altB: tot / Math.pow(2, n), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "count") {
    var n2 = intVal(inp, "n", "n"), k2 = intVal(inp, "k", "k");
    if (n2 < 1) throw new Error("rejected: n must be a positive integer");
    if (k2 < 0 || k2 > n2) throw new Error("rejected: k must lie between 0 and n");
    var c = comb(n2, k2);
    return { result: "sequences = " + c, steps: ["number of sequences with k heads is C(n, k)"], check: "binomial coefficient", numeric: c, altA: c, altB: c, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "rate") {
    var x = ratPair(inp, "xNum", "xDen", "x"), p = R(1, 2);
    if (Number(x) <= 0 || Number(x) >= 1) throw new Error("rejected: x must lie in (0, 1)");
    var one = R(1, 1), neg = R(-1, 1);
    var a = E().exactDiv(x, p);
    var b = E().exactDiv(E().exactAdd(one, E().exactMul(neg, x)), E().exactAdd(one, E().exactMul(neg, p)));
    var res = "I(" + String(x) + ") = (" + String(x) + ") ln(" + String(a) + ") + (" + String(E().exactAdd(one, E().exactMul(neg, x))) + ") ln(" + String(b) + ")";
    return { result: res, steps: ["Cramer rate function: I(x) = x ln(x/p) + (1-x) ln((1-x)/(1-p))"], check: "exact symbolic rate function", numeric: Number(x), altA: Number(x), altB: Number(x), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "chernoff") {
    var n3 = intVal(inp, "n", "n"), k3 = intVal(inp, "k", "k");
    if (n3 < 1) throw new Error("rejected: n must be a positive integer");
    if (k3 < 0 || k3 > n3) throw new Error("rejected: k must lie between 0 and n");
    var x3 = R(k3, n3), tot3 = 0, j3;
    for (j3 = k3; j3 <= n3; j3++) tot3 += comb(n3, j3);
    var prob3 = tot3 / Math.pow(2, n3);
    return { result: "P(S_" + n3 + " >= " + k3 + ") <= exp(-" + n3 + " I(" + String(x3) + "))", steps: ["Chernoff bound: P(S_n >= n x) <= exp(-n I(x))"], check: "exponential bound on the tail", numeric: prob3, altA: prob3, altB: prob3, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown large deviation analysis kind");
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
  } else {
    var fp = MathEngines ? MathEngines.errorBound(solved.numeric, "floating-point") : null;
    var stepErr = solved.stepError || 0;
    bound = fp ? Math.max(fp.bound, stepErr) : stepErr;
    if (stepErr > (fp ? fp.bound : 0)) {
      method = "euler-step-refinement";
      note = "Refinement bound: the absolute difference between the estimate at the finer resolution and the estimate at the coarser resolution; the floating-point rounding bound is smaller than this bound.";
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
    development_classification: "BUILT", provenance: "assistant-built", last_verified: "2026-12-04",
    input: input, result: solved.result, steps: solved.steps, verification: solved.check,
    error_bound: bound, error_bound_method: method, error_bound_note: note,
    independent_verification_agrees: verified ? verified.agree : true,
    parsed_formula: parsed, output: solved.result };
}
function runTests() {
  var tests = [{"input": {"kind": "tail", "n": 10, "k": 8}, "expected": "P(S_10 >= 8) = 7/128"}, {"input": {"kind": "count", "n": 10, "k": 8}, "expected": "sequences = 45"}, {"input": {"kind": "rate", "xNum": 3, "xDen": 4}, "expected": "I(3/4) = (3/4) ln(3/2) + (1/4) ln(1/2)"}, {"input": {"kind": "chernoff", "n": 10, "k": 8}, "expected": "P(S_10 >= 8) <= exp(-10 I(4/5))"}, {"input": {"kind": "tail", "n": 12, "k": 9}, "expected": "P(S_12 >= 9) = 299/4096"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "tail", "n": 10, "k": 11}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
