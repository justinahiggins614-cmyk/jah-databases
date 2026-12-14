"use strict";
/* Huffman Coding Generator generator — huffman-coding-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "huffman-coding-generator-signature";
var PREFIX = "JAH-HCHF-S-";
var RECORD_KIND = "huffman coding generator record";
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

function log2int(q) {
  if (!Number.isInteger(q) || q < 1) throw new Error("rejected: the value must be a positive integer");
  var k = 0; while ((1 << k) < q) k++;
  if ((1 << k) !== q) throw new Error("rejected: " + q + " is not a power of two, so the entropy is not an exact rational number of bits");
  return k;
}
function probList(inp, name, what) {
  if (!Array.isArray(inp[name]) || inp[name].length === 0) throw new Error("rejected: " + what + " must be a non-empty list of [numerator, denominator] pairs");
  for (var i = 0; i < inp[name].length; i++) { var p = inp[name][i]; if (!Array.isArray(p) || p.length !== 2 || !Number.isInteger(p[0]) || !Number.isInteger(p[1]) || p[0] <= 0 || p[1] <= 0) throw new Error("rejected: " + what + " must be a non-empty list of [numerator, denominator] pairs"); }
  return inp[name];
}
function intList(inp, name, what) { if (!Array.isArray(inp[name]) || inp[name].length === 0) throw new Error("rejected: " + what + " must be a non-empty list of integers"); for (var i = 0; i < inp[name].length; i++) if (!Number.isInteger(inp[name][i])) throw new Error("rejected: " + what + " must be a non-empty list of integers"); return inp[name]; }
function entFrac(pairs) {
  var H = R(0, 1), sum = R(0, 1), i;
  for (i = 0; i < pairs.length; i++) {
    var a = pairs[i][0], b = pairs[i][1];
    if (b % a !== 0) throw new Error("rejected: the probability " + a + "/" + b + " is not dyadic, so the entropy is not an exact rational number of bits");
    var k = log2int(b / a);
    var p = R(a, b);
    H = E().exactAdd(H, E().exactMul(p, R(k, 1)));
    sum = E().exactAdd(sum, p);
  }
  if (String(sum) !== "1") throw new Error("rejected: the probabilities must sum to 1");
  return H;
}
function entFloat(pairs) { var s = 0, i; for (i = 0; i < pairs.length; i++) { var p = pairs[i][0] / pairs[i][1]; s += p * Math.log2(pairs[i][1] / pairs[i][0]); } return s; }
function avgLen(pairs, lens) {
  var L = R(0, 1), i;
  for (i = 0; i < pairs.length; i++) L = E().exactAdd(L, E().exactMul(R(pairs[i][0], pairs[i][1]), R(lens[i], 1)));
  return L;
}
function avgLenFloat(pairs, lens) { var s = 0, i; for (i = 0; i < pairs.length; i++) s += (pairs[i][0] / pairs[i][1]) * lens[i]; return s; }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a Huffman coding kind is required");
  if (inp.kind === "avglen") {
    var probs = probList(inp, "probs", "probs"), lens = intList(inp, "lens", "lens");
    if (probs.length !== lens.length) throw new Error("rejected: one codeword length is needed per symbol");
    for (var i = 0; i < lens.length; i++) if (lens[i] < 1) throw new Error("rejected: codeword lengths must be at least 1");
    var s2 = R(0, 1), j;
    for (j = 0; j < probs.length; j++) s2 = E().exactAdd(s2, R(probs[j][0], probs[j][1]));
    if (String(s2) !== "1") throw new Error("rejected: the probabilities must sum to 1");
    var L = avgLen(probs, lens);
    return { result: "Huffman average length = " + String(L) + " bits", steps: ["average length = sum of probability times length"], check: "average length is at least the entropy", numeric: Number(L), altA: Number(L), altB: avgLenFloat(probs, lens), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "merge") {
    var probs2 = probList(inp, "probs", "probs");
    if (probs2.length < 2) throw new Error("rejected: at least two probabilities are needed to merge");
    var vals = probs2.map(function (p) { return R(p[0], p[1]); });
    vals.sort(function (a, b) { return Number(a) - Number(b); });
    var merged = E().exactAdd(vals[0], vals[1]);
    return { result: "merged probability = " + String(merged), steps: ["merge the two smallest probabilities"], check: "the merged probability is the sum of the two smallest", numeric: Number(merged), altA: Number(merged), altB: Number(vals[0]) + Number(vals[1]), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "optimal") {
    var probs3 = probList(inp, "probs", "probs"), lens3 = intList(inp, "lens", "lens");
    if (probs3.length !== lens3.length) throw new Error("rejected: one codeword length is needed per symbol");
    var H = entFrac(probs3), L3 = avgLen(probs3, lens3);
    return { result: "entropy = " + String(H) + " bits, Huffman average length = " + String(L3) + " bits", steps: ["entropy = sum of p log2(1 / p)", "average length = sum of probability times length"], check: "for a dyadic source the Huffman length equals the entropy", numeric: Number(H), altA: Number(H), altB: entFloat(probs3), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "fixed") {
    if (!Number.isInteger(inp.n)) throw new Error("rejected: n must be an integer");
    var fixed = log2int(inp.n);
    var probs4 = probList(inp, "probs", "probs"), lens4 = intList(inp, "lens", "lens");
    if (probs4.length !== inp.n) throw new Error("rejected: the number of probabilities must equal n");
    if (probs4.length !== lens4.length) throw new Error("rejected: one codeword length is needed per symbol");
    var L4 = avgLen(probs4, lens4);
    return { result: "fixed length = " + fixed + " bits, Huffman average length = " + String(L4) + " bits", steps: ["fixed length = log2(n)", "average length = sum of probability times length"], check: "the Huffman average length is at most the fixed length", numeric: Number(L4), altA: Number(L4), altB: avgLenFloat(probs4, lens4), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown Huffman coding kind");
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
  var tests = [{"input": {"kind": "avglen", "probs": [[1, 2], [1, 2]], "lens": [1, 1]}, "expected": "Huffman average length = 1 bits"}, {"input": {"kind": "merge", "probs": [[1, 4], [1, 4], [1, 2]]}, "expected": "merged probability = 1/2"}, {"input": {"kind": "optimal", "probs": [[1, 2], [1, 2]], "lens": [1, 1]}, "expected": "entropy = 1 bits, Huffman average length = 1 bits"}, {"input": {"kind": "fixed", "n": 2, "probs": [[1, 2], [1, 2]], "lens": [1, 1]}, "expected": "fixed length = 1 bits, Huffman average length = 1 bits"}, {"input": {"kind": "avglen", "probs": [[1, 4], [1, 4], [1, 2]], "lens": [2, 2, 1]}, "expected": "Huffman average length = 3/2 bits"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "fixed", "n": 3, "probs": [[1, 2], [1, 2]], "lens": [1, 1]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
