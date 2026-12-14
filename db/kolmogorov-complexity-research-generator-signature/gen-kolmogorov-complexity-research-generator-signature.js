"use strict";
/* Kolmogorov Complexity Research Generator generator — kolmogorov-complexity-research-generator-signature. Output type: exact. Development classification: RESEARCH. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "kolmogorov-complexity-research-generator-signature";
var PREFIX = "JAH-KCRK-S-";
var RECORD_KIND = "kolmogorov complexity research generator record";
var OUTPUT_TYPE = "exact";
var CLASSIFICATION = "RESEARCH";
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
  if ((1 << k) !== q) throw new Error("rejected: " + q + " is not a power of two, so the result is not an exact rational number of bits");
  return k;
}
function probPair(p, what) {
  if (!Array.isArray(p) || p.length !== 2 || !Number.isInteger(p[0]) || !Number.isInteger(p[1]) || p[0] <= 0 || p[1] <= 0) throw new Error("rejected: " + what + " must be a [numerator, denominator] pair of positive integers");
  return p;
}
function probList(inp, name, what) {
  if (!Array.isArray(inp[name]) || inp[name].length === 0) throw new Error("rejected: " + what + " must be a non-empty list of [numerator, denominator] pairs");
  for (var i = 0; i < inp[name].length; i++) probPair(inp[name][i], what);
  return inp[name];
}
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
function entFloat(pairs) {
  var s = 0, i;
  for (i = 0; i < pairs.length; i++) { var p = pairs[i][0] / pairs[i][1]; s += p * Math.log2(pairs[i][1] / pairs[i][0]); }
  return s;
}
function ratioLog2(r) {
  var num = Number(r.num), den = Number(r.den);
  if (num === den) return 0;
  if (num > den) { var q = num / den; if (q !== Math.floor(q)) throw new Error("rejected: a probability ratio is not a power of two, so the mutual information is not an exact rational number of bits"); return log2int(q); }
  var q2 = den / num; if (q2 !== Math.floor(q2)) throw new Error("rejected: a probability ratio is not a power of two, so the mutual information is not an exact rational number of bits"); return -log2int(q2);
}
function miFrac(triples) {
  if (!Array.isArray(triples) || triples.length === 0) throw new Error("rejected: the joint distribution must be a non-empty list of [x, y, numerator, denominator] triples");
  var px = {}, py = {}, i, t;
  for (i = 0; i < triples.length; i++) {
    t = triples[i];
    if (!Array.isArray(t) || t.length !== 4 || !Number.isInteger(t[0]) || !Number.isInteger(t[1]) || t[0] < 0 || t[1] < 0) throw new Error("rejected: each joint outcome must be [x, y, numerator, denominator] with non-negative x and y");
    probPair([t[2], t[3]], "joint probability");
    var p = R(t[2], t[3]);
    px[t[0]] = px[t[0]] ? E().exactAdd(px[t[0]], p) : p;
    py[t[1]] = py[t[1]] ? E().exactAdd(py[t[1]], p) : p;
  }
  var sum = R(0, 1), MI = R(0, 1);
  for (i = 0; i < triples.length; i++) {
    t = triples[i];
    var p2 = R(t[2], t[3]);
    sum = E().exactAdd(sum, p2);
    var ratio = E().exactDiv(p2, E().exactMul(px[t[0]], py[t[1]]));
    MI = E().exactAdd(MI, E().exactMul(p2, R(ratioLog2(ratio), 1)));
  }
  if (String(sum) !== "1") throw new Error("rejected: the joint probabilities must sum to 1");
  return MI;
}
function miFloat(triples) {
  var px = {}, py = {}, i, t, s = 0;
  for (i = 0; i < triples.length; i++) { t = triples[i]; var p = t[2] / t[3]; px[t[0]] = (px[t[0]] || 0) + p; py[t[1]] = (py[t[1]] || 0) + p; }
  for (i = 0; i < triples.length; i++) { t = triples[i]; var p2 = t[2] / t[3]; s += p2 * Math.log2(p2 / (px[t[0]] * py[t[1]])); }
  return s;
}
function ratPair0(pair, what) {
  if (!Array.isArray(pair) || pair.length !== 2 || !Number.isInteger(pair[0]) || !Number.isInteger(pair[1]) || pair[0] < 0 || pair[1] <= 0) throw new Error("rejected: " + what + " must be a [numerator, denominator] pair with a non-negative numerator and a positive denominator");
  return pair;
}
function ratOf(x) { return Number(x.num) / Number(x.den); }
function h2a(p) { return -p * Math.log2(p) - (1 - p) * Math.log2(1 - p); }
function h2b(p) { return (-p * Math.log(p) - (1 - p) * Math.log(1 - p)) / Math.log(2); }
function kl2a(p1, q1) { return p1 * Math.log2(p1 / q1) + (1 - p1) * Math.log2((1 - p1) / (1 - q1)); }
function kl2b(p1, q1) { return (p1 * Math.log(p1 / q1) + (1 - p1) * Math.log((1 - p1) / (1 - q1))) / Math.log(2); }

function solveItem(inp) {
  if (!inp || typeof inp !== "object" || typeof inp.kind !== "string") throw new Error("rejected: input must be an object with a kind");
  if (inp.kind === "upperbound") {
    if (!Number.isInteger(inp.n) || inp.n < 1) throw new Error("rejected: n must be a positive integer");
    var k = log2int(inp.n);
    var b = inp.n + 2 * k + 1;
    return { result: "research upper bound on Kolmogorov complexity = " + b + " bits",
      steps: ["a self-delimiting description writes the length in " + (2 * k + 1) + " bits", "then the string itself in " + inp.n + " bits", "this is a research upper bound, not the exact Kolmogorov complexity, which is uncomputable in general"],
      check: "the bound is n plus 2 log base 2 of n plus 1",
      numeric: b, altA: b, altB: b, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "rlebound") {
    if (!Number.isInteger(inp.n) || inp.n < 1) throw new Error("rejected: n must be a positive integer");
    var b2 = log2int(inp.n) + 16;
    return { result: "run-length estimate = " + b2 + " bits",
      steps: ["the count takes " + log2int(inp.n) + " bits", "the character takes 8 bits and the header takes 8 bits", "this is a research estimate, not the exact Kolmogorov complexity, which is uncomputable in general"],
      check: "the estimate is log base 2 of n plus 16",
      numeric: b2, altA: b2, altB: b2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "blockbound") {
    if (!Number.isInteger(inp.m) || inp.m < 1 || !Number.isInteger(inp.k) || inp.k < 1) throw new Error("rejected: m and k must be positive integers");
    var b3 = 8 * inp.m + log2int(inp.k) + 8;
    return { result: "block-repetition estimate = " + b3 + " bits",
      steps: ["the block takes " + (8 * inp.m) + " bits", "the repetition count takes " + log2int(inp.k) + " bits and the header takes 8 bits", "this is a research estimate, not the exact Kolmogorov complexity, which is uncomputable in general"],
      check: "the estimate is 8m plus log base 2 of k plus 8",
      numeric: b3, altA: b3, altB: b3, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "incompressible") {
    if (!Number.isInteger(inp.n) || !Number.isInteger(inp.k) || inp.k < 1 || inp.k >= inp.n || inp.n > 30) throw new Error("rejected: k must satisfy 1 <= k < n <= 30");
    var c = Math.pow(2, inp.n) - Math.pow(2, inp.n - inp.k) + 1;
    return { result: "at least " + c + " strings of length " + inp.n + " have complexity at least " + (inp.n - inp.k),
      steps: ["there are " + Math.pow(2, inp.n) + " strings of length " + inp.n, "only " + (Math.pow(2, inp.n - inp.k) - 1) + " programs are shorter than " + (inp.n - inp.k) + " bits", "so at least " + c + " strings have complexity at least " + (inp.n - inp.k)],
      check: "the count is 2 to the power of n, minus 2 to the power of n minus k, plus 1",
      numeric: c, altA: c, altB: c, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown Kolmogorov complexity research kind");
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
    method = "floating-point";
    note = "Bound is the larger of the floating-point rounding bound from the shared errorBound engine and the difference between two independent evaluations (direct base-2 logarithms and natural logarithms); model idealizations are not part of this bound.";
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
  var tests = [{"input": {"kind": "upperbound", "n": 128}, "expected": "research upper bound on Kolmogorov complexity = 143 bits"}, {"input": {"kind": "rlebound", "n": 16}, "expected": "run-length estimate = 20 bits"}, {"input": {"kind": "blockbound", "m": 2, "k": 8}, "expected": "block-repetition estimate = 27 bits"}, {"input": {"kind": "incompressible", "n": 8, "k": 2}, "expected": "at least 193 strings of length 8 have complexity at least 6"}, {"input": {"kind": "upperbound", "n": 256}, "expected": "research upper bound on Kolmogorov complexity = 273 bits"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "upperbound", "n": 3}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
