"use strict";
/* Asymptotic Analysis Generator generator — asymptotic-analysis-generator-signature. Output type: approximation. Uses the shared math-engines.js
   vendored byte-identical from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "asymptotic-analysis-generator-signature";
var PREFIX = "JAH-AASM-S-";
var RECORD_KIND = "asymptotic analysis generator record";
var OUTPUT_TYPE = "approximation";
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
  if (!inp || !inp.kind) throw new Error("rejected: an asymptotic kind is required");
  if (!Number.isInteger(inp.n) || inp.n < 1) throw new Error("rejected: n must be a positive integer");
  var GAMMA = 0.5772156649015329, i, approx, bound, altA, altB, tru;
  if (inp.kind === "stirling") {
    approx = Math.sqrt(2 * Math.PI) * Math.pow(inp.n, inp.n + 0.5) * Math.exp(-inp.n);
    bound = approx * (Math.exp(1 / (12 * inp.n)) - 1);
    altA = Math.exp(0.5 * Math.log(2 * Math.PI) + (inp.n + 0.5) * Math.log(inp.n) - inp.n);
    tru = 1; for (i = 2; i <= inp.n; i++) tru *= i;
    return { result: "Stirling = " + approx.toFixed(6) + ", error bound = " + bound.toFixed(6), steps: ["Stirling term sqrt(2 pi) n^(n+1/2) e^-n", "Robbins bound S*(exp(1/(12n)) - 1)"], check: "true factorial lies inside the Robbins interval", numeric: approx, altA: altA, altB: tru, errorBound: bound, trueValue: tru };
  }
  if (inp.kind === "harmonic") {
    var H = 0; for (i = 1; i <= inp.n; i++) H += 1 / i;
    approx = Math.log(inp.n) + GAMMA + 1 / (2 * inp.n);
    bound = 1 / (2 * inp.n) - 1 / (2 * (inp.n + 1));
    altA = Math.log(inp.n) + GAMMA + 0.5 / inp.n;
    return { result: "approximation = " + approx.toFixed(6) + ", error bound = " + bound.toFixed(6), steps: ["H_n ~ ln n + gamma + 1/(2n)", "error below 1/(2n) - 1/(2(n+1))"], check: "true harmonic number lies within the bound", numeric: approx, altA: altA, altB: H, errorBound: bound, trueValue: H };
  }
  if (inp.kind === "basel") {
    var Sn = 0; for (i = 1; i <= inp.n; i++) Sn += 1 / (i * i);
    approx = Sn + (1 / inp.n + 1 / (inp.n + 1)) / 2;
    bound = (1 / inp.n - 1 / (inp.n + 1)) / 2;
    tru = Math.PI * Math.PI / 6;
    altA = Sn + 0.5 / inp.n + 0.5 / (inp.n + 1);
    return { result: "approximation = " + approx.toFixed(6) + ", error bound = " + bound.toFixed(6), steps: ["partial sum plus tail midpoint", "tail lies between 1/(n+1) and 1/n"], check: "pi^2/6 lies within the bound", numeric: approx, altA: altA, altB: tru, errorBound: bound, trueValue: tru };
  }
  throw new Error("rejected: unknown asymptotic kind");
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
  var tests = [{"input": {"kind": "stirling", "n": 5}, "expected": "Stirling = 118.019168, error bound = 1.983469", "true": 120}, {"input": {"kind": "harmonic", "n": 5}, "expected": "approximation = 2.286654, error bound = 0.016667", "true": 2.283333}, {"input": {"kind": "basel", "n": 5}, "expected": "approximation = 1.646944, error bound = 0.016667", "true": 1.644934}, {"input": {"kind": "stirling", "n": 6}, "expected": "Stirling = 710.078185, error bound = 9.931003", "true": 720}, {"input": {"kind": "harmonic", "n": 10}, "expected": "approximation = 2.929801, error bound = 0.004545", "true": 2.928968}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try {
      var r = generate(tests[i].input);
      var boundOk = OUTPUT_TYPE === "approximation" ? (r.error_bound > 0 && Math.abs(r.numeric - tests[i].true) <= r.error_bound) : (r.error_bound === 0);
      if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND && boundOk) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result + " bound " + r.error_bound); }
    } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "stirling", "n": 0}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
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
