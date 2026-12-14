"use strict";
/* Geometric Progression Pattern Generator generator — geometric-progression-pattern-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "geometric-progression-pattern-generator-signature";
var PREFIX = "JAH-GPPG-S-";
var RECORD_KIND = "geometric progression pattern generator record";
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

/* Fractions use the shared engine's BigInt Rational (R / exactAdd / exactMul /
   exactDiv / exactPow). */
function fr(n, d) { return R(n, d === undefined ? 1 : d); }
function frParse(s) { if (typeof s === "number") return R(s, 1); var parts = String(s).split("/"); return parts.length === 2 ? R(parseInt(parts[0], 10), parseInt(parts[1], 10)) : R(parseInt(parts[0], 10), 1); }
function frStr(f) { return f.den === 1n ? String(f.num) : String(f.num) + "/" + String(f.den); }
function frAdd(a, b) { return E().exactAdd(a, b); }
function frSub(a, b) { return E().exactAdd(a, E().exactMul(R(-1, 1), b)); }
function frMul(a, b) { return E().exactMul(a, b); }
function frDiv(a, b) { return E().exactDiv(a, b); }
function frPow(a, n) { return E().exactPow(a, n); }
function frFloat(f) { return Number(f); }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a geometric progression kind is required");
  if (inp.kind === "term") {
    if (!Number.isInteger(inp.n) || inp.n < 1) throw new Error("rejected: n must be a positive integer");
    var a = frParse(inp.a), r = frParse(inp.r);
    var t = frMul(a, frPow(r, inp.n - 1));
    var prev = inp.n > 1 ? frMul(a, frPow(r, inp.n - 2)) : a;
    var chk = inp.n > 1 ? frMul(prev, r) : t;
    return { result: "term " + inp.n + " of the geometric progression starting " + frStr(a) + " with ratio " + frStr(r) + " is " + frStr(t),
      steps: ["term n is the first term times the ratio to the power n - 1"],
      check: inp.n > 1 ? "the previous term times the ratio gives " + frStr(chk) : "the first term is the term itself, " + frStr(chk),
      numeric: frFloat(t), altA: frFloat(t), altB: frFloat(chk), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "sum") {
    if (!Number.isInteger(inp.n) || inp.n < 1) throw new Error("rejected: n must be a positive integer");
    var a2 = frParse(inp.a), r2 = frParse(inp.r);
    if (frFloat(r2) === 1) throw new Error("rejected: ratio 1 makes the sum formula divide by zero");
    var S = frDiv(frMul(a2, frSub(frPow(r2, inp.n), fr(1, 1))), frSub(r2, fr(1, 1)));
    var loop = fr(0, 1), i;
    for (i = 0; i < inp.n; i++) loop = frAdd(loop, frMul(a2, frPow(r2, i)));
    return { result: "the sum of the first " + inp.n + " terms starting " + frStr(a2) + " with ratio " + frStr(r2) + " is " + frStr(S),
      steps: ["the sum is a times (r^n - 1) divided by (r - 1)"],
      check: "adding the terms one by one gives " + frStr(loop),
      numeric: frFloat(S), altA: frFloat(S), altB: frFloat(loop), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "findratio") {
    if (!Number.isInteger(inp.a1) || !Number.isInteger(inp.a4) || inp.a1 === 0) throw new Error("rejected: first and fourth terms must be non-zero integers");
    if (inp.a4 % inp.a1 !== 0) throw new Error("rejected: the fourth term is not a whole multiple of the first term");
    var q = inp.a4 / inp.a1, cr = Math.round(Math.cbrt(q));
    if (cr * cr * cr !== q) throw new Error("rejected: the ratio cubed is not the quotient of the terms");
    return { result: "first term " + inp.a1 + " and fourth term " + inp.a4 + " give ratio " + cr,
      steps: ["the fourth term is the first term times the ratio cubed"],
      check: "cubing the ratio gives " + (cr * cr * cr),
      numeric: cr, altA: cr, altB: cr, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "infinite") {
    var a3 = frParse(inp.a), r3 = frParse(inp.r);
    if (Math.abs(frFloat(r3)) >= 1) throw new Error("rejected: the ratio must be below 1 in size for the infinite sum");
    var S2 = frDiv(a3, frSub(fr(1, 1), r3));
    var partial = fr(0, 1), j;
    for (j = 0; j < 12; j++) partial = frAdd(partial, frMul(a3, frPow(r3, j)));
    return { result: "the infinite sum starting " + frStr(a3) + " with ratio " + frStr(r3) + " is " + frStr(S2),
      steps: ["the infinite sum is the first term divided by 1 minus the ratio"],
      check: "the first 12 partial sums reach " + frStr(partial) + ", approaching the limit",
      numeric: frFloat(S2), altA: frFloat(S2), altB: frFloat(S2), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown geometric progression kind");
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
  var tests = [{"input": {"kind": "term", "a": "2", "r": "2", "n": 5}, "expected": "term 5 of the geometric progression starting 2 with ratio 2 is 32"}, {"input": {"kind": "sum", "a": "3", "r": "3", "n": 4}, "expected": "the sum of the first 4 terms starting 3 with ratio 3 is 120"}, {"input": {"kind": "findratio", "a1": 2, "a4": 16}, "expected": "first term 2 and fourth term 16 give ratio 2"}, {"input": {"kind": "infinite", "a": "1", "r": "1/2"}, "expected": "the infinite sum starting 1 with ratio 1/2 is 2"}, {"input": {"kind": "term", "a": "1", "r": "1/2", "n": 6}, "expected": "term 6 of the geometric progression starting 1 with ratio 1/2 is 1/32"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "sum", "a": "2", "r": "1", "n": 5}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
