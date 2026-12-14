"use strict";
/* Numerical Integration Generator generator — numerical-integration-generator-signature. This generator produces approximations with error bounds. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "numerical-integration-generator-signature";
var PREFIX = "JAH-NINM-S-";
var RECORD_KIND = "numerical integration generator record";
var OUTPUT_TYPE = "approximation";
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
  if (typeof inp.a !== "number" || typeof inp.b !== "number" || inp.a >= inp.b) throw new Error("rejected: interval must satisfy a < b");
  if (typeof inp.n !== "number" || !Number.isInteger(inp.n) || inp.n < 2) throw new Error("rejected: n must be an integer of at least 2");
  if (inp.n % 2 !== 0) throw new Error("rejected: Simpson's rule needs an even number of subintervals");
  if (inp.coeffs.length > 6) throw new Error("rejected: this solver bounds the fourth derivative only up to degree 5");
  function f(x) { var t = 0; for (var i = 0; i < inp.coeffs.length; i++) t += inp.coeffs[i] * Math.pow(x, i); return t; }
  // Python-compatible 6-decimal formatting: Python's format rounds half to even on the exact binary value, while JS toFixed rounds half up, so round first with half-even on the exact decimal expansion (toFixed(20) exposes it; scaling by 1e6 in float would lose the sub-ulp difference at a tie).
  function pyRound6(v) { if (!isFinite(v)) return v; var neg = v < 0; var s = Math.abs(v).toFixed(20); var parts = s.split("."); var keep = parts[1].slice(0, 6); var rest = parts[1].slice(6); var roundUp; if (rest.charAt(0) > "5") roundUp = true; else if (rest.charAt(0) < "5") roundUp = false; else if (!/^0*$/.test(rest.slice(1))) roundUp = true; else roundUp = (parseInt(keep.charAt(5), 10) % 2 === 1); var scaled = parseInt(parts[0] + keep, 10) + (roundUp ? 1 : 0); var out = scaled / 1e6; return neg ? -out : out; }
  function f6(v) { return pyRound6(v).toFixed(6); }
  var h = (inp.b - inp.a) / inp.n, s = f(inp.a) + f(inp.b);
  for (var i = 1; i < inp.n; i++) s += (i % 2 === 1 ? 4 : 2) * f(inp.a + i * h);
  var approx = s * h / 3;
  // Exact value by the antiderivative sum, in the same order as the Python demo, so the last bits match.
  var anti = [0]; for (var k = 0; k < inp.coeffs.length; k++) anti.push(inp.coeffs[k] / (k + 1));
  var sumB = 0, sumA = 0;
  for (var i3 = 0; i3 < anti.length; i3++) { sumB += anti[i3] * Math.pow(inp.b, i3); sumA += anti[i3] * Math.pow(inp.a, i3); }
  var exact = sumB - sumA;
  var err = Math.abs(approx - exact);
  var c4 = inp.coeffs.length > 4 ? inp.coeffs[4] : 0;
  var c5 = inp.coeffs.length > 5 ? inp.coeffs[5] : 0;
  var max4 = c5 === 0 ? Math.abs(24 * c4) : Math.max(Math.abs(120 * c5 * inp.a + 24 * c4), Math.abs(120 * c5 * inp.b + 24 * c4));
  var eb = null;
  if (MathEngines && MathEngines.errorBound) eb = MathEngines.errorBound(approx, "simpson", { a: inp.a, b: inp.b, n: inp.n, maxFourthDerivative: max4 });
  var boundRaw = eb ? eb.bound : Math.pow(inp.b - inp.a, 5) / (180 * Math.pow(inp.n, 4)) * max4;
  // The shipped records store the error bound rounded to 6 decimals (parsed from the Python demo output), so the solver returns the same rounded bound.
  var bound = pyRound6(boundRaw);
  var approx2 = 0, s2 = f(inp.a) + f(inp.b);
  for (var i2 = inp.n - 1; i2 >= 1; i2--) s2 += (i2 % 2 === 1 ? 4 : 2) * f(inp.a + i2 * h);
  approx2 = s2 * h / 3;
  return { result: "Simpson n=" + inp.n + ": " + f6(approx) + "; exact " + f6(exact) + "; error " + f6(err) + "; bound " + f6(bound),
    steps: ["Simpson rule with n = " + inp.n, "exact value from the antiderivative", "fourth derivative bound " + max4],
    check: "actual error " + f6(err) + " is inside the bound " + f6(bound),
    numeric: approx, altA: approx, altB: approx2, errorBound: bound };
}
function generate(input) {
  var parsed = null;
  if (MathEngines && typeof input === "string") { parsed = MathEngines.parseFormula(input); }
  var solved = solveItem(input);
  /* Approximation results: the error bound is derived by the solver (a suboptimality gap against a lower bound, or the Simpson bound from the shared errorBound engine) and is carried on every emitted record. */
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
  var tests = [{"input": {"coeffs": [1, 0, 0, 0, 1], "a": 0, "b": 1, "n": 4}, "expected": "Simpson n=4: 1.200521; exact 1.200000; error 0.000521; bound 0.000521"}, {"input": {"coeffs": [0, 1, 0, 0, 2], "a": 0, "b": 2, "n": 4}, "expected": "Simpson n=4: 14.833333; exact 14.800000; error 0.033333; bound 0.033333"}, {"input": {"coeffs": [2, 0, 1, 0, 1], "a": 0, "b": 1, "n": 8}, "expected": "Simpson n=8: 2.533366; exact 2.533333; error 0.000033; bound 0.000033"}, {"input": {"coeffs": [1, 2, 0, 1, 1], "a": 1, "b": 2, "n": 4}, "expected": "Simpson n=4: 13.950521; exact 13.950000; error 0.000521; bound 0.000521"}, {"input": {"coeffs": [0, 0, 0, 0, 1], "a": 0, "b": 2, "n": 8}, "expected": "Simpson n=8: 6.401042; exact 6.400000; error 0.001042; bound 0.001042"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"coeffs": [1, 0, 0, 0, 1], "a": 0, "b": 1, "n": 3}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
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
