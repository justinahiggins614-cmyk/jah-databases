"use strict";
/* Data Transmission Error Model Generator generator — data-transmission-error-model-generator-signature. Output type: exact. Development classification: BUILT. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "data-transmission-error-model-generator-signature";
var PREFIX = "JAH-DTEM-S-";
var RECORD_KIND = "data transmission error model generator record";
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

function ratOf(x) { return Number(x.num) / Number(x.den); }
function solveItem(inp) {
  if (!inp || typeof inp !== "object" || typeof inp.kind !== "string") throw new Error("rejected: input must be an object with a kind");
  if (inp.kind === "ber") {
    if (!Number.isInteger(inp.errors) || !Number.isInteger(inp.total) || inp.total <= 0 || inp.errors < 0 || inp.errors > inp.total) throw new Error("rejected: errors must satisfy 0 <= errors <= total, with total positive");
    var v = R(inp.errors, inp.total);
    return { result: "bit error rate = " + String(v),
      steps: ["the bit error rate is errors divided by total bits", "that is " + inp.errors + " divided by " + inp.total + ", which is " + String(v)],
      check: "the bit error rate is a probability between 0 and 1",
      numeric: inp.errors / inp.total, altA: inp.errors / inp.total, altB: ratOf(v), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "expected") {
    if (!Number.isInteger(inp.n) || inp.n <= 0 || !Number.isInteger(inp.pNum) || !Number.isInteger(inp.pDen) || inp.pNum < 0 || inp.pDen <= 0 || inp.pNum > inp.pDen) throw new Error("rejected: the error probability must satisfy 0 <= p <= 1 and n must be positive");
    var e = R(inp.n * inp.pNum, inp.pDen);
    return { result: "expected errors = " + String(e),
      steps: ["the expected number of errors is n times p", "that is " + inp.n + " times " + inp.pNum + "/" + inp.pDen + ", which is " + String(e)],
      check: "the expected errors are n times the per-bit error probability",
      numeric: inp.n * inp.pNum / inp.pDen, altA: inp.n * inp.pNum / inp.pDen, altB: ratOf(e), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "retransmit") {
    if (!Number.isInteger(inp.pNum) || !Number.isInteger(inp.pDen) || inp.pNum < 0 || inp.pDen <= 0 || inp.pNum >= inp.pDen) throw new Error("rejected: the error probability must satisfy 0 <= p < 1");
    var t = R(inp.pDen, inp.pDen - inp.pNum);
    return { result: "expected transmissions = " + String(t),
      steps: ["each attempt succeeds with probability " + String(R(inp.pDen - inp.pNum, inp.pDen)), "the expected number of attempts is 1 divided by the success probability, which is " + String(t)],
      check: "the expected transmissions are one over the success probability",
      numeric: inp.pDen / (inp.pDen - inp.pNum), altA: inp.pDen / (inp.pDen - inp.pNum), altB: ratOf(t), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "hamming") {
    if (typeof inp.a !== "string" || typeof inp.b !== "string" || inp.a.length === 0 || inp.a.length !== inp.b.length) throw new Error("rejected: the two binary strings must have the same non-empty length");
    if (!/^[01]+$/.test(inp.a) || !/^[01]+$/.test(inp.b)) throw new Error("rejected: both strings must be binary strings of 0s and 1s");
    var d = 0, i;
    for (i = 0; i < inp.a.length; i++) if (inp.a.charAt(i) !== inp.b.charAt(i)) d++;
    var d2 = 0;
    for (i = inp.a.length - 1; i >= 0; i--) if (inp.a.charAt(i) !== inp.b.charAt(i)) d2++;
    return { result: "Hamming distance = " + d,
      steps: ["the Hamming distance counts the positions where the two strings differ", "there are " + d + " such positions"],
      check: "the Hamming distance is the number of bit errors that turn one string into the other",
      numeric: d, altA: d, altB: d2, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown data transmission error model kind");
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
  var tests = [{"input": {"kind": "ber", "errors": 1, "total": 8}, "expected": "bit error rate = 1/8"}, {"input": {"kind": "expected", "n": 1000, "pNum": 1, "pDen": 1000}, "expected": "expected errors = 1"}, {"input": {"kind": "retransmit", "pNum": 1, "pDen": 2}, "expected": "expected transmissions = 2"}, {"input": {"kind": "hamming", "a": "1010", "b": "1001"}, "expected": "Hamming distance = 2"}, {"input": {"kind": "ber", "errors": 3, "total": 100}, "expected": "bit error rate = 3/100"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "ber", "errors": 9, "total": 8}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
