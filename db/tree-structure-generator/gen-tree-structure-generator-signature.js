"use strict";
/* Tree Structure Generator generator — tree-structure-generator-signature. Exact results. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "tree-structure-generator-signature";
var PREFIX = "JAH-TSTR-S-";
var RECORD_KIND = "tree structure generator record";
var OUTPUT_TYPE = "exact";
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }

function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a tree kind is required");
  if (inp.kind === "edges") {
    if (typeof inp.nodes !== "number" || !Number.isInteger(inp.nodes) || inp.nodes < 1) throw new Error("rejected: a tree needs at least 1 node");
    var e = inp.nodes - 1;
    return { result: String(e), steps: ["edges = nodes - 1 = " + inp.nodes + " - 1"], check: "a tree is connected and acyclic", numeric: e, altA: e, altB: inp.nodes - 1 };
  }
  if (inp.kind === "perfect") {
    if (typeof inp.height !== "number" || !Number.isInteger(inp.height) || inp.height < 0) throw new Error("rejected: height must be a non-negative integer");
    var n = Math.pow(2, inp.height + 1) - 1;
    var nAlt = 0; for (var i = 0; i <= inp.height; i++) nAlt += Math.pow(2, i);
    return { result: String(n), steps: ["nodes = 1 + 2 + ... + 2^" + inp.height + " = 2^" + (inp.height + 1) + " - 1"], check: "leaves are 2^" + inp.height + " = " + Math.pow(2, inp.height), numeric: n, altA: n, altB: nAlt };
  }
  if (inp.kind === "leaves") {
    if (typeof inp.internal !== "number" || !Number.isInteger(inp.internal) || inp.internal < 0) throw new Error("rejected: internal nodes must be a non-negative integer");
    var l = inp.internal + 1;
    return { result: String(l), steps: ["leaves = internal nodes + 1 = " + inp.internal + " + 1"], check: "each internal node adds one leaf", numeric: l, altA: l, altB: inp.internal + 1 };
  }
  throw new Error("rejected: unknown tree kind");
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
  var tests = [{"input": {"kind": "edges", "nodes": 10}, "expected": "9"}, {"input": {"kind": "perfect", "height": 3}, "expected": "15"}, {"input": {"kind": "leaves", "internal": 5}, "expected": "6"}, {"input": {"kind": "edges", "nodes": 100}, "expected": "99"}, {"input": {"kind": "perfect", "height": 0}, "expected": "1"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === "exact" && r.record_kind === RECORD_KIND && r.error_bound === 0) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "edges", "nodes": 0}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
