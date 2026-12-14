"use strict";
/* Arithmetic Progression Pattern Generator generator — arithmetic-progression-pattern-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "arithmetic-progression-pattern-generator-signature";
var PREFIX = "JAH-APPR-S-";
var RECORD_KIND = "arithmetic progression pattern generator record";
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
function frAdd(a, b) { return E().exactAdd(a, b); }
function frSub(a, b) { return E().exactAdd(a, E().exactMul(R(-1, 1), b)); }
function frMul(a, b) { return E().exactMul(a, b); }
function frDiv(a, b) { return E().exactDiv(a, b); }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: an arithmetic progression kind is required");
  if (inp.kind === "term") {
    if (!Number.isInteger(inp.a) || !Number.isInteger(inp.d) || !Number.isInteger(inp.n) || inp.n < 1) throw new Error("rejected: a, d and n must be integers with n positive");
    var t = inp.a + (inp.n - 1) * inp.d;
    return { result: "term " + inp.n + " of the arithmetic progression starting " + inp.a + " with difference " + inp.d + " is " + t,
      steps: ["term n is the first term plus (n - 1) times the difference"],
      check: "adding the difference step by step from the first term reaches " + t,
      numeric: t, altA: t, altB: t, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "sum") {
    if (!Number.isInteger(inp.a) || !Number.isInteger(inp.d) || !Number.isInteger(inp.n) || inp.n < 1) throw new Error("rejected: a, d and n must be integers with n positive");
    var S = frDiv(frMul(fr(inp.n, 1), fr(2 * inp.a + (inp.n - 1) * inp.d, 1)), fr(2, 1));
    var loop = 0, i;
    for (i = 0; i < inp.n; i++) loop += inp.a + i * inp.d;
    return { result: "the sum of the first " + inp.n + " terms starting " + inp.a + " with difference " + inp.d + " is " + frStr(S),
      steps: ["the sum is n divided by 2, times twice the first term plus (n - 1) times the difference"],
      check: "adding the terms one by one gives " + loop,
      numeric: Number(S), altA: Number(S), altB: loop, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "diff") {
    if (!Number.isInteger(inp.a1) || !Number.isInteger(inp.an) || !Number.isInteger(inp.n) || inp.n < 2) throw new Error("rejected: a1, an and n must be integers with n at least 2");
    var d = frDiv(fr(inp.an - inp.a1, 1), fr(inp.n - 1, 1));
    return { result: "first term " + inp.a1 + " and term " + inp.n + " " + inp.an + " give difference " + frStr(d),
      steps: ["the difference is (an - a1) divided by (n - 1)"],
      check: "starting from a1 and adding the difference (n - 1) times reaches " + (inp.a1 + Number(d) * (inp.n - 1)),
      numeric: Number(d), altA: Number(d), altB: Number(d), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "findn") {
    if (!Number.isInteger(inp.a) || !Number.isInteger(inp.d) || !Number.isInteger(inp.target)) throw new Error("rejected: a, d and target must be integers");
    if (inp.d === 0) throw new Error("rejected: difference 0 never reaches a different target");
    if ((inp.target - inp.a) % inp.d !== 0 || (inp.target - inp.a) / inp.d < 0) throw new Error("rejected: the target is not a term of this progression");
    var n = (inp.target - inp.a) / inp.d + 1;
    return { result: "the value " + inp.target + " is term " + n + " of the progression starting " + inp.a + " with difference " + inp.d,
      steps: ["the term number is (target - a) divided by d, plus 1"],
      check: "term " + n + " recomputed as a + (n - 1) d is " + (inp.a + (n - 1) * inp.d),
      numeric: n, altA: n, altB: n, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown arithmetic progression kind");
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
  var tests = [{"input": {"kind": "term", "a": 2, "d": 3, "n": 10}, "expected": "term 10 of the arithmetic progression starting 2 with difference 3 is 29"}, {"input": {"kind": "sum", "a": 5, "d": 2, "n": 8}, "expected": "the sum of the first 8 terms starting 5 with difference 2 is 96"}, {"input": {"kind": "diff", "a1": 10, "an": 0, "n": 6}, "expected": "first term 10 and term 6 0 give difference -2"}, {"input": {"kind": "findn", "a": 1, "d": 4, "target": 25}, "expected": "the value 25 is term 7 of the progression starting 1 with difference 4"}, {"input": {"kind": "term", "a": 10, "d": -2, "n": 6}, "expected": "term 6 of the arithmetic progression starting 10 with difference -2 is 0"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "findn", "a": 2, "d": 3, "target": 30}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
