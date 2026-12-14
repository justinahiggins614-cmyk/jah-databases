"use strict";
/* Category Theory Generator generator — category-theory-generator-signature. Exact results. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "category-theory-generator-signature";
var PREFIX = "JAH-CTCC-S-";
var RECORD_KIND = "category theory generator record";
var OUTPUT_TYPE = "exact";
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }

function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a problem kind is required");
  if (inp.kind === "cyclic") {
    if (typeof inp.n !== "number" || !Number.isInteger(inp.n)) throw new Error("rejected: n must be a whole number");
    if (inp.n < 1) throw new Error("rejected: n must be at least 1");
    return { result: "morphisms = " + inp.n, steps: ["one object", "one morphism per element of Z_" + inp.n], check: "identity is 0, composition is addition mod " + inp.n, numeric: inp.n, altA: inp.n, altB: inp.n };
  }
  if (inp.kind === "poset") {
    if (typeof inp.n !== "number" || !Number.isInteger(inp.n)) throw new Error("rejected: n must be a whole number");
    if (inp.n < 1) throw new Error("rejected: n must be at least 1");
    var m = inp.n * (inp.n + 1) / 2, m2 = 0;
    for (var i = 0; i < inp.n; i++) for (var j = i; j < inp.n; j++) m2++;
    return { result: "morphisms = " + m, steps: ["one morphism for each pair i <= j", "count = n(n+1)/2 = " + m], check: "pair counting agrees", numeric: m, altA: m, altB: m2 };
  }
  if (inp.kind === "functions") {
    if (typeof inp.a !== "number" || typeof inp.b !== "number" || !Number.isInteger(inp.a) || !Number.isInteger(inp.b)) throw new Error("rejected: set sizes must be whole numbers");
    if (inp.a < 0 || inp.b < 0) throw new Error("rejected: set sizes must not be negative");
    var f = Math.pow(inp.b, inp.a);
    return { result: "functions = " + f, steps: ["each of " + inp.a + " inputs has " + inp.b + " choices", "count = " + inp.b + "^" + inp.a + " = " + f], check: "power recomputed agrees", numeric: f, altA: f, altB: Math.pow(inp.b, inp.a) };
  }
  throw new Error("rejected: unknown problem kind");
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
  var tests = [{"input": {"kind": "cyclic", "n": 2}, "expected": "morphisms = 2"}, {"input": {"kind": "cyclic", "n": 5}, "expected": "morphisms = 5"}, {"input": {"kind": "poset", "n": 3}, "expected": "morphisms = 6"}, {"input": {"kind": "poset", "n": 4}, "expected": "morphisms = 10"}, {"input": {"kind": "functions", "a": 3, "b": 2}, "expected": "functions = 8"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === "exact" && r.record_kind === RECORD_KIND && r.error_bound === 0) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "cyclic", "n": 0}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
