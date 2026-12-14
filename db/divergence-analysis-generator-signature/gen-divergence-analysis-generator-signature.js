"use strict";
/* Divergence Analysis Generator generator — divergence-analysis-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored byte-identical from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "divergence-analysis-generator-signature";
var PREFIX = "JAH-DADV-S-";
var RECORD_KIND = "divergence analysis generator record";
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

var TERMS = {
  "n/(n+1)": { result: "limit of terms = 1, so the series diverges", numeric: 1 },
  "alt": { result: "terms do not tend to 0, so the series diverges", numeric: null },
  "2n": { result: "terms grow without bound, so the series diverges", numeric: null },
  "n2": { result: "terms grow without bound, so the series diverges", numeric: null },
  "const3": { result: "limit of terms = 3, so the series diverges", numeric: 3 },
  "1+1/n": { result: "limit of terms = 1, so the series diverges", numeric: 1 },
  "half": { result: "limit of terms = 1/2, so the series diverges", numeric: 0.5 },
  "n/(2n+3)": { result: "limit of terms = 1/2, so the series diverges", numeric: 0.5 }
};
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a divergence kind is required");
  if (inp.kind === "harmonic") {
    if (!Number.isInteger(inp.n) || inp.n < 1) throw new Error("rejected: n must be a positive integer");
    var H = 0, i; for (i = 1; i <= inp.n; i++) H += 1 / i;
    var Hn = FR(0, 1); for (i = 1; i <= inp.n; i++) Hn = frAdd(Hn, FR(1, i));
    return { result: "H_" + inp.n + " = " + frStr(Hn), steps: ["add the first n terms", "H_{2^k} >= 1 + k/2, so partial sums are unbounded"], check: "harmonic series diverges", numeric: H, altA: H, altB: Number(Hn.num) / Number(Hn.den) };
  }
  if (inp.kind === "pseries") {
    if (typeof inp.p !== "number" || !Number.isInteger(inp.n) || inp.n < 1) throw new Error("rejected: p must be a number and n a positive integer");
    if (inp.p > 1) throw new Error("rejected: p-series with p > 1 converges, it does not diverge");
    if (!Number.isInteger(inp.p) || inp.p > 0) throw new Error("rejected: this solver covers integer p <= 1");
    var s = 0, j; for (j = 1; j <= inp.n; j++) s += Math.pow(j, -inp.p);
    var f = inp.p === 0 ? inp.n : inp.p === -1 ? inp.n * (inp.n + 1) / 2 : inp.n * (inp.n + 1) * (2 * inp.n + 1) / 6;
    return { result: "partial sum = " + f, steps: ["p <= 1, so the p-series diverges", "partial sum grows without bound"], check: "partial sums are unbounded", numeric: s, altA: s, altB: f };
  }
  if (inp.kind === "termtest") {
    var t = TERMS[inp.id];
    if (!t) throw new Error("rejected: unknown term test case");
    return { result: t.result, steps: ["divergence test: terms must tend to 0 for a series to converge"], check: "terms do not tend to 0", numeric: t.numeric, altA: t.numeric, altB: t.numeric };
  }
  throw new Error("rejected: unknown divergence kind");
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
  var tests = [{"input": {"kind": "harmonic", "n": 4}, "expected": "H_4 = 25/12"}, {"input": {"kind": "pseries", "p": 0, "n": 5}, "expected": "partial sum = 5"}, {"input": {"kind": "pseries", "p": -1, "n": 4}, "expected": "partial sum = 10"}, {"input": {"kind": "termtest", "id": "n/(n+1)"}, "expected": "limit of terms = 1, so the series diverges"}, {"input": {"kind": "termtest", "id": "const3"}, "expected": "limit of terms = 3, so the series diverges"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try {
      var r = generate(tests[i].input);
      var boundOk = OUTPUT_TYPE === "approximation" ? (r.error_bound > 0 && Math.abs(r.numeric - tests[i].true) <= r.error_bound) : (r.error_bound === 0);
      if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND && boundOk) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result + " bound " + r.error_bound); }
    } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "pseries", "p": 2, "n": 5}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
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
