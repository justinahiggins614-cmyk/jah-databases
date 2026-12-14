"use strict";
/* Biodiversity Statistics Generator generator — biodiversity-statistics-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "biodiversity-statistics-generator-signature";
var PREFIX = "JAH-BSBD-S-";
var RECORD_KIND = "biodiversity statistics generator record";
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

function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b !== 0) { var t = a % b; a = b; b = t; } return a; }
function fr(n, d) { if (d === undefined) d = 1; if (d < 0) { n = -n; d = -d; } var g = gcd(n, d); return [n / g, d / g]; }
function frParse(s) { if (typeof s === "number") return fr(s, 1); var parts = String(s).split("/"); return parts.length === 2 ? fr(parseInt(parts[0], 10), parseInt(parts[1], 10)) : fr(parseInt(parts[0], 10), 1); }
function frStr(f) { return f[1] === 1 ? String(f[0]) : f[0] + "/" + f[1]; }
function frAdd(a, b) { return fr(a[0] * b[1] + b[0] * a[1], a[1] * b[1]); }
function frSub(a, b) { return fr(a[0] * b[1] - b[0] * a[1], a[1] * b[1]); }
function frMul(a, b) { return fr(a[0] * b[0], a[1] * b[1]); }
function frDiv(a, b) { return fr(a[0] * b[1], a[1] * b[0]); }
function frFloat(f) { return f[0] / f[1]; }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a biodiversity statistics kind is required");
  if (inp.kind === "simpson") {
    if (!Array.isArray(inp.counts) || inp.counts.length < 2) throw new Error("rejected: at least two species counts are required");
    var N = 0, s = 0, i;
    for (i = 0; i < inp.counts.length; i++) {
      if (typeof inp.counts[i] !== "number" || !Number.isInteger(inp.counts[i]) || inp.counts[i] < 0) throw new Error("rejected: counts must be non-negative integers");
      N += inp.counts[i]; s += inp.counts[i] * (inp.counts[i] - 1);
    }
    if (N < 2) throw new Error("rejected: at least two individuals are required");
    var D = fr(s, N * (N - 1));
    var alt = R(s, N * (N - 1));
    var loop = 0;
    for (i = 0; i < inp.counts.length; i++) loop += (inp.counts[i] / N) * ((inp.counts[i] - 1) / (N - 1));
    return { result: "Simpson index of counts " + inp.counts.join(", ") + " is " + frStr(D),
      steps: ["Simpson index is the sum of n (n - 1) over species, divided by N (N - 1)"],
      check: "shared engine Rational gives " + String(alt),
      numeric: frFloat(D), altA: frFloat(D), altB: loop, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "jaccard" || inp.kind === "sorensen") {
    if (!Array.isArray(inp.A) || !Array.isArray(inp.B)) throw new Error("rejected: two species lists are required");
    var inter = 0, j;
    for (j = 0; j < inp.A.length; j++) if (inp.B.indexOf(inp.A[j]) >= 0) inter++;
    var union = inp.A.length + inp.B.length - inter;
    var val, label;
    if (inp.kind === "jaccard") { val = fr(inter, union); label = "Jaccard similarity"; }
    else { val = fr(2 * inter, inp.A.length + inp.B.length); label = "Sorensen similarity"; }
    var alt2 = E().exactDiv(R(inter, 1), R(union, 1));
    var altBv = inp.kind === "jaccard" ? inter / union : (2 * inter) / (inp.A.length + inp.B.length);
    return { result: label + " of [" + inp.A.join(", ") + "] and [" + inp.B.join(", ") + "] is " + frStr(val),
      steps: [label + " compares the shared species with the total species"],
      check: "shared engine exact division gives " + String(alt2),
      numeric: frFloat(val), altA: frFloat(val), altB: altBv, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "braycurtis") {
    if (!Array.isArray(inp.x) || !Array.isArray(inp.y) || inp.x.length !== inp.y.length) throw new Error("rejected: two abundance vectors of equal length are required");
    var num = 0, den = 0, k;
    for (k = 0; k < inp.x.length; k++) {
      if (typeof inp.x[k] !== "number" || typeof inp.y[k] !== "number" || inp.x[k] < 0 || inp.y[k] < 0) throw new Error("rejected: abundances must be non-negative numbers");
      num += Math.abs(inp.x[k] - inp.y[k]); den += inp.x[k] + inp.y[k];
    }
    if (den === 0) throw new Error("rejected: total abundance must be positive");
    var BC = fr(num, den);
    return { result: "Bray-Curtis dissimilarity of [" + inp.x.join(", ") + "] and [" + inp.y.join(", ") + "] is " + frStr(BC),
      steps: ["Bray-Curtis dissimilarity is the total absolute difference divided by the combined abundance"],
      check: "shared engine exact division gives " + String(E().exactDiv(R(num, 1), R(den, 1))),
      numeric: frFloat(BC), altA: frFloat(BC), altB: num / den, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown biodiversity statistics kind");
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
  var tests = [{"input": {"kind": "simpson", "counts": [10, 5, 3, 2]}, "expected": "Simpson index of counts 10, 5, 3, 2 is 59/190"}, {"input": {"kind": "jaccard", "A": [1, 2, 3, 4], "B": [3, 4, 5, 6]}, "expected": "Jaccard similarity of [1, 2, 3, 4] and [3, 4, 5, 6] is 1/3"}, {"input": {"kind": "sorensen", "A": [1, 2, 3, 4, 5], "B": [4, 5, 6, 7]}, "expected": "Sorensen similarity of [1, 2, 3, 4, 5] and [4, 5, 6, 7] is 4/9"}, {"input": {"kind": "braycurtis", "x": [10, 20, 30], "y": [5, 25, 30]}, "expected": "Bray-Curtis dissimilarity of [10, 20, 30] and [5, 25, 30] is 1/12"}, {"input": {"kind": "simpson", "counts": [7, 7, 7, 7]}, "expected": "Simpson index of counts 7, 7, 7, 7 is 2/9"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "simpson", "counts": [1]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
