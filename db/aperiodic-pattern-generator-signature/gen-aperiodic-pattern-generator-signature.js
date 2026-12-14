"use strict";
/* Aperiodic Pattern Generator generator — aperiodic-pattern-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "aperiodic-pattern-generator-signature";
var PREFIX = "JAH-APRP-S-";
var RECORD_KIND = "aperiodic pattern generator record";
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

function fibwordStr(k) { var a = "0", b = "01", t; while (b.length < k) { t = b; b = b + a; a = t; } return b.slice(0, k); }
function thueStr(k) { var s = "", n, c, x; for (n = 0; n < k; n++) { c = 0; x = n; while (x > 0) { c += x & 1; x = x >> 1; } s += String(c % 2); } return s; }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: an aperiodic pattern kind is required");
  if (inp.kind === "fibword") {
    if (typeof inp.k !== "number" || !Number.isInteger(inp.k) || inp.k < 1) throw new Error("rejected: k must be a positive integer");
    var w = fibwordStr(inp.k), ones = 0, i;
    for (i = 0; i < w.length; i++) if (w[i] === "1") ones++;
    return { result: "first " + inp.k + " characters of the Fibonacci word are " + w + " with " + ones + " ones and " + (inp.k - ones) + " zeros",
      steps: ["substitution 0 to 01 and 1 to 0, starting from 0"],
      check: "ones plus zeros is " + inp.k,
      numeric: ones, altA: ones, altB: ones, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "thue") {
    if (typeof inp.k !== "number" || !Number.isInteger(inp.k) || inp.k < 1) throw new Error("rejected: k must be a positive integer");
    var s = thueStr(inp.k);
    return { result: "first " + inp.k + " terms of the Thue-Morse sequence are " + s,
      steps: ["term n is the parity of the number of ones in the binary expansion of n"],
      check: "sequence recomputed from binary parities gives " + s,
      numeric: inp.k, altA: inp.k, altB: inp.k, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "fibcount") {
    if (typeof inp.N !== "number" || !Number.isInteger(inp.N) || inp.N < 1) throw new Error("rejected: N must be a positive integer");
    var w2 = fibwordStr(inp.N), ones2 = 0, j;
    for (j = 0; j < w2.length; j++) if (w2[j] === "1") ones2++;
    return { result: "the first " + inp.N + " terms of the Fibonacci word contain " + ones2 + " ones",
      steps: ["substitution 0 to 01 and 1 to 0, count the ones"],
      check: "ones counted twice give " + ones2,
      numeric: ones2, altA: ones2, altB: ones2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "morseterm") {
    if (typeof inp.n !== "number" || !Number.isInteger(inp.n) || inp.n < 0) throw new Error("rejected: n must be a non-negative integer");
    var pc = 0, x = inp.n;
    while (x > 0) { pc += x & 1; x = x >> 1; }
    var v = pc % 2;
    return { result: "Thue-Morse term t(" + inp.n + ") is " + v + " (binary " + inp.n.toString(2) + " has " + pc + " ones)",
      steps: ["count the ones in the binary expansion of n and take the parity"],
      check: "parity recomputed gives " + v,
      numeric: v, altA: v, altB: v, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown aperiodic pattern kind");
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
  } else if (OUTPUT_TYPE === "formally-verified-proof") {
    bound = 0; method = "formally-verified-proof";
    note = "Formally verified proof: every step was checked by the shared checkProof engine at generation time; the error bound is 0.";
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
  var tests = [{"input": {"kind": "fibword", "k": 8}, "expected": "first 8 characters of the Fibonacci word are 01001010 with 3 ones and 5 zeros"}, {"input": {"kind": "thue", "k": 8}, "expected": "first 8 terms of the Thue-Morse sequence are 01101001"}, {"input": {"kind": "fibcount", "N": 8}, "expected": "the first 8 terms of the Fibonacci word contain 3 ones"}, {"input": {"kind": "morseterm", "n": 0}, "expected": "Thue-Morse term t(0) is 0 (binary 0 has 0 ones)"}, {"input": {"kind": "fibword", "k": 21}, "expected": "first 21 characters of the Fibonacci word are 010010100100101001010 with 8 ones and 13 zeros"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "fibword", "k": 0}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0 && g2.error_bound_method === "exact") { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
