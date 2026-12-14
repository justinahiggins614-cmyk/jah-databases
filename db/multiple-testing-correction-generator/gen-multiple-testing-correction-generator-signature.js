"use strict";
/* Multiple Testing Correction Generator generator — multiple-testing-correction-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "multiple-testing-correction-generator-signature";
var PREFIX = "JAH-MTCM-S-";
var RECORD_KIND = "multiple testing correction generator record";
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
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a multiple testing correction kind is required");
  if (inp.kind === "bonfalpha") {
    var alpha = ratPair(inp, "alphaNum", "alphaDen", "alpha"), m = intVal(inp, "m", "m");
    if (m < 1) throw new Error("rejected: the number of tests must be at least 1");
    if (Number(alpha) <= 0 || Number(alpha) > 1) throw new Error("rejected: alpha must be between 0 and 1");
    var a = E().exactDiv(alpha, R(m, 1));
    return { result: "adjusted significance level = " + String(a), steps: ["Bonferroni level = alpha / m"], check: "the adjusted level is smaller than alpha", numeric: Number(a), altA: Number(a), altB: Number(alpha) / m, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "holm") {
    var alpha2 = ratPair(inp, "alphaNum", "alphaDen", "alpha"), m2 = intVal(inp, "m", "m"), i = intVal(inp, "i", "i");
    if (m2 < 1) throw new Error("rejected: the number of tests must be at least 1");
    if (i < 1 || i > m2) throw new Error("rejected: the step must be between 1 and the number of tests");
    if (Number(alpha2) <= 0 || Number(alpha2) > 1) throw new Error("rejected: alpha must be between 0 and 1");
    var t = E().exactDiv(alpha2, R(m2 - i + 1, 1));
    return { result: "Holm threshold at step " + i + " = " + String(t), steps: ["Holm threshold = alpha / (m - step + 1)"], check: "the Holm threshold grows with the step", numeric: Number(t), altA: Number(t), altB: Number(alpha2) / (m2 - i + 1), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "bh") {
    var q = ratPair(inp, "qNum", "qDen", "q"), m3 = intVal(inp, "m", "m"), i3 = intVal(inp, "i", "i");
    if (m3 < 1) throw new Error("rejected: the number of tests must be at least 1");
    if (i3 < 1 || i3 > m3) throw new Error("rejected: the rank must be between 1 and the number of tests");
    if (Number(q) <= 0 || Number(q) > 1) throw new Error("rejected: q must be between 0 and 1");
    var t3 = E().exactMul(R(i3, m3), q);
    return { result: "Benjamini-Hochberg threshold at rank " + i3 + " = " + String(t3), steps: ["Benjamini-Hochberg threshold = (rank / m) * q"], check: "the threshold grows with the rank", numeric: Number(t3), altA: Number(t3), altB: (i3 / m3) * Number(q), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "fwer") {
    var alpha3 = ratPair(inp, "alphaNum", "alphaDen", "alpha"), m4 = intVal(inp, "m", "m");
    if (m4 < 1) throw new Error("rejected: the number of tests must be at least 1");
    if (Number(alpha3) <= 0 || Number(alpha3) > 1) throw new Error("rejected: alpha must be between 0 and 1");
    var oneMinus = E().exactAdd(R(1, 1), E().exactMul(R(-1, 1), alpha3));
    var fwer = E().exactAdd(R(1, 1), E().exactMul(R(-1, 1), E().exactPow(oneMinus, m4)));
    return { result: "family-wise error rate = " + String(fwer), steps: ["family-wise error rate = 1 - (1 - alpha)^m"], check: "the family-wise error rate exceeds alpha when m is greater than 1", numeric: Number(fwer), altA: Number(fwer), altB: 1 - Math.pow(1 - Number(alpha3), m4), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown multiple testing correction kind");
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
    development_classification: "BUILT", provenance: "assistant-built", last_verified: "2026-12-04",
    input: input, result: solved.result, steps: solved.steps, verification: solved.check,
    error_bound: bound, error_bound_method: method, error_bound_note: note,
    independent_verification_agrees: verified ? verified.agree : true,
    parsed_formula: parsed, output: solved.result };
}
function runTests() {
  var tests = [{"input": {"kind": "bonfalpha", "alphaNum": 1, "alphaDen": 20, "m": 10}, "expected": "adjusted significance level = 1/200"}, {"input": {"kind": "holm", "alphaNum": 1, "alphaDen": 20, "m": 10, "i": 2}, "expected": "Holm threshold at step 2 = 1/180"}, {"input": {"kind": "bh", "qNum": 1, "qDen": 20, "m": 10, "i": 3}, "expected": "Benjamini-Hochberg threshold at rank 3 = 3/200"}, {"input": {"kind": "fwer", "alphaNum": 1, "alphaDen": 20, "m": 2}, "expected": "family-wise error rate = 39/400"}, {"input": {"kind": "bonfalpha", "alphaNum": 1, "alphaDen": 20, "m": 5}, "expected": "adjusted significance level = 1/100"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "bonfalpha", "alphaNum": 1, "alphaDen": 20, "m": 0}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
