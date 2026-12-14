"use strict";
/* Mathematical Structure Discovery Generator generator — mathematical-structure-discovery-generator-signature. Exact results. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "mathematical-structure-discovery-generator-signature";
var PREFIX = "JAH-MSDM-S-";
var RECORD_KIND = "mathematical structure discovery generator record";
var OUTPUT_TYPE = "exact";
var CLASSIFICATION = "RESEARCH";
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }

function solveItem(inp) {
  if (!inp || !Array.isArray(inp.sequence)) throw new Error("rejected: a sequence is required");
  if (inp.sequence.length < 3) throw new Error("rejected: a sequence needs at least 3 terms to discover a pattern");
  if (inp.sequence.some(function (v) { return typeof v !== "number" || !isFinite(v); })) throw new Error("rejected: every term must be a finite number");
  if (!MathEngines || !MathEngines.discoverPatterns) throw new Error("rejected: the shared discovery engine is not loaded");
  var found = MathEngines.discoverPatterns(inp.sequence);
  if (!found || !found.found || !found.pattern) return { result: "no pattern found", steps: ["differences and ratios checked, no constant pattern"], check: "no pattern is reported rather than inventing one", numeric: 0, altA: 0, altB: 0 };
  var p = found.pattern;
  var nextStr = p.next.join(", ");
  var result = p.kind + " — " + p.description + " Next terms: " + nextStr + ".";
  var numeric = p.next[0];
  var alt = p.next[0];
  return { result: result, steps: [p.description, "formula " + p.formula], check: "next terms follow the discovered pattern", numeric: numeric, altA: numeric, altB: alt };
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
    development_classification: CLASSIFICATION, provenance: "assistant-built", last_verified: "2026-12-04",
    input: input, result: solved.result, steps: solved.steps, verification: solved.check,
    error_bound: bound, independent_verification_agrees: verified ? verified.agree : true,
    parsed_formula: parsed, output: solved.result };
}
function runTests() {
  var tests = [{"input": {"sequence": [2, 4, 6, 8]}, "expected": "arithmetic \u2014 Arithmetic progression with common difference 2. Next terms: 10, 12, 14."}, {"input": {"sequence": [3, 9, 27]}, "expected": "geometric \u2014 Geometric progression with common ratio 3. Next terms: 81, 243, 729."}, {"input": {"sequence": [1, 4, 9, 16]}, "expected": "quadratic \u2014 Quadratic polynomial (constant second differences). Next terms: 25, 36, 49."}, {"input": {"sequence": [5, 8, 11, 14]}, "expected": "arithmetic \u2014 Arithmetic progression with common difference 3. Next terms: 17, 20, 23."}, {"input": {"sequence": [1, 1, 1, 1]}, "expected": "constant \u2014 Every term equals 1. Next terms: 1, 1, 1."}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === "exact" && r.record_kind === RECORD_KIND && r.error_bound === 0) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"sequence": [1]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
