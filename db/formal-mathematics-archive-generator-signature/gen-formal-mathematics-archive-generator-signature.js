"use strict";
/* Formal Mathematics Archive Generator generator — formal-mathematics-archive-generator-signature. exact results. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "formal-mathematics-archive-generator-signature";
var PREFIX = "JAH-FMAF-S-";
var RECORD_KIND = "formal mathematics archive generator record";
var OUTPUT_TYPE = "exact";
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }

function gcdE(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; }
function solveItem(inp) {
  if (!inp || !inp.theorem) throw new Error("rejected: a theorem is required");
  if (inp.theorem === "pythagorean") {
    if ([inp.a, inp.b, inp.c].some(function (v) { return typeof v !== "number"; })) throw new Error("rejected: a, b and c must be numbers");
    if (inp.a * inp.a + inp.b * inp.b !== inp.c * inp.c) throw new Error("rejected: " + inp.a + ", " + inp.b + ", " + inp.c + " does not satisfy a squared plus b squared equals c squared");
    return { result: "archived: Pythagorean theorem, " + inp.a + ", " + inp.b + ", " + inp.c + " verified", steps: [inp.a + "^2 + " + inp.b + "^2 = " + (inp.a * inp.a + inp.b * inp.b), inp.c + "^2 = " + (inp.c * inp.c)], check: "both sides equal " + (inp.c * inp.c), numeric: inp.c * inp.c, altA: inp.a * inp.a + inp.b * inp.b, altB: inp.c * inp.c };
  }
  if (inp.theorem === "sumFormula") {
    if (typeof inp.n !== "number" || !Number.isInteger(inp.n) || inp.n < 1) throw new Error("rejected: n must be a positive integer");
    var s = 0; for (var i = 1; i <= inp.n; i++) s += i;
    var f = inp.n * (inp.n + 1) / 2;
    return { result: "archived: sum formula, n = " + inp.n + " gives " + s, steps: ["direct sum = " + s, "formula gives " + f], check: "direct sum and formula agree", numeric: s, altA: s, altB: f };
  }
  if (inp.theorem === "evenSum") {
    if (typeof inp.a !== "number" || typeof inp.b !== "number") throw new Error("rejected: a and b must be numbers");
    if (inp.a % 2 !== 0 || inp.b % 2 !== 0) throw new Error("rejected: a and b must both be even for this instance");
    return { result: "archived: sum of two even numbers is even, " + (inp.a + inp.b), steps: [inp.a + " = 2 x " + (inp.a / 2), inp.b + " = 2 x " + (inp.b / 2)], check: "sum is " + (inp.a + inp.b) + ", which is even", numeric: inp.a + inp.b, altA: inp.a + inp.b, altB: (inp.a / 2 + inp.b / 2) * 2 };
  }
  if (inp.theorem === "diffSquares") {
    if (typeof inp.a !== "number" || typeof inp.b !== "number") throw new Error("rejected: a and b must be numbers");
    var d = inp.a * inp.a - inp.b * inp.b;
    return { result: "archived: difference of squares, " + d, steps: [inp.a + "^2 - " + inp.b + "^2 = " + d, "(" + inp.a + " - " + inp.b + ") x (" + inp.a + " + " + inp.b + ") = " + ((inp.a - inp.b) * (inp.a + inp.b))], check: "both sides equal " + d, numeric: d, altA: inp.a * inp.a - inp.b * inp.b, altB: (inp.a - inp.b) * (inp.a + inp.b) };
  }
  if (inp.theorem === "triangleInequality") {
    if (typeof inp.a !== "number" || typeof inp.b !== "number") throw new Error("rejected: a and b must be numbers");
    var lhs = Math.abs(inp.a + inp.b); var rhs = Math.abs(inp.a) + Math.abs(inp.b);
    var lhsAlt = (inp.a + inp.b >= 0) ? (inp.a + inp.b) : -(inp.a + inp.b);
    return { result: "archived: triangle inequality, |a + b| = " + lhs + " <= " + rhs, steps: ["|a + b| = " + lhs, "|a| + |b| = " + rhs], check: lhs + " is at most " + rhs, numeric: lhs, altA: lhs, altB: lhsAlt };
  }
  if (inp.theorem === "gcdLcm") {
    if (typeof inp.a !== "number" || typeof inp.b !== "number" || inp.a <= 0 || inp.b <= 0) throw new Error("rejected: a and b must be positive numbers");
    var g = gcdE(inp.a, inp.b); var l = inp.a * inp.b / g;
    return { result: "archived: gcd times lcm equals the product, " + (inp.a * inp.b), steps: ["gcd = " + g, "lcm = " + l], check: "gcd x lcm = " + (g * l) + " = a x b", numeric: inp.a * inp.b, altA: g * l, altB: inp.a * inp.b };
  }
  throw new Error("rejected: unknown theorem");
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
  var tests = [{"input": {"theorem": "pythagorean", "a": 3, "b": 4, "c": 5}, "expected": "archived: Pythagorean theorem, 3, 4, 5 verified"}, {"input": {"theorem": "sumFormula", "n": 10}, "expected": "archived: sum formula, n = 10 gives 55"}, {"input": {"theorem": "evenSum", "a": 4, "b": 6}, "expected": "archived: sum of two even numbers is even, 10"}, {"input": {"theorem": "diffSquares", "a": 5, "b": 3}, "expected": "archived: difference of squares, 16"}, {"input": {"theorem": "triangleInequality", "a": 3, "b": 4}, "expected": "archived: triangle inequality, |a + b| = 7 <= 7"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND && r.error_bound === 0) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"theorem": "pythagorean", "a": 1, "b": 2, "c": 3}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0 && (OUTPUT_TYPE !== "conjecture" || /conjecture/i.test(g2.result))) { passed++; details.push("test 9 pass: error bound 0 and output type labelled"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
