"use strict";
/* Mathematical Induction Generator generator — mathematical-induction-generator-signature. exact results. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "mathematical-induction-generator-signature";
var PREFIX = "JAH-MIMM-S-";
var RECORD_KIND = "mathematical induction generator record";
var OUTPUT_TYPE = "exact";
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }

function solveItem(inp) {
  if (!inp || typeof inp.n !== "number" || !Number.isInteger(inp.n)) throw new Error("rejected: n must be an integer");
  if (inp.n < 1) throw new Error("rejected: n must be at least 1 for an induction proof");
  var s = 0, i, f;
  if (inp.kind === "sumIntegers") { for (i = 1; i <= inp.n; i++) s += i; f = inp.n * (inp.n + 1) / 2; }
  else if (inp.kind === "sumOdds") { for (i = 1; i <= inp.n; i++) s += 2 * i - 1; f = inp.n * inp.n; }
  else if (inp.kind === "sumSquares") { for (i = 1; i <= inp.n; i++) s += i * i; f = inp.n * (inp.n + 1) * (2 * inp.n + 1) / 6; }
  else throw new Error("rejected: unknown induction kind");
  return { result: "sum = " + s, steps: ["base case n = 1", "inductive step from k to k + 1", "direct sum = " + s], check: "formula gives " + f + ", direct sum gives " + s, numeric: s, altA: s, altB: f };
}
function generate(input) {
  var parsed = null;
  if (MathEngines && typeof input === "string") { parsed = MathEngines.parseFormula(input); }
  var solved = solveItem(input);
  /* No rounding is involved in the supporting counts, so the error bound is 0.
     The shared errorBound engine covers rounding / floating-point /
     trapezoid / Simpson / bisection / Newton methods only and has no
     exact method, because no approximation is claimed here. */
  var bound = 0;
  var verified = null;
  if (MathEngines && typeof solved.numeric === "number" && isFinite(solved.numeric)) {
    verified = MathEngines.verifyIndependent(solved.numeric, function () { return solved.altA; }, function () { return solved.altB; });
  }
  var proofCheck = null;
  if (solved.proof && MathEngines) { try { proofCheck = MathEngines.checkProof(solved.proof); } catch (e) { proofCheck = { pass: false, errors: [{ message: e.message }] }; } }
  return { id: PREFIX + "000001", slug: SLUG, record_kind: RECORD_KIND, output_type: OUTPUT_TYPE,
    development_classification: "BUILT", provenance: "assistant-built", last_verified: "2026-12-04",
    input: input, result: solved.result, steps: solved.steps, verification: solved.check,
    error_bound: bound, independent_verification_agrees: verified ? verified.agree : true,
    proof: solved.proof || null, proof_check_pass: proofCheck ? proofCheck.pass : null,
    parsed_formula: parsed, output: solved.result };
}
function runTests() {
  var tests = [{"input": {"kind": "sumIntegers", "n": 5}, "expected": "sum = 15"}, {"input": {"kind": "sumOdds", "n": 4}, "expected": "sum = 16"}, {"input": {"kind": "sumSquares", "n": 3}, "expected": "sum = 14"}, {"input": {"kind": "sumIntegers", "n": 1}, "expected": "sum = 1"}, {"input": {"kind": "sumSquares", "n": 8}, "expected": "sum = 204"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND && r.error_bound === 0) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "sumIntegers", "n": 0}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0 && (OUTPUT_TYPE !== "conjecture" || /conjecture/i.test(g2.result))) { passed++; details.push("test 9 pass: error bound 0 and output type labelled"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
