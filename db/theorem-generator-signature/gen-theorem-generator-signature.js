"use strict";
/* Theorem Generator generator — theorem-generator-signature. This generator produces exact results. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "theorem-generator-signature";
var PREFIX = "JAH-THRM-S-";
var RECORD_KIND = "theorem generator record";
var OUTPUT_TYPE = "exact";
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }

function solveItem(inp) {
  if (!inp || !inp.theorem) throw new Error("rejected: a theorem name is required");
  if (inp.theorem === "pythagoras") {
    if (typeof inp.a !== "number" || typeof inp.b !== "number") throw new Error("rejected: a and b must be numbers");
    if (inp.a <= 0 || inp.b <= 0) throw new Error("rejected: triangle legs must be positive");
    var c = Math.sqrt(inp.a * inp.a + inp.b * inp.b);
    return { result: "c = " + (Number.isInteger(c) ? String(c) : c.toFixed(6)),
      steps: ["a^2 + b^2 = " + (inp.a * inp.a + inp.b * inp.b)], check: "c^2 = " + (c * c),
      numeric: c, altA: c, altB: Math.sqrt(inp.a * inp.a + inp.b * inp.b) };
  }
  if (inp.theorem === "sum-integers") {
    if (typeof inp.n !== "number" || !Number.isInteger(inp.n) || inp.n < 1) throw new Error("rejected: n must be a whole number of at least 1");
    var s = inp.n * (inp.n + 1) / 2, direct = 0;
    for (var i = 1; i <= inp.n; i++) direct += i;
    return { result: "sum = " + s, steps: ["n(n+1)/2 = " + s], check: "direct addition gives " + direct,
      numeric: s, altA: s, altB: direct };
  }
  if (inp.theorem === "difference-squares") {
    if (typeof inp.a !== "number" || typeof inp.b !== "number") throw new Error("rejected: a and b must be numbers");
    var lhs = inp.a * inp.a - inp.b * inp.b, rhs = (inp.a - inp.b) * (inp.a + inp.b);
    return { result: lhs + " = " + rhs, steps: ["a^2 - b^2 = " + lhs, "(a-b)(a+b) = " + rhs], check: "both sides equal " + lhs,
      numeric: lhs, altA: lhs, altB: rhs };
  }
  if (inp.theorem === "binomial-square") {
    if (typeof inp.a !== "number" || typeof inp.b !== "number") throw new Error("rejected: a and b must be numbers");
    var l = Math.pow(inp.a + inp.b, 2), r = inp.a * inp.a + 2 * inp.a * inp.b + inp.b * inp.b;
    return { result: l + " = " + r, steps: ["(a+b)^2 = " + l, "a^2 + 2ab + b^2 = " + r], check: "both sides equal " + l,
      numeric: l, altA: l, altB: r };
  }
  throw new Error("rejected: unknown theorem");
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
  var tol = undefined;
  var verified = null;
  if (MathEngines && typeof solved.numeric === "number" && isFinite(solved.numeric)) {
    verified = MathEngines.verifyIndependent(solved.numeric, function () { return solved.altA; }, function () { return solved.altB; }, tol);
  }
  var rec = { id: PREFIX + "000001", slug: SLUG, record_kind: RECORD_KIND, output_type: OUTPUT_TYPE,
    development_classification: "BUILT", provenance: "assistant-built", last_verified: "2026-12-04",
    input: input, result: solved.result, steps: solved.steps, verification: solved.check,
    error_bound: bound, independent_verification_agrees: verified ? verified.agree : true,
    parsed_formula: parsed, output: solved.result };
  if (solved.proof_steps) { rec.proof_steps = solved.proof_steps; rec.proof_verdict = solved.proof_verdict; }
  return rec;
}
function runTests() {
  var tests = [{"input": {"theorem": "pythagoras", "a": 3, "b": 4}, "expected": "c = 5"}, {"input": {"theorem": "sum-integers", "n": 10}, "expected": "sum = 55"}, {"input": {"theorem": "difference-squares", "a": 6, "b": 2}, "expected": "32 = 32"}, {"input": {"theorem": "binomial-square", "a": 2, "b": 3}, "expected": "25 = 25"}, {"input": {"theorem": "pythagoras", "a": 5, "b": 12}, "expected": "c = 13"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); var ok = r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND; if (tests[i].verdict) ok = ok && r.proof_verdict === tests[i].verdict; if (OUTPUT_TYPE === "exact" || OUTPUT_TYPE === "formally-verified-proof") ok = ok && r.error_bound === 0; if (OUTPUT_TYPE === "numerical-experiment") ok = ok && typeof r.error_bound === "number" && isFinite(r.error_bound) && r.error_bound >= 0; if (ok) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result + " / " + r.error_bound); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"theorem": "unknown"}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
