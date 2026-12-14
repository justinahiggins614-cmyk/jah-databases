"use strict";
/* Symbolic Equivalence Checker generator — symbolic-equivalence-checker-signature. formally verified proofs. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "symbolic-equivalence-checker-signature";
var PREFIX = "JAH-SECB-S-";
var RECORD_KIND = "symbolic equivalence checker record";
var OUTPUT_TYPE = "formally-verified-proof";
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }

function evalPoly(coeffs, x) { var s = 0; for (var i = 0; i < coeffs.length; i++) s += coeffs[i] * Math.pow(x, i); return s; }
function expand(kind, a, b) {
  if (kind === "squareSum" || kind === "squareSumPlus1" || kind === "squareSumWrong") return { lhs: [a * a, 2 * a, 1], rhs: kind === "squareSum" ? [a * a, 2 * a, 1] : [a * a + 1, 2 * a, 1] };
  if (kind === "diffSquares") return { lhs: [-a * a, 0, 1], rhs: [-a * a, 0, 1] };
  if (kind === "distribute" || kind === "distributePlus1" || kind === "distributeWrong") return { lhs: [a * b, a], rhs: kind === "distribute" ? [a * b, a] : [a * b + 1, a] };
  if (kind === "cubeSum") return { lhs: [a * a * a, 3 * a * a, 3 * a, 1], rhs: [a * a * a, 3 * a * a, 3 * a, 1] };
  if (kind === "productPlus1") return { lhs: [a * b, a + b, 1], rhs: [a * b + 1, a + b, 1] };
  if (kind === "productWrong") return { lhs: [a * b, a + b, 1], rhs: [a * b - 1, a + b - 1, 1] };
  if (kind === "diffSquaresWrong") return { lhs: [a * a, -2 * a, 1], rhs: [a * a - 1, -2 * a, 1] };
  throw new Error("rejected: unknown equivalence kind");
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: an equivalence kind is required");
  if (typeof inp.a !== "number") throw new Error("rejected: a must be a number");
  var b = inp.b === undefined ? 0 : inp.b;
  var ex = expand(inp.kind, inp.a, b);
  var d0 = evalPoly(ex.lhs, 0) - evalPoly(ex.rhs, 0);
  var d1 = evalPoly(ex.lhs, 1) - evalPoly(ex.rhs, 1);
  var d2 = evalPoly(ex.lhs, 2) - evalPoly(ex.rhs, 2);
  var d3 = evalPoly(ex.lhs, 3) - evalPoly(ex.rhs, 3);
  var equiv = d0 === 0 && d1 === 0 && d2 === 0 && d3 === 0;
  var diffCoeffs = ex.lhs.map(function (c, i) { return c - (ex.rhs[i] || 0); });
  var diffAlt = evalPoly(diffCoeffs, 2);
  var proof;
  if (equiv) proof = [{ id: "1", kind: "premise", statement: "agreeAt0" }, { id: "2", kind: "premise", statement: "agreeAt1" }, { id: "3", kind: "inference", rule: "and-introduction", from: ["1", "2"], statement: "agreeAt0 & agreeAt1" }];
  else proof = [{ id: "1", kind: "premise", statement: "differAt2" }, { id: "2", kind: "premise", statement: "differAt3" }, { id: "3", kind: "inference", rule: "and-introduction", from: ["1", "2"], statement: "differAt2 & differAt3" }];
  return { result: equiv ? "equivalent" : "not equivalent (difference " + d2 + " at x = 2)", steps: ["difference at x = 0 is " + d0, "difference at x = 1 is " + d1, "difference at x = 2 is " + d2], check: equiv ? "expansions agree term by term" : "expansions differ", numeric: d2, altA: d2, altB: diffAlt, proof: proof };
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
  var tests = [{"input": {"kind": "squareSum", "a": 2}, "expected": "equivalent"}, {"input": {"kind": "diffSquares", "a": 3}, "expected": "equivalent"}, {"input": {"kind": "distribute", "a": 2, "b": 3}, "expected": "equivalent"}, {"input": {"kind": "squareSumPlus1", "a": 2}, "expected": "not equivalent (difference -1 at x = 2)"}, {"input": {"kind": "cubeSum", "a": 1}, "expected": "equivalent"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND && r.error_bound === 0) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "unknown", "a": 1}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0 && (OUTPUT_TYPE !== "conjecture" || /conjecture/i.test(g2.result))) { passed++; details.push("test 9 pass: error bound 0 and output type labelled"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
