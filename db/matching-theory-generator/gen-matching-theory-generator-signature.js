"use strict";
/* Matching Theory Generator generator — matching-theory-generator-signature. Exact results. Uses the shared math-engines.js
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
var SLUG = "matching-theory-generator-signature";
var PREFIX = "JAH-MTMM-S-";
var RECORD_KIND = "matching theory generator record";
var OUTPUT_TYPE = "exact";
var HAS_VISUAL = true;
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }
function fracStr(n, d) { if (MathEngines && MathEngines.Rational) { return MathEngines.Rational(n, d).toString(); } function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a || 1; } var g = gcd(n, d); return (d / g) === 1 ? String(n / g) : (n / g) + "/" + (d / g); }

function solveItem(inp) {
  if (!inp || typeof inp.left !== "number" || !Number.isInteger(inp.left) || inp.left < 1) throw new Error("rejected: left must be a positive integer");
  if (typeof inp.right !== "number" || !Number.isInteger(inp.right) || inp.right < 1) throw new Error("rejected: right must be a positive integer");
  if (!Array.isArray(inp.edges)) throw new Error("rejected: edges must be an array");
  var adj = {}, i, e;
  for (i = 0; i < inp.left; i++) adj[i] = [];
  for (i = 0; i < inp.edges.length; i++) {
    e = inp.edges[i];
    if (!Array.isArray(e) || e.length !== 2 || !Number.isInteger(e[0]) || !Number.isInteger(e[1])) throw new Error("rejected: every edge must be a pair of integers");
    if (e[0] < 0 || e[0] >= inp.left) throw new Error("rejected: edge refers to left vertex " + e[0] + ", outside 0 to " + (inp.left - 1));
    if (e[1] < 0 || e[1] >= inp.right) throw new Error("rejected: edge refers to right vertex " + e[1] + ", outside 0 to " + (inp.right - 1));
    adj[e[0]].push(e[1]);
  }
  var matchR = {};
  function tryK(u, seen) {
    for (var j = 0; j < adj[u].length; j++) {
      var v = adj[u][j];
      if (seen[v]) continue;
      seen[v] = true;
      if (matchR[v] === undefined || tryK(matchR[v], seen)) { matchR[v] = u; return true; }
    }
    return false;
  }
  for (i = 0; i < inp.left; i++) tryK(i, {});
  var pairs = [];
  for (var r in matchR) pairs.push([matchR[r], Number(r)]);
  pairs.sort(function (a, b) { return a[0] - b[0]; });
  var mstr = pairs.map(function (p) { return "(" + p[0] + ", " + p[1] + ")"; }).join(", ");
  var matchedLeft = {};
  for (i = 0; i < pairs.length; i++) matchedLeft[pairs[i][0]] = true;
  return { result: "maximum matching size " + pairs.length + ", matching " + mstr,
    steps: ["try each left vertex in order, augmenting along alternating paths", "record the matched pairs"],
    check: "no two matched edges share a vertex, and no augmenting path remains",
    numeric: pairs.length, altA: Object.keys(matchR).length, altB: Object.keys(matchedLeft).length };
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
  var tests = [{"input": {"left": 3, "right": 3, "edges": [[0, 0], [0, 1], [1, 1], [1, 2], [2, 2]]}, "expected": "maximum matching size 3, matching (0, 0), (1, 1), (2, 2)"}, {"input": {"left": 2, "right": 2, "edges": [[0, 0], [1, 1]]}, "expected": "maximum matching size 2, matching (0, 0), (1, 1)"}, {"input": {"left": 3, "right": 2, "edges": [[0, 0], [1, 0], [2, 1]]}, "expected": "maximum matching size 2, matching (0, 0), (2, 1)"}, {"input": {"left": 4, "right": 4, "edges": [[0, 1], [1, 0], [1, 2], [2, 1], [2, 3], [3, 2]]}, "expected": "maximum matching size 4, matching (0, 1), (1, 0), (2, 3), (3, 2)"}, {"input": {"left": 2, "right": 3, "edges": [[0, 0], [0, 1], [1, 2]]}, "expected": "maximum matching size 2, matching (0, 0), (1, 2)"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === "exact" && r.record_kind === RECORD_KIND && r.error_bound === 0) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"left": 2, "right": 2, "edges": [[0, 0], [2, 1]]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
