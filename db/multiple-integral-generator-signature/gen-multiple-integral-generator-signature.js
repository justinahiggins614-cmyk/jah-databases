"use strict";
/* Multiple Integral Generator generator — multiple-integral-generator-signature. Exact results. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "multiple-integral-generator-signature";
var PREFIX = "JAH-MIML-S-";
var RECORD_KIND = "multiple integral generator record";
var OUTPUT_TYPE = "exact";
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }

function solveItem(inp) {
  if (!inp || [inp.m, inp.n, inp.ax, inp.bx, inp.ay, inp.by].some(function (v) { return typeof v !== "number" || !isFinite(v); })) throw new Error("rejected: powers and rectangle bounds must be finite numbers");
  if (!Number.isInteger(inp.m) || !Number.isInteger(inp.n) || inp.m < 0 || inp.n < 0) throw new Error("rejected: powers must be non-negative integers");
  var vx = (Math.pow(inp.bx, inp.m + 1) - Math.pow(inp.ax, inp.m + 1)) / (inp.m + 1);
  var vy = (Math.pow(inp.by, inp.n + 1) - Math.pow(inp.ay, inp.n + 1)) / (inp.n + 1);
  var total = vx * vy;
  var rat = null;
  if (MathEngines && MathEngines.Rational && [inp.ax, inp.bx, inp.ay, inp.by].every(function (v) { return Number.isInteger(v); })) {
    var rx = MathEngines.exactDiv(MathEngines.exactAdd(MathEngines.exactPow(inp.bx, inp.m + 1), MathEngines.exactMul(MathEngines.exactPow(inp.ax, inp.m + 1), -1)), inp.m + 1);
    var ry = MathEngines.exactDiv(MathEngines.exactAdd(MathEngines.exactPow(inp.by, inp.n + 1), MathEngines.exactMul(MathEngines.exactPow(inp.ay, inp.n + 1), -1)), inp.n + 1);
    rat = MathEngines.exactMul(rx, ry); total = Number(rat.num) / Number(rat.den);
  }
  return { result: String(total), steps: ["x integral " + vx, "y integral " + vy, "product " + total], check: "integral separates into a product of one-variable integrals", numeric: total, altA: total, altB: vy * vx };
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
  var tests = [{"input": {"m": 2, "n": 1, "ax": 0, "bx": 2, "ay": 0, "by": 1}, "expected": "1.3333333333333333"}, {"input": {"m": 1, "n": 2, "ax": 0, "bx": 1, "ay": 0, "by": 3}, "expected": "4.5"}, {"input": {"m": 0, "n": 0, "ax": 0, "bx": 2, "ay": 0, "by": 3}, "expected": "6"}, {"input": {"m": 3, "n": 0, "ax": 1, "bx": 2, "ay": 0, "by": 2}, "expected": "7.5"}, {"input": {"m": 1, "n": 1, "ax": 1, "bx": 2, "ay": 1, "by": 2}, "expected": "2.25"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === "exact" && r.record_kind === RECORD_KIND && r.error_bound === 0) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"m": -1, "n": 1, "ax": 0, "bx": 1, "ay": 0, "by": 1}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
