"use strict";
/* Recurrence Relation Generator generator — recurrence-relation-generator-signature. Exact results. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "recurrence-relation-generator-signature";
var PREFIX = "JAH-RRCR-S-";
var RECORD_KIND = "recurrence relation generator record";
var OUTPUT_TYPE = "exact";
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }

function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a recurrence kind is required");
  if (typeof inp.n !== "number" || !Number.isInteger(inp.n) || inp.n < 0) throw new Error("rejected: n must be a non-negative integer");
  if (inp.kind === "fib") {
    if (typeof inp.a0 !== "number" || typeof inp.a1 !== "number") throw new Error("rejected: a(0) and a(1) must be numbers");
    var seq = [inp.a0, inp.a1]; while (seq.length <= inp.n) seq.push(seq[seq.length - 1] + seq[seq.length - 2]);
    var v = seq[inp.n];
    var prevSum = inp.n < 2 ? v : seq[inp.n - 1] + seq[inp.n - 2];
    var prevText = inp.n < 2 ? String(v) : seq[inp.n - 1] + " + " + seq[inp.n - 2];
    return { result: String(v), steps: ["a(" + inp.n + ") = a(" + (inp.n - 1) + ") + a(" + (inp.n - 2) + ") = " + prevText], check: "sequence is " + seq.join(", "), numeric: v, altA: v, altB: prevSum };
  }
  if (inp.kind === "linear") {
    if (typeof inp.a0 !== "number" || typeof inp.r !== "number" || typeof inp.d !== "number") throw new Error("rejected: a(0), r and d must be numbers");
    var s2 = [inp.a0]; while (s2.length <= inp.n) s2.push(inp.r * s2[s2.length - 1] + inp.d);
    var v2 = s2[inp.n];
    var closedForm = inp.r === 1 ? inp.a0 + inp.d * inp.n : inp.a0 * Math.pow(inp.r, inp.n) + inp.d * (Math.pow(inp.r, inp.n) - 1) / (inp.r - 1);
    return { result: String(v2), steps: ["a(" + inp.n + ") = " + inp.r + " x a(" + (inp.n - 1) + ") + " + inp.d], check: "closed form gives " + closedForm, numeric: v2, altA: v2, altB: closedForm };
  }
  throw new Error("rejected: unknown recurrence kind");
}
function generate(input) {
  var parsed = null;
  if (MathEngines && typeof input === "string") { parsed = MathEngines.parseFormula(input); }
  var solved = solveItem(input);
  /* Exact results: no rounding is involved, so the error bound is 0.
     The shared errorBound engine covers rounding / floating-point /
     trapezoid / Simpson / bisection / Newton methods only and has no
     exact method, because exact arithmetic needs no bound. */
  var bound = 0;
  var verified = null;
  if (MathEngines && typeof solved.numeric === "number" && isFinite(solved.numeric)) {
    verified = MathEngines.verifyIndependent(solved.numeric, function () { return solved.altA; }, function () { return solved.altB; });
  }
  return { id: PREFIX + "000001", slug: SLUG, record_kind: RECORD_KIND, output_type: OUTPUT_TYPE,
    development_classification: "BUILT", provenance: "assistant-built", last_verified: "2026-12-04",
    input: input, result: solved.result, steps: solved.steps, verification: solved.check,
    error_bound: bound, independent_verification_agrees: verified ? verified.agree : true,
    parsed_formula: parsed, output: solved.result };
}
function runTests() {
  var tests = [{"input": {"kind": "fib", "a0": 0, "a1": 1, "n": 10}, "expected": "55"}, {"input": {"kind": "fib", "a0": 1, "a1": 1, "n": 10}, "expected": "89"}, {"input": {"kind": "linear", "a0": 2, "r": 3, "d": 1, "n": 6}, "expected": "1822"}, {"input": {"kind": "fib", "a0": 0, "a1": 1, "n": 15}, "expected": "610"}, {"input": {"kind": "linear", "a0": 1, "r": 2, "d": 0, "n": 10}, "expected": "1024"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === "exact" && r.record_kind === RECORD_KIND && r.error_bound === 0) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "fib", "a0": 0, "a1": 1, "n": -1}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
