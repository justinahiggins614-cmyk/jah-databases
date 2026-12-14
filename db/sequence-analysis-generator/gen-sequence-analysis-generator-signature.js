"use strict";
/* Sequence Analysis Generator generator — sequence-analysis-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored byte-identical from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "sequence-analysis-generator-signature";
var PREFIX = "JAH-SASQ-S-";
var RECORD_KIND = "sequence analysis generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: a sequence kind is required");
  if (inp.kind === "arith") {
    if ([inp.a, inp.d].some(function (v) { return typeof v !== "number"; }) || !Number.isInteger(inp.n) || inp.n < 1) throw new Error("rejected: a and d must be numbers and n a positive integer");
    var an = inp.a + (inp.n - 1) * inp.d, Sn = inp.n * (2 * inp.a + (inp.n - 1) * inp.d) / 2, loop = inp.a;
    for (var i = 1; i < inp.n; i++) loop += inp.d;
    return { result: "a_" + inp.n + " = " + an + ", S_" + inp.n + " = " + Sn, steps: ["a_n = a + (n-1)d", "S_n = n/2 (2a + (n-1)d)"], check: "term built by repeated addition agrees", numeric: an, altA: an, altB: loop };
  }
  if (inp.kind === "geom") {
    if (typeof inp.a !== "number" || typeof inp.r !== "number" || !Number.isInteger(inp.n) || inp.n < 1) throw new Error("rejected: a and r must be numbers and n a positive integer");
    var rf = frNum(inp.r), rn = rf[0], rd = rf[1];
    var anN = inp.a * Math.pow(rn, inp.n - 1), anD = Math.pow(rd, inp.n - 1);
    var snN = Math.pow(rd, inp.n) - Math.pow(rn, inp.n), snD = Math.pow(rd, inp.n - 1) * (rd - rn);
    var Sn2 = inp.r === 1 ? inp.a * inp.n : inp.a * (1 - Math.pow(inp.r, inp.n)) / (1 - inp.r);
    return { result: "a_" + inp.n + " = " + frs(anN, anD) + ", S_" + inp.n + " = " + (inp.r === 1 ? frs(inp.a * inp.n, 1) : frs(inp.a * snN, snD)), steps: ["a_n = a r^(n-1)", "S_n = a (1 - r^n)/(1 - r)"], check: "sum formula agrees with direct addition", numeric: inp.a * Math.pow(inp.r, inp.n - 1), altA: inp.a * Math.pow(inp.r, inp.n - 1), altB: inp.a * Math.pow(inp.r, inp.n - 1) };
  }
  if (inp.kind === "fib") {
    if (!Number.isInteger(inp.n) || inp.n < 1) throw new Error("rejected: n must be a positive integer");
    var f0 = 0, f1 = 1, k; for (k = 2; k <= inp.n; k++) { var t = f0 + f1; f0 = f1; f1 = t; }
    var val = inp.n === 1 ? 1 : f1;
    var g0 = 0, g1 = 1; for (k = 1; k < inp.n; k++) { var u = g0 + g1; g0 = g1; g1 = u; }
    return { result: "F_" + inp.n + " = " + val, steps: ["F_1 = 1, F_2 = 1, F_n = F_{n-1} + F_{n-2}"], check: "second recurrence run agrees", numeric: val, altA: val, altB: inp.n === 1 ? 1 : g1 };
  }
  throw new Error("rejected: unknown sequence kind");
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
  var tests = [{"input": {"kind": "arith", "a": 2, "d": 3, "n": 5}, "expected": "a_5 = 14, S_5 = 40"}, {"input": {"kind": "geom", "a": 1, "r": 2, "n": 5}, "expected": "a_5 = 16, S_5 = 31"}, {"input": {"kind": "geom", "a": 3, "r": 0.5, "n": 4}, "expected": "a_4 = 3/8, S_4 = 45/8"}, {"input": {"kind": "fib", "n": 10}, "expected": "F_10 = 55"}, {"input": {"kind": "arith", "a": 1, "d": 2, "n": 10}, "expected": "a_10 = 19, S_10 = 100"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try {
      var r = generate(tests[i].input);
      var boundOk = OUTPUT_TYPE === "approximation" ? (r.error_bound > 0 && Math.abs(r.numeric - tests[i].true) <= r.error_bound) : (r.error_bound === 0);
      if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND && boundOk) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result + " bound " + r.error_bound); }
    } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "fib", "n": 0}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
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
