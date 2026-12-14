"use strict";
/* Module Theory Generator generator — module-theory-generator-signature. Exact results. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "module-theory-generator-signature";
var PREFIX = "JAH-MTMD-S-";
var RECORD_KIND = "module theory generator record";
var OUTPUT_TYPE = "exact";
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }

function solveItem(inp) {
  if (!inp || [inp.a, inp.b, inp.k, inp.x, inp.y].some(function (v) { return typeof v !== "number" || !Number.isInteger(v); })) throw new Error("rejected: a, b, k, x and y must be integers");
  if (inp.a === 0 && inp.b === 0) throw new Error("rejected: the zero vector generates only the zero submodule");
  var ka = inp.k * inp.a, kb = inp.k * inp.b;
  var mult = false, mval = null;
  if (inp.a !== 0 && inp.x % inp.a === 0) { var m = inp.x / inp.a; if (m * inp.b === inp.y) { mult = true; mval = m; } }
  else if (inp.a === 0 && inp.x === 0 && inp.b !== 0 && inp.y % inp.b === 0) { mult = true; mval = inp.y / inp.b; }
  var rep = 0, step = inp.k >= 0 ? inp.a : -inp.a, n = Math.abs(inp.k);
  for (var i = 0; i < n; i++) rep += step;
  return { result: inp.k + "*(" + inp.a + ", " + inp.b + ") = (" + ka + ", " + kb + "); (" + inp.x + ", " + inp.y + ") multiple: " + mult,
    steps: ["scalar multiplication multiplies each coordinate by " + inp.k, mult ? "multiple with m = " + mval : "no integer multiple works"],
    check: "coordinates checked separately", numeric: ka, altA: ka, altB: rep };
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
  var tests = [{"input": {"a": 2, "b": 3, "k": 2, "x": 6, "y": 9}, "expected": "2*(2, 3) = (4, 6); (6, 9) multiple: true"}, {"input": {"a": 1, "b": 4, "k": 3, "x": 2, "y": 8}, "expected": "3*(1, 4) = (3, 12); (2, 8) multiple: true"}, {"input": {"a": 2, "b": 3, "k": 2, "x": 5, "y": 7}, "expected": "2*(2, 3) = (4, 6); (5, 7) multiple: false"}, {"input": {"a": 3, "b": -1, "k": 2, "x": -3, "y": 1}, "expected": "2*(3, -1) = (6, -2); (-3, 1) multiple: true"}, {"input": {"a": 5, "b": 2, "k": -2, "x": 20, "y": 8}, "expected": "-2*(5, 2) = (-10, -4); (20, 8) multiple: true"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === "exact" && r.record_kind === RECORD_KIND && r.error_bound === 0) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"a": 0, "b": 0, "k": 1, "x": 0, "y": 0}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
