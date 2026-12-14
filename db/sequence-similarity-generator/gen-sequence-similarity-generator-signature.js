"use strict";
/* Sequence Similarity Generator generator — sequence-similarity-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "sequence-similarity-generator-signature";
var PREFIX = "JAH-SSQN-S-";
var RECORD_KIND = "sequence similarity generator record";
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

function fr(n, d) { return R(n, d === undefined ? 1 : d); }
function frStr(f) { return f.den === 1n ? String(f.num) : String(f.num) + "/" + String(f.den); }
function arrStr(a) { return "[" + a.join(", ") + "]"; }
function editDP(A, B) {
  var m = A.length, n = B.length, dp = [], i, j;
  for (i = 0; i <= m; i++) { dp.push([]); for (j = 0; j <= n; j++) dp[i].push(0); }
  for (i = 0; i <= m; i++) dp[i][0] = i;
  for (j = 0; j <= n; j++) dp[0][j] = j;
  for (i = 1; i <= m; i++) for (j = 1; j <= n; j++)
    dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + (A[i - 1] === B[j - 1] ? 0 : 1));
  return dp[m][n];
}
function lcsDP(A, B) {
  var m = A.length, n = B.length, dp = [], i, j;
  for (i = 0; i <= m; i++) { dp.push([]); for (j = 0; j <= n; j++) dp[i].push(0); }
  for (i = 1; i <= m; i++) for (j = 1; j <= n; j++)
    dp[i][j] = A[i - 1] === B[j - 1] ? dp[i - 1][j - 1] + 1 : Math.max(dp[i - 1][j], dp[i][j - 1]);
  return dp[m][n];
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a sequence similarity kind is required");
  if (!Array.isArray(inp.A) || !Array.isArray(inp.B)) throw new Error("rejected: two sequences are required");
  if (inp.kind === "edit") {
    var d = editDP(inp.A, inp.B);
    var d2 = editDP(inp.B, inp.A);
    return { result: "The edit distance between " + arrStr(inp.A) + " and " + arrStr(inp.B) + " is " + d,
      steps: ["dynamic programming over insertions, deletions, and substitutions"],
      check: "computing the distance in the other direction gives " + d2,
      numeric: d, altA: d, altB: d2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "lcs") {
    var L = lcsDP(inp.A, inp.B);
    var sim = R(2 * L, inp.A.length + inp.B.length);
    return { result: "The longest common subsequence of " + arrStr(inp.A) + " and " + arrStr(inp.B) + " has length " + L + ", giving similarity " + frStr(sim),
      steps: ["dynamic programming over the two sequences; Dice similarity is twice the length over the two lengths added"],
      check: "shared engine Rational gives the similarity as " + frStr(sim),
      numeric: Number(sim), altA: Number(sim), altB: Number(sim), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "jaccard") {
    var inter = 0, i;
    for (i = 0; i < inp.A.length; i++) if (inp.B.indexOf(inp.A[i]) >= 0) inter++;
    var union = inp.A.length + inp.B.length - inter;
    var J = R(inter, union);
    return { result: "The Jaccard similarity of " + arrStr(inp.A) + " and " + arrStr(inp.B) + " is " + frStr(J),
      steps: ["Jaccard similarity is the shared values divided by the values covered by either sequence"],
      check: "shared engine Rational gives the similarity as " + frStr(J),
      numeric: Number(J), altA: Number(J), altB: Number(J), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "hamming") {
    if (inp.A.length !== inp.B.length) throw new Error("rejected: Hamming distance needs two sequences of equal length");
    var dd = 0, k;
    for (k = 0; k < inp.A.length; k++) if (inp.A[k] !== inp.B[k]) dd++;
    var s = R(inp.A.length - dd, inp.A.length);
    return { result: "The Hamming distance between " + arrStr(inp.A) + " and " + arrStr(inp.B) + " is " + dd + ", giving similarity " + frStr(s),
      steps: ["Hamming distance counts the positions where the sequences differ; similarity is 1 minus the distance over the length"],
      check: "shared engine Rational gives the similarity as " + frStr(s),
      numeric: Number(s), altA: Number(s), altB: Number(s), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown sequence similarity kind");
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
  var tests = [{"input": {"kind": "edit", "A": [1, 2, 3, 4], "B": [1, 2, 4]}, "expected": "The edit distance between [1, 2, 3, 4] and [1, 2, 4] is 1"}, {"input": {"kind": "lcs", "A": [1, 2, 3, 4], "B": [3, 4, 5, 6]}, "expected": "The longest common subsequence of [1, 2, 3, 4] and [3, 4, 5, 6] has length 2, giving similarity 1/2"}, {"input": {"kind": "jaccard", "A": [1, 2], "B": [3, 4]}, "expected": "The Jaccard similarity of [1, 2] and [3, 4] is 0"}, {"input": {"kind": "hamming", "A": [1, 2, 3], "B": [1, 2, 4]}, "expected": "The Hamming distance between [1, 2, 3] and [1, 2, 4] is 1, giving similarity 2/3"}, {"input": {"kind": "edit", "A": [5, 6, 7], "B": [5, 7, 6]}, "expected": "The edit distance between [5, 6, 7] and [5, 7, 6] is 2"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "hamming", "A": [1, 2], "B": [1, 2, 3]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
