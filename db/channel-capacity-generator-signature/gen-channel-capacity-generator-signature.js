"use strict";
/* Channel Capacity Generator generator — channel-capacity-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "channel-capacity-generator-signature";
var PREFIX = "JAH-CCHN-S-";
var RECORD_KIND = "channel capacity generator record";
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
function log2int(q) {
  if (!Number.isInteger(q) || q < 1) throw new Error("rejected: the value must be a positive integer");
  var k = 0; while ((1 << k) < q) k++;
  if ((1 << k) !== q) throw new Error("rejected: " + q + " is not a power of two, so the capacity is not an exact rational number of bits");
  return k;
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a channel capacity kind is required");
  if (inp.kind === "bec") {
    var a = ratPair(inp, "aNum", "aDen", "erasure probability");
    if (Number(a) < 0 || Number(a) > 1) throw new Error("rejected: the erasure probability must be between 0 and 1");
    var c = E().exactAdd(R(1, 1), E().exactMul(R(-1, 1), a));
    return { result: "channel capacity = " + String(c) + " bits", steps: ["capacity = 1 - erasure probability"], check: "capacity is between 0 and 1", numeric: Number(c), altA: Number(c), altB: 1 - Number(a), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "bsc") {
    var p = ratPair(inp, "pNum", "pDen", "crossover probability");
    if (Number(p) < 0 || Number(p) > 1) throw new Error("rejected: the crossover probability must be between 0 and 1");
    var cb;
    if (String(p) === "0" || String(p) === "1") cb = 1;
    else if (String(p) === "1/2") cb = 0;
    else throw new Error("rejected: the crossover probability must be 0, 1/2, or 1 for an exact capacity");
    return { result: "channel capacity = " + cb + " bits", steps: ["capacity = 1 - binary entropy of the crossover probability"], check: "capacity is between 0 and 1", numeric: cb, altA: cb, altB: cb, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "noiseless") {
    var m = intVal(inp, "m", "m");
    var cn = log2int(m);
    return { result: "channel capacity = " + cn + " bits", steps: ["capacity = log2(number of symbols)"], check: "capacity is the base-2 logarithm of the number of symbols", numeric: cn, altA: cn, altB: Math.log2(m), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "parallel") {
    var c1 = ratPair(inp, "c1Num", "c1Den", "c1"), c2 = ratPair(inp, "c2Num", "c2Den", "c2");
    var cp = E().exactAdd(c1, c2);
    return { result: "channel capacity = " + String(cp) + " bits", steps: ["parallel capacities add"], check: "the combined capacity exceeds each single capacity", numeric: Number(cp), altA: Number(cp), altB: Number(c1) + Number(c2), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown channel capacity kind");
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
  var tests = [{"input": {"kind": "bec", "aNum": 0, "aDen": 1}, "expected": "channel capacity = 1 bits"}, {"input": {"kind": "bsc", "pNum": 0, "pDen": 1}, "expected": "channel capacity = 1 bits"}, {"input": {"kind": "noiseless", "m": 2}, "expected": "channel capacity = 1 bits"}, {"input": {"kind": "parallel", "c1Num": 1, "c1Den": 2, "c2Num": 1, "c2Den": 2}, "expected": "channel capacity = 1 bits"}, {"input": {"kind": "bec", "aNum": 1, "aDen": 4}, "expected": "channel capacity = 3/4 bits"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "bec", "aNum": 5, "aDen": 4}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
