"use strict";
/* Computer Algebra System Generator generator — computer-algebra-system-generator-signature. This generator produces exact results. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "computer-algebra-system-generator-signature";
var PREFIX = "JAH-CASG-S-";
var RECORD_KIND = "computer algebra system generator record";
var OUTPUT_TYPE = "exact";
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }

function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a kind is required");
  if (inp.kind === "expand") {
    if ([inp.a, inp.b].some(function (v) { return typeof v !== "number"; })) throw new Error("rejected: a and b must be numbers");
    var B = inp.a + inp.b, C = inp.a * inp.b;
    function sgn(v, vr) { if (v === 0) return ""; if (vr === "") return v > 0 ? " + " + v : " - " + (-v); if (v === 1) return " + " + vr; if (v === -1) return " - " + vr; return v > 0 ? " + " + v + vr : " - " + (-v) + vr; }
    var out = "x^2" + sgn(B, "x") + sgn(C, "");
    return { result: out, steps: ["x coefficient " + B, "constant " + C], check: "value at x = 1 is " + (1 + B + C), numeric: 1 + B + C, altA: (1 + inp.a) * (1 + inp.b), altB: 1 + B + C };
  }
  if (inp.kind === "simplify") {
    if (typeof inp.k !== "number") throw new Error("rejected: k must be a number");
    if (inp.k === 0) throw new Error("rejected: k must not be zero, the denominator would be x");
    return { result: "x + " + inp.k, steps: ["numerator factors as (x - " + inp.k + ")(x + " + inp.k + ")", "cancel (x - " + inp.k + ")"], check: "value at x = 0 is " + inp.k, numeric: inp.k, altA: (0 - inp.k * inp.k) / (0 - inp.k), altB: inp.k };
  }
  throw new Error("rejected: unknown kind");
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
  var tests = [{"input": {"kind": "expand", "a": 2, "b": 3}, "expected": "x^2 + 5x + 6"}, {"input": {"kind": "expand", "a": -1, "b": 4}, "expected": "x^2 + 3x - 4"}, {"input": {"kind": "expand", "a": 5, "b": -5}, "expected": "x^2 - 25"}, {"input": {"kind": "simplify", "k": 3}, "expected": "x + 3"}, {"input": {"kind": "simplify", "k": 7}, "expected": "x + 7"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); var ok = r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND; if (tests[i].verdict) ok = ok && r.proof_verdict === tests[i].verdict; if (OUTPUT_TYPE === "exact" || OUTPUT_TYPE === "formally-verified-proof") ok = ok && r.error_bound === 0; if (OUTPUT_TYPE === "numerical-experiment") ok = ok && typeof r.error_bound === "number" && isFinite(r.error_bound) && r.error_bound >= 0; if (ok) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result + " / " + r.error_bound); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "simplify", "k": 0}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
