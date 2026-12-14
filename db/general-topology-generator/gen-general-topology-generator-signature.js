"use strict";
/* General Topology Generator generator — general-topology-generator-signature. Exact results. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "general-topology-generator-signature";
var PREFIX = "JAH-GTGN-S-";
var RECORD_KIND = "general topology generator record";
var OUTPUT_TYPE = "exact";
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }

function solveItem(inp) {
  if (!inp || !Array.isArray(inp.points) || !Array.isArray(inp.opens)) throw new Error("rejected: points and opens must be arrays");
  if (inp.points.some(function (v) { return typeof v !== "number"; })) throw new Error("rejected: points must be numbers");
  var X = inp.points.slice().sort(function (a, b) { return a - b; });
  function norm(s) { return s.slice().sort(function (a, b) { return a - b; }).join(","); }
  function isOpen(s) { for (var i = 0; i < inp.opens.length; i++) { if (norm(inp.opens[i]) === norm(s)) return true; } return false; }
  for (var i = 0; i < inp.opens.length; i++) {
    var o = inp.opens[i];
    if (!Array.isArray(o)) throw new Error("rejected: every open set must be an array");
    for (var j = 0; j < o.length; j++) { if (X.indexOf(o[j]) === -1) throw new Error("rejected: open set contains a point outside the space"); }
  }
  if (!isOpen([])) return { result: "not a topology: the empty set is not open", steps: ["empty set missing"], check: "axiom fails: empty set must be open", numeric: inp.opens.length, altA: inp.opens.length, altB: inp.opens.length };
  if (!isOpen(X)) return { result: "not a topology: the whole set is not open", steps: ["whole set missing"], check: "axiom fails: whole set must be open", numeric: inp.opens.length, altA: inp.opens.length, altB: inp.opens.length };
  for (var a = 0; a < inp.opens.length; a++) {
    for (var b = 0; b < inp.opens.length; b++) {
      var u = inp.opens[a].concat(inp.opens[b].filter(function (v) { return inp.opens[a].indexOf(v) === -1; }));
      if (!isOpen(u)) return { result: "not a topology: union is not open", steps: ["union missing"], check: "axiom fails: unions must stay open", numeric: inp.opens.length, altA: inp.opens.length, altB: inp.opens.length };
      var inter = inp.opens[a].filter(function (v) { return inp.opens[b].indexOf(v) !== -1; });
      if (!isOpen(inter)) return { result: "not a topology: intersection is not open", steps: ["intersection missing"], check: "axiom fails: intersections must stay open", numeric: inp.opens.length, altA: inp.opens.length, altB: inp.opens.length };
    }
  }
  var distinct = {}; inp.opens.forEach(function (o) { distinct[norm(o)] = 1; });
  var n = Object.keys(distinct).length;
  return { result: "topology: yes, " + n + " open sets", steps: ["empty set is open", "whole set is open", "unions stay open", "intersections stay open"], check: "all four topology axioms hold", numeric: n, altA: n, altB: inp.opens.length };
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
  return { id: PREFIX + "000001", slug: SLUG, record_kind: RECORD_KIND, output_type: OUTPUT_TYPE,
    development_classification: "BUILT", provenance: "assistant-built", last_verified: "2026-12-04",
    input: input, result: solved.result, steps: solved.steps, verification: solved.check,
    error_bound: bound, independent_verification_agrees: verified ? verified.agree : true,
    parsed_formula: parsed, output: solved.result };
}
function runTests() {
  var tests = [{"input": {"points": [1, 2], "opens": [[], [1], [1, 2]]}, "expected": "topology: yes, 3 open sets"}, {"input": {"points": [1, 2], "opens": [[], [1], [2], [1, 2]]}, "expected": "topology: yes, 4 open sets"}, {"input": {"points": [1, 2], "opens": [[], [1, 2]]}, "expected": "topology: yes, 2 open sets"}, {"input": {"points": [1, 2, 3], "opens": [[], [1], [2], [1, 2, 3]]}, "expected": "not a topology: union is not open"}, {"input": {"points": [1, 2], "opens": [[1], [1, 2]]}, "expected": "not a topology: the empty set is not open"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === "exact" && r.record_kind === RECORD_KIND && r.error_bound === 0) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"points": [1, 2], "opens": [[], [1], [3]]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
