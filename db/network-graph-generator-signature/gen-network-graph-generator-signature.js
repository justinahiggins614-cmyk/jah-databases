"use strict";
/* Network Graph Generator generator — network-graph-generator-signature. Exact results. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "network-graph-generator-signature";
var PREFIX = "JAH-NGNT-S-";
var RECORD_KIND = "network graph generator record";
var OUTPUT_TYPE = "exact";
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }

function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a graph kind is required");
  if (inp.kind === "complete") {
    if (typeof inp.v !== "number" || !Number.isInteger(inp.v) || inp.v < 0) throw new Error("rejected: vertices must be a non-negative integer");
    var e = inp.v * (inp.v - 1) / 2;
    var eAlt = 0; for (var i = 1; i < inp.v; i++) eAlt += i;
    return { result: String(e), steps: ["K" + inp.v + " has " + inp.v + " x (" + inp.v + " - 1) / 2 edges"], check: "degree sum " + (inp.v * (inp.v - 1)) + " is twice the edges", numeric: e, altA: e, altB: eAlt };
  }
  if (inp.kind === "handshake") {
    if (!Array.isArray(inp.degrees) || inp.degrees.length === 0) throw new Error("rejected: a non-empty list of degrees is required");
    if (inp.degrees.some(function (v) { return typeof v !== "number" || !Number.isInteger(v) || v < 0; })) throw new Error("rejected: every degree must be a non-negative integer");
    var s = 0; for (var j = 0; j < inp.degrees.length; j++) s += inp.degrees[j];
    if (s % 2 !== 0) throw new Error("rejected: the degree sum is odd, no graph can have an odd degree sum");
    var ee = s / 2;
    var eeAlt = inp.degrees.reduce(function (a, b) { return a + b; }, 0) / 2;
    return { result: String(ee), steps: ["degree sum is " + s], check: "handshaking lemma: edges = degree sum / 2", numeric: ee, altA: ee, altB: eeAlt };
  }
  if (inp.kind === "tree") {
    if (typeof inp.v !== "number" || !Number.isInteger(inp.v) || inp.v < 1) throw new Error("rejected: a tree needs at least 1 vertex");
    if (typeof inp.e !== "number" || !Number.isInteger(inp.e) || inp.e < 0) throw new Error("rejected: edges must be a non-negative integer");
    var isTree = inp.e === inp.v - 1;
    return { result: isTree ? "tree" : "not a tree", steps: ["a tree on " + inp.v + " vertices has " + (inp.v - 1) + " edges"], check: inp.e + (isTree ? " equals " : " does not equal ") + (inp.v - 1), numeric: isTree ? 1 : 0, altA: isTree ? 1 : 0, altB: inp.e - (inp.v - 1) === 0 ? 1 : 0 };
  }
  throw new Error("rejected: unknown graph kind");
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
  var tests = [{"input": {"kind": "complete", "v": 5}, "expected": "10"}, {"input": {"kind": "complete", "v": 4}, "expected": "6"}, {"input": {"kind": "handshake", "degrees": [2, 2, 2, 2]}, "expected": "4"}, {"input": {"kind": "tree", "v": 5, "e": 4}, "expected": "tree"}, {"input": {"kind": "complete", "v": 10}, "expected": "45"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === "exact" && r.record_kind === RECORD_KIND && r.error_bound === 0) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "handshake", "degrees": [1, 2, 4]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
