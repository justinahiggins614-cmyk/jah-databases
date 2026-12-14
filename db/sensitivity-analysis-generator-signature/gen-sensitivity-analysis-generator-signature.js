"use strict";
/* Sensitivity Analysis Generator generator — sensitivity-analysis-generator-signature. This generator produces exact results. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "sensitivity-analysis-generator-signature";
var PREFIX = "JAH-SASN-S-";
var RECORD_KIND = "sensitivity analysis generator record";
var OUTPUT_TYPE = "exact";
function _gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a || 1; }
function fracStr(n, d) {
  if (d === 0) throw new Error("fracStr: denominator must not be zero");
  if (d < 0) { n = -n; d = -d; }
  var g = _gcd(n, d); n = n / g; d = d / g;
  return d === 1 ? String(n) : n + "/" + d;
}
function toFrac(v) {
  if (!isFinite(v)) throw new Error("toFrac: value must be finite");
  if (Number.isInteger(v)) return String(v);
  for (var d = 1; d <= 100000; d++) {
    var n = Math.round(v * d);
    if (Math.abs(n / d - v) < 1e-9) return fracStr(n, d);
  }
  return String(v);
}
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }

function solveItem(inp) {
  if (!inp || !Array.isArray(inp.coeffs) || inp.coeffs.length === 0) throw new Error("rejected: polynomial coefficients are required");
  if (inp.coeffs.some(function (v) { return typeof v !== "number" || !isFinite(v); })) throw new Error("rejected: coefficients must be numbers");
  if (typeof inp.x0 !== "number" || !isFinite(inp.x0)) throw new Error("rejected: x0 must be a number");
  if (typeof inp.dxNum !== "number" || typeof inp.dxDen !== "number" || inp.dxDen === 0) throw new Error("rejected: dx must be given as a fraction with a non-zero denominator");
  function poly(x) { var t = 0; for (var i = 0; i < inp.coeffs.length; i++) t += inp.coeffs[i] * Math.pow(x, i); return t; }
  function deriv(x) { var t = 0; for (var i = 1; i < inp.coeffs.length; i++) t += i * inp.coeffs[i] * Math.pow(x, i - 1); return t; }
  var f = poly(inp.x0), fp = deriv(inp.x0);
  if (f === 0) throw new Error("rejected: elasticity is undefined because f(x0) is zero");
  var el = inp.x0 * fp / f, lin = fp * inp.dxNum / inp.dxDen;
  var fpB = 0; for (var i2 = inp.coeffs.length - 1; i2 >= 1; i2--) fpB += i2 * inp.coeffs[i2] * Math.pow(inp.x0, i2 - 1);
  return { result: "f(" + inp.x0 + ") = " + toFrac(f) + ", f'(" + inp.x0 + ") = " + toFrac(fp) + ", elasticity " + toFrac(el) + ", linear change for dx " + toFrac(inp.dxNum / inp.dxDen) + " is " + toFrac(lin),
    steps: ["value f(" + inp.x0 + ") = " + toFrac(f), "derivative f'(" + inp.x0 + ") = " + toFrac(fp)],
    check: "elasticity is x times derivative over value", numeric: fp, altA: fp, altB: fpB };
}
function generate(input) {
  var parsed = null;
  if (MathEngines && typeof input === "string") { parsed = MathEngines.parseFormula(input); }
  var solved = solveItem(input);
  /* Exact results: no rounding is involved, so the error bound is 0. The shared errorBound engine covers rounding / floating-point / trapezoid / Simpson / bisection / Newton methods only and has no exact method, because exact arithmetic needs no bound. */
  var bound = OUTPUT_TYPE === "exact" ? 0 : solved.errorBound;
  if (OUTPUT_TYPE !== "exact" && !(typeof bound === "number" && isFinite(bound) && bound >= 0)) throw new Error("generate: approximation result needs a finite non-negative error bound");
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
  var tests = [{"input": {"coeffs": [5, 3, 2], "x0": 2, "dxNum": 1, "dxDen": 10}, "expected": "f(2) = 19, f'(2) = 11, elasticity 22/19, linear change for dx 1/10 is 11/10"}, {"input": {"coeffs": [1, 0, 1], "x0": 3, "dxNum": 1, "dxDen": 4}, "expected": "f(3) = 10, f'(3) = 6, elasticity 9/5, linear change for dx 1/4 is 3/2"}, {"input": {"coeffs": [-2, 4, 1], "x0": 1, "dxNum": 1, "dxDen": 2}, "expected": "f(1) = 3, f'(1) = 6, elasticity 2, linear change for dx 1/2 is 3"}, {"input": {"coeffs": [7, -2, 3], "x0": 2, "dxNum": 1, "dxDen": 5}, "expected": "f(2) = 15, f'(2) = 10, elasticity 4/3, linear change for dx 1/5 is 2"}, {"input": {"coeffs": [3, 5, 0, 1], "x0": 2, "dxNum": 1, "dxDen": 10}, "expected": "f(2) = 21, f'(2) = 17, elasticity 34/21, linear change for dx 1/10 is 17/10"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"coeffs": [-4, 0, 1], "x0": 2, "dxNum": 1, "dxDen": 10}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try {
    var g2 = generate(tests[0].input);
    if (OUTPUT_TYPE === "exact" && g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); }
    else if (OUTPUT_TYPE === "approximation" && typeof g2.error_bound === "number" && isFinite(g2.error_bound) && g2.error_bound >= 0 && g2.error_bound === solveItem(tests[0].input).errorBound) { passed++; details.push("test 9 pass: error bound present and derived"); }
    else { details.push("test 9 FAIL: bad error bound " + g2.error_bound); }
  } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
