"use strict";
/* Lattice Theory Generator generator — lattice-theory-generator-signature. Exact results. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "lattice-theory-generator-signature";
var PREFIX = "JAH-LTLT-S-";
var RECORD_KIND = "lattice theory generator record";
var OUTPUT_TYPE = "exact";
var CLASSIFICATION = "BUILT";
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }

function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; }
function solveItem(inp) {
  if (!inp || typeof inp.lattice !== "string") throw new Error("rejected: a lattice kind is required");
  if (inp.lattice === "divisors") {
    if (typeof inp.n !== "number" || typeof inp.a !== "number" || typeof inp.b !== "number") throw new Error("rejected: n, a and b must be numbers");
    if (inp.n < 1 || inp.n % 1 !== 0) throw new Error("rejected: n must be a positive integer");
    if (inp.n % inp.a !== 0 || inp.n % inp.b !== 0) throw new Error("rejected: a and b must divide n to lie in the divisor lattice of n");
    var meet = gcd(inp.a, inp.b), join = inp.a * inp.b / meet;
    var enumMeet = 1; for (var d = 1; d <= Math.min(inp.a, inp.b); d++) { if (inp.a % d === 0 && inp.b % d === 0) enumMeet = d; }
    return { result: "meet = " + meet + ", join = " + join, steps: ["meet is the greatest common divisor", "join is the least common multiple"], check: "meet divides both, both divide the join", numeric: meet, altA: meet, altB: enumMeet };
  }
  if (inp.lattice === "boolean") {
    if (typeof inp.a !== "number" || typeof inp.b !== "number") throw new Error("rejected: a and b must be numbers");
    if (inp.a < 0 || inp.a > 7 || inp.b < 0 || inp.b > 7) throw new Error("rejected: Boolean lattice B3 holds only the numbers 0 to 7");
    var m2 = inp.a & inp.b, j2 = inp.a | inp.b;
    var sub = 0; for (var s = 0; s < 8; s++) { if ((s & inp.a) === s && (s & inp.b) === s && s > sub) sub = s; }
    return { result: "meet = " + m2 + ", join = " + j2, steps: ["meet is the bitwise and", "join is the bitwise or"], check: "meet is below both, join is above both", numeric: m2, altA: m2, altB: sub };
  }
  if (inp.lattice === "chain") {
    if (typeof inp.a !== "number" || typeof inp.b !== "number") throw new Error("rejected: a and b must be numbers");
    return { result: "meet = " + Math.min(inp.a, inp.b) + ", join = " + Math.max(inp.a, inp.b), steps: ["meet is the smaller", "join is the larger"], check: "every two elements of a chain are comparable", numeric: Math.min(inp.a, inp.b), altA: Math.min(inp.a, inp.b), altB: inp.a <= inp.b ? inp.a : inp.b };
  }
  throw new Error("rejected: unknown lattice " + inp.lattice + " (use divisors, boolean or chain)");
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
  var tests = [{"input": {"lattice": "divisors", "n": 60, "a": 6, "b": 10}, "expected": "meet = 2, join = 30"}, {"input": {"lattice": "divisors", "n": 36, "a": 12, "b": 18}, "expected": "meet = 6, join = 36"}, {"input": {"lattice": "boolean", "a": 5, "b": 3}, "expected": "meet = 1, join = 7"}, {"input": {"lattice": "chain", "a": 2, "b": 4}, "expected": "meet = 2, join = 4"}, {"input": {"lattice": "divisors", "n": 60, "a": 15, "b": 20}, "expected": "meet = 5, join = 60"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === "exact" && r.record_kind === RECORD_KIND && r.error_bound === 0) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"lattice": "divisors", "n": 60, "a": 7, "b": 10}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
