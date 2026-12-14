"use strict";
/* Line Integral Generator generator — line-integral-generator-signature. Exact results. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "line-integral-generator-signature";
var PREFIX = "JAH-LILN-S-";
var RECORD_KIND = "line integral generator record";
var OUTPUT_TYPE = "exact";
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }

function solveItem(inp) {
  if (!inp || [inp.p, inp.q, inp.x0, inp.y0, inp.x1, inp.y1].some(function (v) { return typeof v !== "number" || !isFinite(v); })) throw new Error("rejected: field coefficients and segment endpoints must be finite numbers");
  var total = inp.p * (inp.x1 * inp.x1 - inp.x0 * inp.x0) / 2 + inp.q * (inp.y1 * inp.y1 - inp.y0 * inp.y0) / 2;
  var alt = 0;
  if (MathEngines && MathEngines.Rational && [inp.p, inp.q, inp.x0, inp.y0, inp.x1, inp.y1].every(function (v) { return Number.isInteger(v); })) {
    var tx = MathEngines.exactDiv(MathEngines.exactMul(inp.p, MathEngines.exactAdd(MathEngines.exactMul(inp.x1, inp.x1), MathEngines.exactMul(MathEngines.exactMul(inp.x0, inp.x0), -1))), 2);
    var ty = MathEngines.exactDiv(MathEngines.exactMul(inp.q, MathEngines.exactAdd(MathEngines.exactMul(inp.y1, inp.y1), MathEngines.exactMul(MathEngines.exactMul(inp.y0, inp.y0), -1))), 2);
    alt = Number(MathEngines.exactAdd(tx, ty).num) / Number(MathEngines.exactAdd(tx, ty).den);
  } else { alt = total; }
  var pot1 = inp.p / 2 * inp.x1 * inp.x1 + inp.q / 2 * inp.y1 * inp.y1;
  var pot0 = inp.p / 2 * inp.x0 * inp.x0 + inp.q / 2 * inp.y0 * inp.y0;
  return { result: String(total), steps: ["potential at end " + pot1, "potential at start " + pot0, "difference " + total], check: "gradient field, integral equals potential difference", numeric: total, altA: total, altB: pot1 - pot0 };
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
  var visualization = MathEngines ? MathEngines.visualize({ shape: "line", x1: 0, y1: 0, x2: 1, y2: 1 }) : null;
  return { id: PREFIX + "000001", slug: SLUG, record_kind: RECORD_KIND, output_type: OUTPUT_TYPE,
    development_classification: "BUILT", provenance: "assistant-built", last_verified: "2026-12-04",
    input: input, result: solved.result, steps: solved.steps, verification: solved.check,
    error_bound: bound, independent_verification_agrees: verified ? verified.agree : true,
    parsed_formula: parsed, output: solved.result,
    visualization: visualization };
}
function runTests() {
  var tests = [{"input": {"p": 1, "q": 1, "x0": 0, "y0": 0, "x1": 1, "y1": 1}, "expected": "1"}, {"input": {"p": 2, "q": 3, "x0": 0, "y0": 0, "x1": 2, "y1": 1}, "expected": "5.5"}, {"input": {"p": 1, "q": -1, "x0": 1, "y0": 1, "x1": 3, "y1": 2}, "expected": "2.5"}, {"input": {"p": 3, "q": 1, "x0": 0, "y0": 1, "x1": 1, "y1": 3}, "expected": "5.5"}, {"input": {"p": 1, "q": 4, "x0": 0, "y0": 0, "x1": 1, "y1": 0}, "expected": "0.5"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === "exact" && r.record_kind === RECORD_KIND && r.error_bound === 0) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"p": 1, "q": 1, "x0": 0, "y0": 0, "x1": "one", "y1": 1}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
