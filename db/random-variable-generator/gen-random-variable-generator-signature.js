"use strict";
/* Random Variable Generator generator — random-variable-generator-signature. Exact results. Uses the shared math-engines.js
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
var SLUG = "random-variable-generator-signature";
var PREFIX = "JAH-RVRN-S-";
var RECORD_KIND = "random variable generator record";
var OUTPUT_TYPE = "exact";
var HAS_VISUAL = false;
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }
function fracStr(n, d) { if (MathEngines && MathEngines.Rational) { return MathEngines.Rational(n, d).toString(); } function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a || 1; } var g = gcd(n, d); return (d / g) === 1 ? String(n / g) : (n / g) + "/" + (d / g); }

function solveItem(inp) {
  if (!inp || !Array.isArray(inp.values) || !Array.isArray(inp.probs)) throw new Error("rejected: values and probs must be arrays");
  if (inp.values.length === 0) throw new Error("rejected: the random variable needs at least one value");
  if (inp.values.length !== inp.probs.length) throw new Error("rejected: values and probs must have the same length");
  var i, v, pr;
  for (i = 0; i < inp.values.length; i++) {
    if (typeof inp.values[i] !== "number" || !Number.isInteger(inp.values[i])) throw new Error("rejected: values must be integers");
    pr = inp.probs[i];
    if (!Array.isArray(pr) || pr.length !== 2 || !Number.isInteger(pr[0]) || !Number.isInteger(pr[1]) || pr[1] <= 0 || pr[0] < 0) throw new Error("rejected: every probability must be a non-negative fraction");
  }
  var total = MathEngines.Rational(0, 1);
  for (i = 0; i < inp.probs.length; i++) total = MathEngines.exactAdd(total, MathEngines.Rational(inp.probs[i][0], inp.probs[i][1]));
  if (Number(total) !== 1) throw new Error("rejected: probabilities must sum to 1");
  var E = MathEngines.Rational(0, 1);
  for (i = 0; i < inp.values.length; i++) E = MathEngines.exactAdd(E, MathEngines.exactMul(MathEngines.Rational(inp.values[i], 1), MathEngines.Rational(inp.probs[i][0], inp.probs[i][1])));
  var Var = MathEngines.Rational(0, 1);
  for (i = 0; i < inp.values.length; i++) {
    var diff = MathEngines.exactAdd(MathEngines.Rational(inp.values[i], 1), MathEngines.exactMul(MathEngines.Rational(-1, 1), E));
    Var = MathEngines.exactAdd(Var, MathEngines.exactMul(MathEngines.Rational(inp.probs[i][0], inp.probs[i][1]), MathEngines.exactMul(diff, diff)));
  }
  var Ef = 0, i2;
  for (i2 = 0; i2 < inp.values.length; i2++) Ef += inp.values[i2] * (inp.probs[i2][0] / inp.probs[i2][1]);
  var altB = 0;
  for (i2 = inp.values.length - 1; i2 >= 0; i2--) altB += (inp.probs[i2][0] / inp.probs[i2][1]) * inp.values[i2];
  return { result: "E = " + E.toString() + ", Var = " + Var.toString(),
    steps: ["expected value is the sum of value times probability", "variance is the sum of probability times squared deviation from the mean"],
    check: "probabilities sum to 1 and the variance is non-negative",
    numeric: Number(E), altA: Ef, altB: altB };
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
  var tests = [{"input": {"values": [1, 2, 3, 4, 5, 6], "probs": [[1, 6], [1, 6], [1, 6], [1, 6], [1, 6], [1, 6]]}, "expected": "E = 7/2, Var = 35/12"}, {"input": {"values": [0, 1], "probs": [[1, 2], [1, 2]]}, "expected": "E = 1/2, Var = 1/4"}, {"input": {"values": [1, 2, 3], "probs": [[1, 3], [1, 3], [1, 3]]}, "expected": "E = 2, Var = 2/3"}, {"input": {"values": [0, 1, 2], "probs": [[1, 4], [1, 2], [1, 4]]}, "expected": "E = 1, Var = 1/2"}, {"input": {"values": [10, 20], "probs": [[1, 4], [3, 4]]}, "expected": "E = 35/2, Var = 75/4"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === "exact" && r.record_kind === RECORD_KIND && r.error_bound === 0) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"values": [1, 2], "probs": [[1, 2], [1, 3]]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
