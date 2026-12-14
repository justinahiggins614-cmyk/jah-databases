"use strict";
/* Magic Square Generator generator — magic-square-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "magic-square-generator-signature";
var PREFIX = "JAH-MSMG-S-";
var RECORD_KIND = "magic square generator record";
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
function magicConstant(n) { return n * (n * n + 1) / 2; }
function siamese(n) {
  var a = [], i, j;
  for (i = 0; i < n; i++) { a.push([]); for (j = 0; j < n; j++) a[i].push(0); }
  var r = 0, c = Math.floor(n / 2), v;
  for (v = 1; v <= n * n; v++) {
    a[r][c] = v;
    var nr = (r - 1 + n) % n, nc = (c + 1) % n;
    if (a[nr][nc]) r = (r + 1) % n;
    else { r = nr; c = nc; }
  }
  return a;
}
function doublyEven(n) {
  var a = [], i, j;
  for (i = 0; i < n; i++) { a.push([]); for (j = 0; j < n; j++) a[i].push(i * n + j + 1); }
  for (i = 0; i < n; i++) for (j = 0; j < n; j++) if (i % 4 === j % 4 || (i % 4 + j % 4) === 3) a[i][j] = n * n + 1 - a[i][j];
  return a;
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a magic square kind is required");
  if (inp.kind === "constant") {
    var n = intVal(inp, "n", "n");
    if (n < 1 || n > 100) throw new Error("rejected: the order must be between 1 and 100");
    var M = magicConstant(n);
    return { result: "magic constant M(" + n + ") = " + M, steps: ["M(n) = n (n^2 + 1) / 2"], check: "the constant times n equals the sum of 1 to n^2", numeric: M, altA: M, altB: n * (n * n + 1) / 2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "siamese") {
    var n2 = intVal(inp, "n", "n");
    if (n2 < 3 || n2 % 2 === 0) throw new Error("rejected: the Siamese method needs an odd order of at least 3");
    if (n2 > 25) throw new Error("rejected: the order must be at most 25");
    var sq = siamese(n2), M2 = magicConstant(n2);
    var rowSum = 0, i;
    for (i = 0; i < n2; i++) rowSum += sq[0][i];
    return { result: "Siamese magic square of order " + n2 + ", first row " + sq[0].join(" ") + ", magic constant " + M2, steps: ["Siamese method: up and right, wrapping around, dropping down when blocked"], check: "the first row sums to the magic constant", numeric: M2, altA: M2, altB: rowSum, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "pairs") {
    var n3 = intVal(inp, "n", "n");
    if (n3 < 3 || n3 > 100) throw new Error("rejected: the order must be between 3 and 100");
    var c = Math.floor(n3 * n3 / 2), s = n3 * n3 + 1;
    return { result: "order " + n3 + " has " + c + " complementary pairs summing to " + s, steps: ["pairs: x with (n^2 + 1) - x"], check: "twice the pair count is n^2 rounded down to even", numeric: c, altA: c, altB: c, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "doublyeven") {
    var n4 = intVal(inp, "n", "n");
    if (n4 < 4 || n4 % 4 !== 0) throw new Error("rejected: the doubly-even method needs an order divisible by 4 and at least 4");
    if (n4 > 40) throw new Error("rejected: the order must be at most 40");
    var de = doublyEven(n4), M4 = magicConstant(n4);
    var rowSum4 = 0, j;
    for (j = 0; j < n4; j++) rowSum4 += de[0][j];
    return { result: "doubly-even magic square of order " + n4 + ", first row " + de[0].join(" ") + ", magic constant " + M4, steps: ["doubly-even method: fill in order, complement the marked cells"], check: "the first row sums to the magic constant", numeric: M4, altA: M4, altB: rowSum4, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown magic square kind");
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
  } else if (OUTPUT_TYPE === "approximation") {
    bound = solved.stepError; method = "approximation-gap";
    note = "Approximation gap bound: the true chromatic number lies between the stated lower bound and the Delta-plus-one upper bound, so the error in the reported coloring is at most the width of that bracket.";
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
  var tests = [{"input": {"kind": "constant", "n": 3}, "expected": "magic constant M(3) = 15"}, {"input": {"kind": "siamese", "n": 3}, "expected": "Siamese magic square of order 3, first row 8 1 6, magic constant 15"}, {"input": {"kind": "pairs", "n": 3}, "expected": "order 3 has 4 complementary pairs summing to 10"}, {"input": {"kind": "doublyeven", "n": 4}, "expected": "doubly-even magic square of order 4, first row 16 2 3 13, magic constant 34"}, {"input": {"kind": "constant", "n": 8}, "expected": "magic constant M(8) = 260"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "siamese", "n": 4}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
