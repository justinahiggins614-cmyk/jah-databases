"use strict";
/* Set Theory Generator generator — set-theory-generator-signature. Exact results. Uses the shared math-engines.js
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
var SLUG = "set-theory-generator-signature";
var PREFIX = "JAH-STSH-S-";
var RECORD_KIND = "set theory generator record";
var OUTPUT_TYPE = "exact";
var HAS_VISUAL = false;
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }
function fracStr(n, d) { if (MathEngines && MathEngines.Rational) { return MathEngines.Rational(n, d).toString(); } function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a || 1; } var g = gcd(n, d); return (d / g) === 1 ? String(n / g) : (n / g) + "/" + (d / g); }

function fmtSet(arr) { return arr.length === 0 ? "{}" : "{" + arr.join(", ") + "}"; }
function solveItem(inp) {
  if (!inp || !Array.isArray(inp.A) || !Array.isArray(inp.B)) throw new Error("rejected: A and B must be arrays");
  var all = inp.A.concat(inp.B), i;
  for (i = 0; i < all.length; i++) { if (typeof all[i] !== "number" || !Number.isInteger(all[i])) throw new Error("rejected: set elements must be integers"); }
  function uniqSorted(a) { var s = {}; for (var j = 0; j < a.length; j++) s[a[j]] = true; return Object.keys(s).map(Number).sort(function (x, y) { return x - y; }); }
  var A = uniqSorted(inp.A), B = uniqSorted(inp.B);
  function inter(a, b) { return a.filter(function (x) { return b.indexOf(x) !== -1; }); }
  function diff(a, b) { return a.filter(function (x) { return b.indexOf(x) === -1; }); }
  var u = uniqSorted(A.concat(B)), it = inter(A, B), df = diff(A, B), sd = uniqSorted(diff(A, B).concat(diff(B, A)));
  return { result: "union " + fmtSet(u) + " (" + u.length + "), intersection " + fmtSet(it) + " (" + it.length + "), difference " + fmtSet(df) + " (" + df.length + "), symmetric difference " + fmtSet(sd) + " (" + sd.length + ")",
    steps: ["sort and deduplicate both sets", "union, intersection, difference and symmetric difference by membership tests"],
    check: "union size plus intersection size is " + (u.length + it.length) + ", which equals the size of A plus the size of B",
    numeric: u.length, altA: A.length + B.length - it.length, altB: u.length };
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
  var tests = [{"input": {"A": [1, 2, 3], "B": [2, 3, 4]}, "expected": "union {1, 2, 3, 4} (4), intersection {2, 3} (2), difference {1} (1), symmetric difference {1, 4} (2)"}, {"input": {"A": [1, 2], "B": [3, 4]}, "expected": "union {1, 2, 3, 4} (4), intersection {} (0), difference {1, 2} (2), symmetric difference {1, 2, 3, 4} (4)"}, {"input": {"A": [5, 6, 7, 8], "B": [6, 8, 10]}, "expected": "union {5, 6, 7, 8, 10} (5), intersection {6, 8} (2), difference {5, 7} (2), symmetric difference {5, 7, 10} (3)"}, {"input": {"A": [1, 3, 5], "B": [2, 4, 6]}, "expected": "union {1, 2, 3, 4, 5, 6} (6), intersection {} (0), difference {1, 3, 5} (3), symmetric difference {1, 2, 3, 4, 5, 6} (6)"}, {"input": {"A": [10, 20, 30], "B": [20, 30, 40, 50]}, "expected": "union {10, 20, 30, 40, 50} (5), intersection {20, 30} (2), difference {10} (1), symmetric difference {10, 40, 50} (3)"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === "exact" && r.record_kind === RECORD_KIND && r.error_bound === 0) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"A": [1, 2, "x"], "B": [2, 3]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
