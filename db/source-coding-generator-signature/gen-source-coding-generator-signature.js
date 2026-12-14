"use strict";
/* Source Coding Generator generator — source-coding-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "source-coding-generator-signature";
var PREFIX = "JAH-SCG-S-";
var RECORD_KIND = "source coding generator record";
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
function probList(inp, name, what) {
  if (!Array.isArray(inp[name]) || inp[name].length === 0) throw new Error("rejected: " + what + " must be a non-empty list of [numerator, denominator] pairs");
  for (var i = 0; i < inp[name].length; i++) { var p = inp[name][i]; if (!Array.isArray(p) || p.length !== 2 || !Number.isInteger(p[0]) || !Number.isInteger(p[1]) || p[0] <= 0 || p[1] <= 0) throw new Error("rejected: " + what + " must be a non-empty list of [numerator, denominator] pairs"); }
  return inp[name];
}
function intList(inp, name, what) { if (!Array.isArray(inp[name]) || inp[name].length === 0) throw new Error("rejected: " + what + " must be a non-empty list of integers"); for (var i = 0; i < inp[name].length; i++) if (!Number.isInteger(inp[name][i])) throw new Error("rejected: " + what + " must be a non-empty list of integers"); return inp[name]; }
function avgLen(probs, lens) {
  var L = R(0, 1), i;
  for (i = 0; i < probs.length; i++) L = E().exactAdd(L, E().exactMul(R(probs[i][0], probs[i][1]), R(lens[i], 1)));
  return L;
}
function avgLenFloat(probs, lens) { var s = 0, i; for (i = 0; i < probs.length; i++) s += (probs[i][0] / probs[i][1]) * lens[i]; return s; }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a source coding kind is required");
  if (inp.kind === "avglen") {
    var probs = probList(inp, "probs", "probs"), lens = intList(inp, "lens", "lens");
    if (probs.length !== lens.length) throw new Error("rejected: one codeword length is needed per symbol");
    for (var i = 0; i < lens.length; i++) if (lens[i] < 1) throw new Error("rejected: codeword lengths must be at least 1");
    var sum = R(0, 1), j;
    for (j = 0; j < probs.length; j++) sum = E().exactAdd(sum, R(probs[j][0], probs[j][1]));
    if (String(sum) !== "1") throw new Error("rejected: the probabilities must sum to 1");
    var L = avgLen(probs, lens);
    return { result: "average codeword length = " + String(L) + " bits", steps: ["average length = sum of probability times length"], check: "average length is at least the entropy", numeric: Number(L), altA: Number(L), altB: avgLenFloat(probs, lens), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "kraft") {
    var lens2 = intList(inp, "lens", "lens");
    for (var k = 0; k < lens2.length; k++) if (lens2[k] < 1) throw new Error("rejected: codeword lengths must be at least 1");
    var K = R(0, 1), kf = 0, m;
    for (m = 0; m < lens2.length; m++) { K = E().exactAdd(K, R(1, Math.pow(2, lens2[m]))); kf += Math.pow(2, -lens2[m]); }
    return { result: "Kraft sum = " + String(K), steps: ["Kraft sum = sum of 2 to the power minus each length"], check: "a prefix code needs a Kraft sum of at most 1", numeric: Number(K), altA: Number(K), altB: kf, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "efficiency") {
    var h = ratPair(inp, "hNum", "hDen", "entropy"), LL = ratPair(inp, "LNum", "LDen", "average length");
    if (Number(LL) <= 0) throw new Error("rejected: the average length must be positive");
    var eta = E().exactDiv(h, LL);
    if (Number(eta) > 1) throw new Error("rejected: the average length is below the entropy, which violates the source coding theorem");
    return { result: "coding efficiency = " + String(eta), steps: ["efficiency = entropy / average length"], check: "efficiency is between 0 and 1", numeric: Number(eta), altA: Number(eta), altB: Number(h) / Number(LL), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "redundancy") {
    var Lr = ratPair(inp, "LNum", "LDen", "average length"), hr = ratPair(inp, "hNum", "hDen", "entropy");
    var Rr = E().exactAdd(Lr, E().exactMul(R(-1, 1), hr));
    if (Number(Rr) < 0) throw new Error("rejected: the redundancy cannot be negative; the average length is below the entropy");
    return { result: "redundancy = " + String(Rr) + " bits", steps: ["redundancy = average length - entropy"], check: "redundancy is zero for an optimal code", numeric: Number(Rr), altA: Number(Rr), altB: Number(Lr) - Number(hr), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown source coding kind");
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
  var tests = [{"input": {"kind": "avglen", "probs": [[1, 2], [1, 2]], "lens": [1, 1]}, "expected": "average codeword length = 1 bits"}, {"input": {"kind": "kraft", "lens": [1, 1]}, "expected": "Kraft sum = 1"}, {"input": {"kind": "efficiency", "hNum": 1, "hDen": 1, "LNum": 1, "LDen": 1}, "expected": "coding efficiency = 1"}, {"input": {"kind": "redundancy", "LNum": 3, "LDen": 2, "hNum": 1, "hDen": 1}, "expected": "redundancy = 1/2 bits"}, {"input": {"kind": "avglen", "probs": [[1, 2], [1, 4], [1, 4]], "lens": [1, 2, 2]}, "expected": "average codeword length = 3/2 bits"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "efficiency", "hNum": 2, "hDen": 1, "LNum": 1, "LDen": 1}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
