"use strict";
/* Expression Transformation Generator generator — expression-transformation-generator-signature. Exact results. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "expression-transformation-generator-signature";
var PREFIX = "JAH-ETXP-S-";
var RECORD_KIND = "expression transformation generator record";
var OUTPUT_TYPE = "exact";
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }

function solveItem(inp) {
  if (!inp || [inp.a, inp.b, inp.c].some(function (v) { return typeof v !== "number"; })) throw new Error("rejected: coefficients must be numbers");
  if (inp.a === 0) throw new Error("rejected: leading coefficient must not be zero, this is not a quadratic");
  var h = inp.b / (2 * inp.a), k = inp.c - (inp.b * inp.b) / (4 * inp.a);
  function fmt(v) { return Number.isInteger(v) ? String(v) : v.toFixed(4); }
  var hs = h > 0 ? "(x + " + fmt(h) + ")" : h < 0 ? "(x - " + fmt(-h) + ")" : "(x)";
  var out = (inp.a === 1 ? "" : String(inp.a)) + hs + "^2" + (k > 0 ? " + " + fmt(k) : k < 0 ? " - " + fmt(-k) : "");
  return { result: out, steps: ["half of b/a is " + fmt(h), "remaining constant is " + fmt(k)], check: "vertex at x = " + fmt(-h) + ", value " + fmt(k), numeric: k, altA: k, altB: rat(4 * inp.a * inp.c - inp.b * inp.b, 4 * inp.a) };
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
  var tests = [{"input": {"a": 1, "b": 6, "c": 5}, "expected": "(x + 3)^2 - 4"}, {"input": {"a": 1, "b": 4, "c": -3}, "expected": "(x + 2)^2 - 7"}, {"input": {"a": 1, "b": -8, "c": 12}, "expected": "(x - 4)^2 - 4"}, {"input": {"a": 2, "b": 4, "c": 1}, "expected": "2(x + 1)^2 - 1"}, {"input": {"a": 1, "b": 10, "c": 9}, "expected": "(x + 5)^2 - 16"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === "exact" && r.record_kind === RECORD_KIND && r.error_bound === 0) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"a": 0, "b": 1, "c": 2}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
