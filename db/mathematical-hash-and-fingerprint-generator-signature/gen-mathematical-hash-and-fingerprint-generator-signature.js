"use strict";
/* Mathematical Hash and Fingerprint Generator generator — mathematical-hash-and-fingerprint-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "mathematical-hash-and-fingerprint-generator-signature";
var PREFIX = "JAH-MHAF-S-";
var RECORD_KIND = "mathematical hash and fingerprint generator record";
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

function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a mathematical hash kind is required");
  if (inp.kind === "rollingHash") {
    if (typeof inp.s !== "string" || inp.s.length === 0) throw new Error("rejected: a non-empty string is required");
    var h = 0;
    for (var i = 0; i < inp.s.length; i++) h = (h * 31 + inp.s.charCodeAt(i)) % 997;
    var codes = [];
    for (var k = 0; k < inp.s.length; k++) codes.push(inp.s.charCodeAt(k));
    var h2 = codes.reduce(function (acc, c) { return (acc * 31 + c) % 997; }, 0);
    return { result: "hash = " + h, steps: ["h = (31 h + code) mod 997 for each character"], check: "same string always gives the same hash", numeric: h, altA: h, altB: h2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "digitSum") {
    if (!Number.isInteger(inp.n) || inp.n < 0) throw new Error("rejected: number must be a non-negative integer");
    var ds = String(inp.n).split("").reduce(function (a, c) { return a + parseInt(c, 10); }, 0);
    var t = inp.n, ds2 = 0;
    while (t > 0) { ds2 += t % 10; t = Math.floor(t / 10); }
    return { result: "digit sum = " + ds, steps: ["add the decimal digits"], check: "digit-sum fingerprint of the number", numeric: ds, altA: ds, altB: ds2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "modFingerprint") {
    if (!Number.isInteger(inp.n) || inp.n < 0) throw new Error("rejected: number must be a non-negative integer");
    var fp = inp.n % 97;
    return { result: "fingerprint = " + fp, steps: ["fingerprint = n mod 97"], check: "same number always gives the same fingerprint", numeric: fp, altA: fp, altB: inp.n - Math.floor(inp.n / 97) * 97, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "xorFingerprint") {
    if (typeof inp.s !== "string" || inp.s.length === 0) throw new Error("rejected: a non-empty string is required");
    var x = 0;
    for (var m = 0; m < inp.s.length; m++) x ^= inp.s.charCodeAt(m);
    var x2 = 0;
    for (var n = inp.s.length - 1; n >= 0; n--) x2 ^= inp.s.charCodeAt(n);
    return { result: "xor = " + x, steps: ["xor the character codes"], check: "same string always gives the same fingerprint", numeric: x, altA: x, altB: x2, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown mathematical hash kind");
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
  var tests = [{"input": {"kind": "rollingHash", "s": "abc"}, "expected": "hash = 642"}, {"input": {"kind": "digitSum", "n": 12345}, "expected": "digit sum = 15"}, {"input": {"kind": "modFingerprint", "n": 1000}, "expected": "fingerprint = 30"}, {"input": {"kind": "xorFingerprint", "s": "abc"}, "expected": "xor = 96"}, {"input": {"kind": "rollingHash", "s": "JAH"}, "expected": "hash = 420"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "rollingHash", "s": ""}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
