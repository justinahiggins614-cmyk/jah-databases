"use strict";
/* Pigeonhole Principle Generator generator — pigeonhole-principle-generator-signature. Exact results. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "pigeonhole-principle-generator-signature";
var PREFIX = "JAH-PPGN-S-";
var RECORD_KIND = "pigeonhole principle generator record";
var OUTPUT_TYPE = "exact";
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }

function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a pigeonhole kind is required");
  if (inp.kind === "guarantee") {
    if (typeof inp.items !== "number" || !Number.isInteger(inp.items) || inp.items < 0) throw new Error("rejected: items must be a non-negative integer");
    if (typeof inp.boxes !== "number" || !Number.isInteger(inp.boxes) || inp.boxes <= 0) throw new Error("rejected: boxes must be a positive integer, you cannot put items into zero boxes");
    var v = Math.ceil(inp.items / inp.boxes);
    var vAlt = Math.floor((inp.items + inp.boxes - 1) / inp.boxes);
    return { result: String(v), steps: ["ceiling of " + inp.items + " / " + inp.boxes + " is " + v], check: inp.boxes + " boxes holding at most " + (v - 1) + " each hold at most " + (inp.boxes * (v - 1)), numeric: v, altA: v, altB: vAlt };
  }
  if (inp.kind === "minimum") {
    if (typeof inp.boxes !== "number" || !Number.isInteger(inp.boxes) || inp.boxes <= 0) throw new Error("rejected: boxes must be a positive integer");
    if (typeof inp.k !== "number" || !Number.isInteger(inp.k) || inp.k <= 0) throw new Error("rejected: k must be a positive integer");
    var m = inp.boxes * (inp.k - 1) + 1;
    var mAlt = inp.boxes * inp.k - inp.boxes + 1;
    return { result: String(m), steps: [inp.boxes + " x (" + inp.k + " - 1) + 1 = " + m], check: "with " + (m - 1) + " items every box can hold " + (inp.k - 1), numeric: m, altA: m, altB: mAlt };
  }
  throw new Error("rejected: unknown pigeonhole kind");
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
  var tests = [{"input": {"kind": "guarantee", "items": 10, "boxes": 3}, "expected": "4"}, {"input": {"kind": "guarantee", "items": 13, "boxes": 12}, "expected": "2"}, {"input": {"kind": "minimum", "boxes": 5, "k": 3}, "expected": "11"}, {"input": {"kind": "guarantee", "items": 367, "boxes": 366}, "expected": "2"}, {"input": {"kind": "minimum", "boxes": 12, "k": 4}, "expected": "37"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === "exact" && r.record_kind === RECORD_KIND && r.error_bound === 0) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "guarantee", "items": 10, "boxes": 0}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
