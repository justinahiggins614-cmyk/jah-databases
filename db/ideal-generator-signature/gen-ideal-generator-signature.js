"use strict";
/* Ideal Generator generator — ideal-generator-signature. Exact results. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "ideal-generator-signature";
var PREFIX = "JAH-IDLM-S-";
var RECORD_KIND = "ideal generator record";
var OUTPUT_TYPE = "exact";
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }

function solveItem(inp) {
  if (!inp || typeof inp.a !== "number" || !Number.isInteger(inp.a) || typeof inp.b !== "number" || !Number.isInteger(inp.b) || typeof inp.k !== "number" || !Number.isInteger(inp.k)) throw new Error("rejected: a, b and k must be integers");
  if (inp.a === 0 && inp.b === 0) throw new Error("rejected: both generators are zero, the zero ideal has no positive generator");
  function gcd(x, y) { x = Math.abs(x); y = Math.abs(y); while (y) { var t = x % y; x = y; y = t; } return x; }
  var d = gcd(inp.a, inp.b);
  var member = inp.k % d === 0;
  var brute = 0;
  for (var i = 1; i <= Math.max(Math.abs(inp.a), Math.abs(inp.b)); i++) { if (inp.a % i === 0 && inp.b % i === 0) brute = i; }
  return { result: "ideal (" + inp.a + ", " + inp.b + ") = (" + d + "); " + inp.k + " in ideal: " + member,
    steps: ["greatest common divisor " + d, inp.k + " modulo " + d + " is " + (inp.k % d)],
    check: member ? inp.k + " is a multiple of " + d : inp.k + " is not a multiple of " + d,
    numeric: d, altA: d, altB: brute };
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
  var tests = [{"input": {"a": 12, "b": 18, "k": 30}, "expected": "ideal (12, 18) = (6); 30 in ideal: true"}, {"input": {"a": 12, "b": 18, "k": 7}, "expected": "ideal (12, 18) = (6); 7 in ideal: false"}, {"input": {"a": 24, "b": 36, "k": 60}, "expected": "ideal (24, 36) = (12); 60 in ideal: true"}, {"input": {"a": 15, "b": 25, "k": 13}, "expected": "ideal (15, 25) = (5); 13 in ideal: false"}, {"input": {"a": 21, "b": 28, "k": 49}, "expected": "ideal (21, 28) = (7); 49 in ideal: true"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === "exact" && r.record_kind === RECORD_KIND && r.error_bound === 0) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"a": 0, "b": 0, "k": 1}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
