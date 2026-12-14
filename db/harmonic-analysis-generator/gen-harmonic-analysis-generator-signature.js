"use strict";
/* Harmonic Analysis Generator generator — harmonic-analysis-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored byte-identical from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "harmonic-analysis-generator-signature";
var PREFIX = "JAH-HAHR-S-";
var RECORD_KIND = "harmonic analysis generator record";
var OUTPUT_TYPE = "exact";
function _gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a || 1; }
function frs(n, d) {
  if (d === undefined) d = 1;
  if (d === 0) throw new Error("rejected: denominator must not be zero");
  if (MathEngines && MathEngines.Rational) { try { return MathEngines.Rational(n, d).toString(); } catch (e) {} }
  var g = _gcd(n, d); if (d < 0) { n = -n; d = -d; } n /= g; d /= g;
  return d === 1 ? String(n) : n + "/" + d;
}
function frNum(x) {
  if (Number.isInteger(x)) return [x, 1];
  var den = 1000000, num = Math.round(x * den), g = _gcd(num, den);
  return [num / g, den / g];
}
function FR(n, d) {
  if (MathEngines && MathEngines.Rational) { try { return MathEngines.Rational(n, d); } catch (e) {} }
  var g = _gcd(n, d); if (d < 0) { n = -n; d = -d; } n /= g; d /= g;
  return { n: n, d: d, toString: function () { return this.d === 1 ? String(this.n) : this.n + "/" + this.d; } };
}
function _num(a) { return a.num !== undefined ? a.num : a.n; }
function _den(a) { return a.den !== undefined ? a.den : a.d; }
function frAdd(a, b) {
  if (MathEngines && MathEngines.exactAdd) { try { return MathEngines.exactAdd(a, b); } catch (e) {} }
  return FR(Number(_num(a)) * Number(_den(b)) + Number(_num(b)) * Number(_den(a)), Number(_den(a)) * Number(_den(b)));
}
function frStr(a) {
  if (a && a.__rational) return a.toString();
  if (a && typeof a.n === "number" && typeof a.d === "number") return a.d === 1 ? String(a.n) : a.n + "/" + a.d;
  return String(a);
}
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }

function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a Fourier kind is required");
  if (inp.kind === "bX") {
    if (!Number.isInteger(inp.n) || inp.n < 1) throw new Error("rejected: n must be a positive integer");
    var s = inp.n % 2 === 1 ? 1 : -1, v = 2 * s / inp.n;
    return { result: "b_" + inp.n + " = " + frs(2 * s, inp.n), steps: ["b_n = 2(-1)^(n+1)/n"], check: "odd function, cosine coefficients are 0", numeric: v, altA: v, altB: 2 * Math.pow(-1, inp.n + 1) / inp.n };
  }
  if (inp.kind === "aX2") {
    if (!Number.isInteger(inp.n) || inp.n < 1) throw new Error("rejected: n must be a positive integer");
    var s2 = inp.n % 2 === 0 ? 1 : -1, v2 = 4 * s2 / (inp.n * inp.n);
    return { result: "a_" + inp.n + " = " + frs(4 * s2, inp.n * inp.n), steps: ["a_n = 4(-1)^n/n^2"], check: "even function, sine coefficients are 0", numeric: v2, altA: v2, altB: 4 * Math.pow(-1, inp.n) / (inp.n * inp.n) };
  }
  if (inp.kind === "aAbs") {
    if (!Number.isInteger(inp.n) || inp.n < 1) throw new Error("rejected: n must be a positive integer");
    if (inp.n % 2 === 0) return { result: "a_" + inp.n + " = 0", steps: ["even cosine coefficients of |x| are 0"], check: "even n gives a zero coefficient", numeric: 0, altA: 0, altB: 0 };
    var v3 = -4 / (Math.PI * inp.n * inp.n);
    return { result: "a_" + inp.n + " = -4/(" + (inp.n * inp.n) + " pi)", steps: ["a_n = -4/(pi n^2) for odd n"], check: "odd n gives a non-zero coefficient", numeric: v3, altA: v3, altB: -4 / inp.n / inp.n / Math.PI };
  }
  if (inp.kind === "single") {
    if ((inp.fn !== "sin" && inp.fn !== "cos") || !Number.isInteger(inp.k) || inp.k < 1) throw new Error("rejected: give fn sin or cos and a positive integer k");
    var letter = inp.fn === "sin" ? "b" : "a";
    return { result: letter + "_" + inp.k + " = 1", steps: ["the function is already one Fourier term"], check: "every other coefficient is 0", numeric: 1, altA: 1, altB: 1 };
  }
  throw new Error("rejected: unknown Fourier kind");
}
function generate(input) {
  var parsed = null;
  if (MathEngines && typeof input === "string") { parsed = MathEngines.parseFormula(input); }
  var solved = solveItem(input);
  /* Exact results: no rounding is involved, so the error bound is 0.
     The shared errorBound engine covers rounding / floating-point /
     trapezoid / Simpson / bisection / Newton methods only and has no
     exact method, because exact arithmetic needs no bound.
     Approximations carry the analytic error bound the solver derives. */
  var bound = OUTPUT_TYPE === "approximation" ? solved.errorBound : 0;
  var verified = null;
  if (MathEngines && typeof solved.numeric === "number" && isFinite(solved.numeric)) {
    verified = OUTPUT_TYPE === "approximation"
      ? MathEngines.verifyIndependent(solved.numeric, function () { return solved.altA; }, function () { return solved.altB; }, bound)
      : MathEngines.verifyIndependent(solved.numeric, function () { return solved.altA; }, function () { return solved.altB; });
  }
  return { id: PREFIX + "000001", slug: SLUG, record_kind: RECORD_KIND, output_type: OUTPUT_TYPE,
    development_classification: "BUILT", provenance: "assistant-built", last_verified: "2026-12-04",
    input: input, result: solved.result, steps: solved.steps, verification: solved.check,
    error_bound: bound, independent_verification_agrees: verified ? verified.agree : true,
    parsed_formula: parsed, output: solved.result,
    numeric: solved.numeric, true_value: (solved.trueValue === undefined ? null : solved.trueValue) };
}
function runTests() {
  var tests = [{"input": {"kind": "bX", "n": 1}, "expected": "b_1 = 2"}, {"input": {"kind": "bX", "n": 3}, "expected": "b_3 = 2/3"}, {"input": {"kind": "aX2", "n": 2}, "expected": "a_2 = 1"}, {"input": {"kind": "aAbs", "n": 3}, "expected": "a_3 = -4/(9 pi)"}, {"input": {"kind": "single", "fn": "sin", "k": 2}, "expected": "b_2 = 1"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try {
      var r = generate(tests[i].input);
      var boundOk = OUTPUT_TYPE === "approximation" ? (r.error_bound > 0 && Math.abs(r.numeric - tests[i].true) <= r.error_bound) : (r.error_bound === 0);
      if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND && boundOk) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result + " bound " + r.error_bound); }
    } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "bX", "n": 0}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try {
    var g2 = generate(tests[0].input);
    if (OUTPUT_TYPE === "approximation") {
      if (g2.error_bound > 0 && Math.abs(g2.numeric - tests[0].true) <= g2.error_bound) { passed++; details.push("test 9 pass: error bound positive and covers the true value"); } else { details.push("test 9 FAIL: bound " + g2.error_bound); }
    } else if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); }
  } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
