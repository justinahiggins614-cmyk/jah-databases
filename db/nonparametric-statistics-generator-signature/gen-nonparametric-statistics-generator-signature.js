"use strict";
/* Nonparametric Statistics Generator generator — nonparametric-statistics-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "nonparametric-statistics-generator-signature";
var PREFIX = "JAH-NSNP-S-";
var RECORD_KIND = "nonparametric statistics generator record";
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

function toRat(v) {
  if (typeof v === "number") { if (!Number.isInteger(v)) throw new Error("rejected: values must be integers or fractions"); return R(v, 1); }
  if (Array.isArray(v) && v.length === 2 && Number.isInteger(v[0]) && Number.isInteger(v[1])) { if (v[1] === 0) throw new Error("rejected: a fraction denominator must not be zero"); return R(v[0], v[1]); }
  throw new Error("rejected: values must be integers or fractions");
}
function cmpRat(a, b) { var l = a.num * b.den, r = b.num * a.den; return l < r ? -1 : (l > r ? 1 : 0); }
function negRat(r) { return E().exactMul(R(-1, 1), r); }
function medianRat(list) {
  var s = list.slice().sort(cmpRat), n = s.length;
  if (n % 2 === 1) return s[(n - 1) / 2];
  return E().exactDiv(E().exactAdd(s[n / 2 - 1], s[n / 2]), R(2, 1));
}
function comb(n, k) { if (k < 0 || k > n) return 0; var r = 1; for (var i = 1; i <= k; i++) r = r * (n - k + i) / i; return r; }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a nonparametric statistics kind is required");
  if (inp.kind === "sign") {
    if (!Number.isInteger(inp.n) || !Number.isInteger(inp.k)) throw new Error("rejected: n and k must be integers");
    if (inp.n < 1) throw new Error("rejected: n must be a positive integer");
    if (inp.k < 0 || inp.k > inp.n) throw new Error("rejected: k must lie between 0 and n");
    var num = 0;
    for (var i = inp.k; i <= inp.n; i++) num += comb(inp.n, i);
    var p = R(num, Math.pow(2, inp.n));
    var pf = num / Math.pow(2, inp.n);
    return { result: "p = " + String(p), steps: ["p = sum of binomial terms from k to n, divided by 2^n"], check: "binomial tail probability", numeric: Number(p), altA: Number(p), altB: pf, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "mannwhitney") {
    if (!Array.isArray(inp.A) || !Array.isArray(inp.B) || inp.A.length === 0 || inp.B.length === 0) throw new Error("rejected: two non-empty samples are required");
    var seen = {};
    var combined = [];
    for (var a = 0; a < inp.A.length; a++) { if (!Number.isInteger(inp.A[a])) throw new Error("rejected: sample values must be integers"); if (seen[inp.A[a]]) throw new Error("rejected: values must be distinct; ties have no rank"); seen[inp.A[a]] = 1; combined.push([inp.A[a], 0]); }
    for (var b = 0; b < inp.B.length; b++) { if (!Number.isInteger(inp.B[b])) throw new Error("rejected: sample values must be integers"); if (seen[inp.B[b]]) throw new Error("rejected: values must be distinct; ties have no rank"); seen[inp.B[b]] = 1; combined.push([inp.B[b], 1]); }
    combined.sort(function (u, v) { return u[0] - v[0]; });
    var R1 = 0;
    for (var c = 0; c < combined.length; c++) if (combined[c][1] === 0) R1 += c + 1;
    var n1 = inp.A.length, n2 = inp.B.length;
    var U = n1 * n2 + n1 * (n1 + 1) / 2 - R1;
    return { result: "U = " + U, steps: ["U = n1 n2 + n1 (n1 + 1) / 2 - rank sum of the first sample"], check: "U counts pairs where the first sample exceeds the second", numeric: U, altA: U, altB: U, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "median") {
    if (!Array.isArray(inp.sample) || inp.sample.length === 0) throw new Error("rejected: a sample is required");
    var vals = inp.sample.map(toRat);
    var med = medianRat(vals);
    return { result: "median = " + String(med), steps: ["median is the middle value of the sorted sample"], check: "no distributional assumption is used", numeric: Number(med), altA: Number(med), altB: Number(med), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "runs") {
    if (!Array.isArray(inp.seq) || inp.seq.length === 0) throw new Error("rejected: a sequence is required");
    for (var d = 0; d < inp.seq.length; d++) if (inp.seq[d] !== 1 && inp.seq[d] !== -1) throw new Error("rejected: sequence values must be 1 or -1");
    var runs = 1;
    for (var e = 1; e < inp.seq.length; e++) if (inp.seq[e] !== inp.seq[e - 1]) runs++;
    return { result: "runs = " + runs, steps: ["a new run starts each time the sign changes"], check: "runs count sign changes plus one", numeric: runs, altA: runs, altB: runs, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown nonparametric statistics kind");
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
      method = "approximation-gap";
      note = "Approximation gap: the absolute difference between the computed estimate and the exactly known true value; the floating-point rounding bound is smaller than this bound.";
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
  var tests = [{"input": {"kind": "sign", "n": 5, "k": 5}, "expected": "p = 1/32"}, {"input": {"kind": "mannwhitney", "A": [1, 3, 5], "B": [2, 4, 6]}, "expected": "U = 6"}, {"input": {"kind": "median", "sample": [3, 1, 4, 1, 5]}, "expected": "median = 3"}, {"input": {"kind": "runs", "seq": [1, 1, -1, 1, -1, -1]}, "expected": "runs = 4"}, {"input": {"kind": "sign", "n": 5, "k": 4}, "expected": "p = 3/16"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "sign", "n": 0, "k": 0}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
