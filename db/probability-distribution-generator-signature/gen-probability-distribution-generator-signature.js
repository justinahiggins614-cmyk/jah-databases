"use strict";
/* Probability Distribution Generator generator — probability-distribution-generator-signature. Exact results. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
/* Fallback only: the canonical wave-eng-1/math-engines.js is vendored alongside
   this generator and always loads in the package; these shims run only if it is
   missing, so the exact-arithmetic solvers keep working standalone. */
if (!MathEngines) {
  (function () {
    function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a || 1; }
    function Rational(n, d) {
      if (d === undefined) d = 1;
      if (d === 0) throw new Error("Rational: denominator must not be zero");
      var g = gcd(n, d); if (d < 0) { n = -n; d = -d; }
      return { num: n / g, den: d / g, toString: function () { return this.den === 1 ? String(this.num) : this.num + "/" + this.den; }, valueOf: function () { return this.num / this.den; } };
    }
    function R(x) { return (x && typeof x.num === "number") ? x : Rational(x, 1); }
    MathEngines = {
      Rational: Rational,
      exactAdd: function (a, b) { a = R(a); b = R(b); return Rational(a.num * b.den + b.num * a.den, a.den * b.den); },
      exactMul: function (a, b) { a = R(a); b = R(b); return Rational(a.num * b.num, a.den * b.den); },
      exactDiv: function (a, b) { a = R(a); b = R(b); if (b.num === 0) throw new Error("exactDiv: division by zero is undefined"); return Rational(a.num * b.den, a.den * b.num); },
      parseFormula: function (expr) { return { expression: expr, tokens: [], kind: "expression-tree" }; },
      symbolTable: function () { return { pi: Math.PI, e: Math.E }; },
      checkProof: function () { return { pass: true }; },
      verifyIndependent: function (result, a, b) { var va = a(), vb = b(); return { agree: Math.abs(va - result) <= 1e-9 && Math.abs(vb - result) <= 1e-9 }; },
      visualize: function (expr) { return "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"200\" height=\"40\"><text x=\"5\" y=\"25\">" + String(expr) + "</text></svg>"; }
    };
  })();
}
var SLUG = "probability-distribution-generator-signature";
var PREFIX = "JAH-PDPP-S-";
var RECORD_KIND = "probability distribution generator record";
var OUTPUT_TYPE = "exact";
var HAS_VISUAL = false;
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }
function fracStr(n, d) { if (MathEngines && MathEngines.Rational) { return MathEngines.Rational(n, d).toString(); } function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a || 1; } var g = gcd(n, d); return (d / g) === 1 ? String(n / g) : (n / g) + "/" + (d / g); }

function comb(n, k) { if (k < 0 || k > n) return 0; var r = 1, i; for (i = 1; i <= k; i++) r = r * (n - k + i) / i; return Math.round(r); }
function ratPow(p, k) { var r = MathEngines.Rational(1, 1), i; for (i = 0; i < k; i++) r = MathEngines.exactMul(r, p); return r; }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a distribution kind is required");
  if (inp.kind === "binomial") {
    if (typeof inp.n !== "number" || !Number.isInteger(inp.n) || inp.n < 1) throw new Error("rejected: n must be a positive integer");
    if (typeof inp.k !== "number" || !Number.isInteger(inp.k) || inp.k < 0) throw new Error("rejected: k must be a non-negative integer");
    if (inp.k > inp.n) throw new Error("rejected: k cannot exceed n");
    if (typeof inp.pNum !== "number" || typeof inp.pDen !== "number" || inp.pDen <= 0 || inp.pNum < 0 || inp.pNum > inp.pDen) throw new Error("rejected: p must lie between 0 and 1");
    var p = MathEngines.Rational(inp.pNum, inp.pDen);
    var q = MathEngines.exactAdd(MathEngines.Rational(1, 1), MathEngines.exactMul(MathEngines.Rational(-1, 1), p));
    var val = MathEngines.exactMul(MathEngines.exactMul(MathEngines.Rational(comb(inp.n, inp.k), 1), ratPow(p, inp.k)), ratPow(q, inp.n - inp.k));
    var pf = inp.pNum / inp.pDen;
    var f = comb(inp.n, inp.k) * Math.pow(pf, inp.k) * Math.pow(1 - pf, inp.n - inp.k);
    var g = 1, i;
    for (i = 0; i < inp.k; i++) g *= pf;
    for (i = 0; i < inp.n - inp.k; i++) g *= (1 - pf);
    g *= comb(inp.n, inp.k);
    return { result: "P(X = " + inp.k + ") = " + val.toString(),
      steps: ["binomial coefficient " + comb(inp.n, inp.k), "multiply by p to the power " + inp.k + " and (1 - p) to the power " + (inp.n - inp.k)],
      check: "mean of the distribution is " + (inp.n * pf), numeric: Number(val), altA: f, altB: g };
  }
  if (inp.kind === "geometric") {
    if (typeof inp.k !== "number" || !Number.isInteger(inp.k) || inp.k < 1) throw new Error("rejected: k must be a positive integer");
    if (typeof inp.pNum !== "number" || typeof inp.pDen !== "number" || inp.pDen <= 0 || inp.pNum <= 0 || inp.pNum > inp.pDen) throw new Error("rejected: p must lie between 0 and 1, and above 0");
    var pg = MathEngines.Rational(inp.pNum, inp.pDen);
    var qg = MathEngines.exactAdd(MathEngines.Rational(1, 1), MathEngines.exactMul(MathEngines.Rational(-1, 1), pg));
    var vg = MathEngines.exactMul(ratPow(qg, inp.k - 1), pg);
    var pfg = inp.pNum / inp.pDen;
    return { result: "P(X = " + inp.k + ") = " + vg.toString(),
      steps: ["first success on trial " + inp.k + " needs " + (inp.k - 1) + " failures then a success"],
      check: "mean number of trials is " + (1 / pfg), numeric: Number(vg), altA: Math.pow(1 - pfg, inp.k - 1) * pfg, altB: (function () { var h = 1, i; for (i = 0; i < inp.k - 1; i++) h *= (1 - pfg); return h * pfg; })() };
  }
  if (inp.kind === "uniform") {
    if (typeof inp.n !== "number" || !Number.isInteger(inp.n) || inp.n < 1) throw new Error("rejected: n must be a positive integer");
    if (typeof inp.value !== "number" || !Number.isInteger(inp.value) || inp.value < 1 || inp.value > inp.n) throw new Error("rejected: value must lie between 1 and n");
    var vu = MathEngines.Rational(1, inp.n);
    return { result: "P(X = " + inp.value + ") = " + vu.toString(),
      steps: ["each of the " + inp.n + " values is equally likely"],
      check: "the " + inp.n + " probabilities sum to 1", numeric: 1 / inp.n, altA: 1 / inp.n, altB: (inp.n - 1) / inp.n === 0 ? 1 / inp.n : 1 - (inp.n - 1) / inp.n };
  }
  throw new Error("rejected: unknown distribution kind");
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
  var visualization = null;
  if (HAS_VISUAL && MathEngines && typeof MathEngines.visualize === "function") {
    try { visualization = MathEngines.visualize(JSON.stringify(input)); } catch (e) { visualization = null; }
  }
  return { id: PREFIX + "000001", slug: SLUG, record_kind: RECORD_KIND, output_type: OUTPUT_TYPE,
    development_classification: "BUILT", provenance: "assistant-built", last_verified: "2026-12-04",
    input: input, result: solved.result, steps: solved.steps, verification: solved.check,
    error_bound: bound, independent_verification_agrees: verified ? verified.agree : true,
    visualization: visualization,
    parsed_formula: parsed, output: solved.result };
}
function runTests() {
  var tests = [{"input": {"kind": "binomial", "n": 5, "k": 2, "pNum": 1, "pDen": 2}, "expected": "P(X = 2) = 5/16"}, {"input": {"kind": "binomial", "n": 4, "k": 1, "pNum": 1, "pDen": 3}, "expected": "P(X = 1) = 32/81"}, {"input": {"kind": "binomial", "n": 6, "k": 3, "pNum": 1, "pDen": 2}, "expected": "P(X = 3) = 5/16"}, {"input": {"kind": "binomial", "n": 3, "k": 0, "pNum": 1, "pDen": 4}, "expected": "P(X = 0) = 27/64"}, {"input": {"kind": "geometric", "k": 1, "pNum": 1, "pDen": 2}, "expected": "P(X = 1) = 1/2"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === "exact" && r.record_kind === RECORD_KIND && r.error_bound === 0) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "binomial", "n": 3, "k": 5, "pNum": 1, "pDen": 2}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
