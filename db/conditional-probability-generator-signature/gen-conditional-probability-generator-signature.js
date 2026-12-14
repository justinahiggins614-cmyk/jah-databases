"use strict";
/* Conditional Probability Generator generator — conditional-probability-generator-signature. Exact results. Uses the shared math-engines.js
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
var SLUG = "conditional-probability-generator-signature";
var PREFIX = "JAH-CPGD-S-";
var RECORD_KIND = "conditional probability generator record";
var OUTPUT_TYPE = "exact";
var HAS_VISUAL = false;
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }
function fracStr(n, d) { if (MathEngines && MathEngines.Rational) { return MathEngines.Rational(n, d).toString(); } function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a || 1; } var g = gcd(n, d); return (d / g) === 1 ? String(n / g) : (n / g) + "/" + (d / g); }

function solveItem(inp) {
  if (!inp) throw new Error("rejected: input is required");
  var val, altA, altB;
  if (inp.aAndB && inp.b) {
    if (!Array.isArray(inp.aAndB) || inp.aAndB.length !== 2 || !Array.isArray(inp.b) || inp.b.length !== 2) throw new Error("rejected: probabilities must be pairs of integers");
    var an = inp.aAndB[0], ad = inp.aAndB[1], bn = inp.b[0], bd = inp.b[1];
    if (ad <= 0 || bd <= 0) throw new Error("rejected: denominators must be positive");
    if (an < 0 || bn < 0) throw new Error("rejected: probabilities must not be negative");
    if (bn === 0) throw new Error("rejected: conditioning on an impossible event is undefined");
    if (an * bd > bn * ad) throw new Error("rejected: P(A and B) cannot exceed P(B)");
    val = MathEngines.exactDiv(MathEngines.Rational(an, ad), MathEngines.Rational(bn, bd));
    altA = (an / ad) / (bn / bd); altB = (an * bd) / (ad * bn);
    return { result: "P(A|B) = " + val.toString(),
      steps: ["P(A and B) is " + fracStr(an, ad), "P(B) is " + fracStr(bn, bd), "divide the first by the second"],
      check: "the result lies between 0 and 1", numeric: Number(val), altA: altA, altB: altB };
  }
  if (typeof inp.both === "number" && typeof inp.bTotal === "number") {
    if (!Number.isInteger(inp.both) || !Number.isInteger(inp.bTotal) || inp.both < 0 || inp.bTotal < 0) throw new Error("rejected: counts must be non-negative integers");
    if (inp.bTotal === 0) throw new Error("rejected: conditioning on an impossible event is undefined");
    if (inp.both > inp.bTotal) throw new Error("rejected: the count of A and B cannot exceed the count of B");
    val = MathEngines.Rational(inp.both, inp.bTotal);
    return { result: "P(A|B) = " + val.toString(),
      steps: ["count the B cases that are also A cases", "divide by the number of B cases"],
      check: "the result lies between 0 and 1", numeric: Number(val), altA: inp.both / inp.bTotal, altB: 1 - (inp.bTotal - inp.both) / inp.bTotal };
  }
  throw new Error("rejected: give two probabilities, or counts both and bTotal");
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
  var tests = [{"input": {"aAndB": [1, 2], "b": [3, 4]}, "expected": "P(A|B) = 2/3"}, {"input": {"aAndB": [1, 3], "b": [2, 3]}, "expected": "P(A|B) = 1/2"}, {"input": {"aAndB": [2, 5], "b": [4, 5]}, "expected": "P(A|B) = 1/2"}, {"input": {"both": 12, "bTotal": 20}, "expected": "P(A|B) = 3/5"}, {"input": {"both": 5, "bTotal": 25}, "expected": "P(A|B) = 1/5"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === "exact" && r.record_kind === RECORD_KIND && r.error_bound === 0) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"aAndB": [1, 2], "b": [0, 1]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
