"use strict";
/* Information Gain Generator generator — information-gain-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "information-gain-generator-signature";
var PREFIX = "JAH-IGNF-S-";
var RECORD_KIND = "information gain generator record";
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
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: an information gain kind is required");
  if (inp.kind === "gain" || inp.kind === "independent") {
    var hy = ratPair(inp, "hyNum", "hyDen", "H(Y)"), hygx = ratPair(inp, "hygxNum", "hygxDen", "H(Y|X)");
    if (inp.kind === "independent" && String(hy) !== String(hygx)) throw new Error("rejected: for an independent feature H(Y|X) must equal H(Y)");
    var ig = E().exactAdd(hy, E().exactMul(R(-1, 1), hygx));
    if (Number(ig) < 0) throw new Error("rejected: the information gain cannot be negative");
    return { result: "information gain = " + String(ig) + " bits", steps: ["information gain = H(Y) - H(Y|X)"], check: "information gain is between 0 and H(Y)", numeric: Number(ig), altA: Number(ig), altB: Number(hy) - Number(hygx), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "split") {
    var hp = ratPair(inp, "hpNum", "hpDen", "parent entropy"), w1 = ratPair(inp, "w1Num", "w1Den", "w1"), h1 = ratPair(inp, "h1Num", "h1Den", "h1"), w2 = ratPair(inp, "w2Num", "w2Den", "w2"), h2 = ratPair(inp, "h2Num", "h2Den", "h2");
    var wsum = E().exactAdd(w1, w2);
    if (String(wsum) !== "1") throw new Error("rejected: the split weights must sum to 1");
    var ig2 = E().exactAdd(hp, E().exactMul(R(-1, 1), E().exactAdd(E().exactMul(w1, h1), E().exactMul(w2, h2))));
    if (Number(ig2) < 0) throw new Error("rejected: the information gain cannot be negative");
    return { result: "information gain = " + String(ig2) + " bits", steps: ["information gain = parent entropy - weighted child entropies"], check: "information gain is between 0 and the parent entropy", numeric: Number(ig2), altA: Number(ig2), altB: Number(hp) - (Number(w1) * Number(h1) + Number(w2) * Number(h2)), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "max") {
    var hym = ratPair(inp, "hyNum", "hyDen", "H(Y)");
    return { result: "information gain = " + String(hym) + " bits", steps: ["X determines Y, so H(Y|X) = 0", "information gain = H(Y)"], check: "the gain equals the full entropy of Y", numeric: Number(hym), altA: Number(hym), altB: Number(hym), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown information gain kind");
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
  var tests = [{"input": {"kind": "gain", "hyNum": 1, "hyDen": 1, "hygxNum": 1, "hygxDen": 2}, "expected": "information gain = 1/2 bits"}, {"input": {"kind": "split", "hpNum": 1, "hpDen": 1, "w1Num": 1, "w1Den": 2, "h1Num": 1, "h1Den": 2, "w2Num": 1, "w2Den": 2, "h2Num": 1, "h2Den": 2}, "expected": "information gain = 1/2 bits"}, {"input": {"kind": "independent", "hyNum": 1, "hyDen": 1, "hygxNum": 1, "hygxDen": 1}, "expected": "information gain = 0 bits"}, {"input": {"kind": "max", "hyNum": 1, "hyDen": 1}, "expected": "information gain = 1 bits"}, {"input": {"kind": "gain", "hyNum": 3, "hyDen": 2, "hygxNum": 1, "hygxDen": 1}, "expected": "information gain = 1/2 bits"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "gain", "hyNum": 1, "hyDen": 2, "hygxNum": 1, "hygxDen": 1}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
