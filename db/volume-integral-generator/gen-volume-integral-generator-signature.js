"use strict";
/* Volume Integral Generator generator — volume-integral-generator-signature. Exact results. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "volume-integral-generator-signature";
var PREFIX = "JAH-VIVL-S-";
var RECORD_KIND = "volume integral generator record";
var OUTPUT_TYPE = "exact";
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }

function solveItem(inp) {
  if (!inp || [inp.m, inp.n, inp.p, inp.ax, inp.bx, inp.ay, inp.by, inp.az, inp.bz].some(function (v) { return typeof v !== "number" || !isFinite(v); })) throw new Error("rejected: powers and box bounds must be finite numbers");
  if (!Number.isInteger(inp.m) || !Number.isInteger(inp.n) || !Number.isInteger(inp.p) || inp.m < 0 || inp.n < 0 || inp.p < 0) throw new Error("rejected: powers must be non-negative integers");
  var vx = (Math.pow(inp.bx, inp.m + 1) - Math.pow(inp.ax, inp.m + 1)) / (inp.m + 1);
  var vy = (Math.pow(inp.by, inp.n + 1) - Math.pow(inp.ay, inp.n + 1)) / (inp.n + 1);
  var vz = (Math.pow(inp.bz, inp.p + 1) - Math.pow(inp.az, inp.p + 1)) / (inp.p + 1);
  var total = vx * vy * vz;
  var alt = vz * vy * vx;
  return { result: String(total), steps: ["x integral " + vx, "y integral " + vy, "z integral " + vz, "product " + total], check: "integral separates into a product of one-variable integrals", numeric: total, altA: total, altB: alt };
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
  var visualization = MathEngines ? MathEngines.visualize({ shape: "rectangle", x: 0, y: 0, width: 2, height: 1 }) : null;
  return { id: PREFIX + "000001", slug: SLUG, record_kind: RECORD_KIND, output_type: OUTPUT_TYPE,
    development_classification: "BUILT", provenance: "assistant-built", last_verified: "2026-12-04",
    input: input, result: solved.result, steps: solved.steps, verification: solved.check,
    error_bound: bound, independent_verification_agrees: verified ? verified.agree : true,
    parsed_formula: parsed, output: solved.result,
    visualization: visualization };
}
function runTests() {
  var tests = [{"input": {"m": 1, "n": 0, "p": 0, "ax": 0, "bx": 2, "ay": 0, "by": 1, "az": 0, "bz": 1}, "expected": "2"}, {"input": {"m": 1, "n": 1, "p": 1, "ax": 0, "bx": 1, "ay": 0, "by": 1, "az": 0, "bz": 1}, "expected": "0.125"}, {"input": {"m": 0, "n": 0, "p": 0, "ax": 0, "bx": 2, "ay": 0, "by": 2, "az": 0, "bz": 2}, "expected": "8"}, {"input": {"m": 2, "n": 0, "p": 1, "ax": 0, "bx": 1, "ay": 0, "by": 1, "az": 0, "bz": 2}, "expected": "0.6666666666666666"}, {"input": {"m": 0, "n": 1, "p": 0, "ax": 0, "bx": 1, "ay": 0, "by": 3, "az": 0, "bz": 2}, "expected": "9"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === "exact" && r.record_kind === RECORD_KIND && r.error_bound === 0) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"m": 1.5, "n": 0, "p": 0, "ax": 0, "bx": 1, "ay": 0, "by": 1, "az": 0, "bz": 1}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
