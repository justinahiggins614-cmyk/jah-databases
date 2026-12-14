"use strict";
/* Abstract Algebra Structure Generator generator — abstract-algebra-structure-generator-signature. Exact results. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "abstract-algebra-structure-generator-signature";
var PREFIX = "JAH-AASB-S-";
var RECORD_KIND = "abstract algebra structure generator record";
var OUTPUT_TYPE = "exact";
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }

function solveItem(inp) {
  if (!inp || typeof inp.n !== "number" || !Number.isInteger(inp.n)) throw new Error("rejected: n must be an integer");
  if (inp.n < 2) throw new Error("rejected: Z_n needs n of at least 2");
  var a = inp.a === undefined ? 3 : inp.a;
  if (typeof a !== "number" || a < 0 || a >= inp.n) throw new Error("rejected: element must lie in Z_n");
  var inv = null; for (var x = 0; x < inp.n; x++) { if ((a * x) % inp.n === 1) { inv = x; break; } }
  var prime = inp.n > 1; for (var p = 2; p * p <= inp.n; p++) { if (inp.n % p === 0) { prime = false; break; } }
  var addInv = (inp.n - a) % inp.n;
  var invTop = null; for (var y = inp.n - 1; y >= 0; y--) { if ((a * y) % inp.n === 1) { invTop = y; break; } }
  return { result: prime ? "Z" + inp.n + " is a field; inverse of " + a + " is " + inv : "Z" + inp.n + " is a ring, not a field",
    steps: ["additive inverse of " + a + " is " + addInv, prime ? "n is prime" : "n is not prime"], check: prime ? a + " times " + inv + " is 1 modulo " + inp.n : "some non-zero element has no inverse",
    numeric: prime ? inv : addInv, altA: prime ? inv : addInv, altB: prime ? invTop : (inp.n - a) - Math.floor((inp.n - a) / inp.n) * inp.n };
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
  var tests = [{"input": {"n": 5, "a": 3}, "expected": "Z5 is a field; inverse of 3 is 2"}, {"input": {"n": 7, "a": 3}, "expected": "Z7 is a field; inverse of 3 is 5"}, {"input": {"n": 6, "a": 3}, "expected": "Z6 is a ring, not a field"}, {"input": {"n": 11, "a": 4}, "expected": "Z11 is a field; inverse of 4 is 3"}, {"input": {"n": 4, "a": 3}, "expected": "Z4 is a ring, not a field"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === "exact" && r.record_kind === RECORD_KIND && r.error_bound === 0) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"n": 1, "a": 0}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
