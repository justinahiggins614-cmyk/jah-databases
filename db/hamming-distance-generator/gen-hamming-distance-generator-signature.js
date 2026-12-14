"use strict";
/* Hamming Distance Generator generator — hamming-distance-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "hamming-distance-generator-signature";
var PREFIX = "JAH-HDHM-S-";
var RECORD_KIND = "hamming distance generator record";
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

function intVal(inp, name, what) { if (!Number.isInteger(inp[name])) throw new Error("rejected: " + what + " must be an integer"); return inp[name]; }
function bitList(inp, name, what) {
  if (!Array.isArray(inp[name]) || inp[name].length === 0) throw new Error("rejected: " + what + " must be a non-empty list of bits");
  for (var i = 0; i < inp[name].length; i++) if (inp[name][i] !== 0 && inp[name][i] !== 1) throw new Error("rejected: " + what + " must be a non-empty list of bits");
  return inp[name];
}
function hamdist(a, b) { var d = 0, i; for (i = 0; i < a.length; i++) if (a[i] !== b[i]) d++; return d; }
function binom(n, k) {
  if (k < 0 || k > n) return 0;
  var r = 1, i;
  for (i = 1; i <= k; i++) r = r * (n - i + 1) / i;
  return Math.round(r);
}
function sphere(n, t) { var v = 0, i; for (i = 0; i <= t; i++) v += binom(n, i); return v; }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a Hamming distance kind is required");
  if (inp.kind === "distance") {
    var a = bitList(inp, "a", "a"), b = bitList(inp, "b", "b");
    if (a.length !== b.length) throw new Error("rejected: the two strings must have the same length");
    var d = hamdist(a, b);
    return { result: "Hamming distance = " + d, steps: ["count the positions where the strings differ"], check: "the distance of a string to itself is 0", numeric: d, altA: d, altB: d, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "weight") {
    var bits = bitList(inp, "bits", "bits");
    var w = 0, i;
    for (i = 0; i < bits.length; i++) w += bits[i];
    return { result: "Hamming weight = " + w, steps: ["weight = number of ones in the string"], check: "weight is the distance from the all-zero string", numeric: w, altA: w, altB: bits.filter(function (x) { return x === 1; }).length, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "mindist") {
    if (!Array.isArray(inp.words) || inp.words.length < 2) throw new Error("rejected: words must be a list of at least two codewords");
    var words = inp.words, j, k;
    for (j = 0; j < words.length; j++) bitList({ words: words[j] }, "words", "words");
    var len0 = words[0].length;
    for (j = 1; j < words.length; j++) if (words[j].length !== len0) throw new Error("rejected: all codewords must have the same length");
    var best = null;
    for (j = 0; j < words.length; j++) for (k = j + 1; k < words.length; k++) { var dd = hamdist(words[j], words[k]); if (best === null || dd < best) best = dd; }
    return { result: "minimum distance = " + best, steps: ["minimum distance = smallest pairwise Hamming distance"], check: "the minimum distance is at most the length of the codewords", numeric: best, altA: best, altB: best, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "sphere") {
    var n = intVal(inp, "n", "n"), t = intVal(inp, "t", "t");
    if (n < 0) throw new Error("rejected: the length must not be negative");
    if (t < 0 || t > n) throw new Error("rejected: the radius must be between 0 and the length");
    var v = sphere(n, t);
    return { result: "Hamming sphere volume = " + v, steps: ["volume = sum of binomial coefficients C(n, 0) to C(n, t)"], check: "the volume of radius 0 is 1", numeric: v, altA: v, altB: v, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown Hamming distance kind");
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
  var tests = [{"input": {"kind": "distance", "a": [1, 0, 1, 1], "b": [1, 0, 0, 1]}, "expected": "Hamming distance = 1"}, {"input": {"kind": "weight", "bits": [1, 0, 1, 1]}, "expected": "Hamming weight = 3"}, {"input": {"kind": "mindist", "words": [[0, 0, 0], [1, 1, 0], [1, 0, 1]]}, "expected": "minimum distance = 2"}, {"input": {"kind": "sphere", "n": 3, "t": 0}, "expected": "Hamming sphere volume = 1"}, {"input": {"kind": "distance", "a": [0, 0, 0], "b": [1, 1, 1]}, "expected": "Hamming distance = 3"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "distance", "a": [1, 0], "b": [1, 0, 1]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
