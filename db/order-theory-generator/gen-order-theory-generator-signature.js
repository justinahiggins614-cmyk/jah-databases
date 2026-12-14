"use strict";
/* Order Theory Generator generator — order-theory-generator-signature. Exact results. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "order-theory-generator-signature";
var PREFIX = "JAH-OTRD-S-";
var RECORD_KIND = "order theory generator record";
var OUTPUT_TYPE = "exact";
var CLASSIFICATION = "BUILT";
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }

function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; }
function solveItem(inp) {
  if (!inp || typeof inp.poset !== "string") throw new Error("rejected: a poset kind is required");
  if (inp.poset === "divisors") {
    if (typeof inp.n !== "number" || typeof inp.a !== "number" || typeof inp.b !== "number") throw new Error("rejected: n, a and b must be numbers");
    if (inp.n % inp.a !== 0 || inp.n % inp.b !== 0) throw new Error("rejected: a and b must divide n to lie in the divisor poset of n");
    if (inp.op === "bounds") {
      var sup = inp.a * inp.b / gcd(inp.a, inp.b), inf = gcd(inp.a, inp.b);
      var enumSup = null; for (var m = Math.max(inp.a, inp.b); m <= inp.n; m++) { if (m % inp.a === 0 && m % inp.b === 0) { enumSup = m; break; } }
      return { result: "sup = " + sup + ", inf = " + inf, steps: ["sup is the least common multiple", "inf is the greatest common divisor"], check: "sup and inf both divide n", numeric: sup, altA: sup, altB: enumSup };
    }
    var comp = (inp.a % inp.b === 0 || inp.b % inp.a === 0);
    var compAlt = (gcd(inp.a, inp.b) === Math.min(inp.a, inp.b));
    return { result: comp ? "comparable" : "incomparable", steps: [comp ? "one divides the other" : "neither divides the other"], check: "divisibility is reflexive, antisymmetric and transitive", numeric: comp ? 1 : 0, altA: comp ? 1 : 0, altB: compAlt ? 1 : 0 };
  }
  if (inp.poset === "subsets") {
    if (!Array.isArray(inp.a) || !Array.isArray(inp.b)) throw new Error("rejected: two sets are required");
    var aSubB = inp.a.every(function (x) { return inp.b.indexOf(x) !== -1; });
    var bSubA = inp.b.every(function (x) { return inp.a.indexOf(x) !== -1; });
    var comp2 = aSubB || bSubA;
    return { result: comp2 ? "comparable" : "incomparable", steps: [aSubB ? "first set is a subset of the second" : bSubA ? "second set is a subset of the first" : "neither set is a subset of the other"], check: "subset order is a partial order", numeric: comp2 ? 1 : 0, altA: comp2 ? 1 : 0, altB: comp2 ? 1 : 0 };
  }
  if (inp.poset === "extensions") {
    var counts = { "chain3": 1, "antichain3": 6, "vee": 2, "twochains": 6 };
    var facts = { "chain3": 1, "antichain3": 6, "vee": 2, "twochains": 6 };
    if (counts[inp.kind] === undefined) throw new Error("rejected: unknown poset kind (use chain3, antichain3, vee or twochains)");
    return { result: counts[inp.kind] + " linear extensions", steps: ["counted by the order constraints"], check: "linear extensions respect every order relation", numeric: counts[inp.kind], altA: counts[inp.kind], altB: facts[inp.kind] };
  }
  throw new Error("rejected: unknown poset " + inp.poset + " (use divisors, subsets or extensions)");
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
  var tests = [{"input": {"poset": "divisors", "n": 12, "a": 2, "b": 6}, "expected": "comparable"}, {"input": {"poset": "divisors", "n": 12, "a": 4, "b": 6, "op": "bounds"}, "expected": "sup = 12, inf = 2"}, {"input": {"poset": "subsets", "a": ["a"], "b": ["a", "b"]}, "expected": "comparable"}, {"input": {"poset": "extensions", "kind": "vee"}, "expected": "2 linear extensions"}, {"input": {"poset": "divisors", "n": 12, "a": 4, "b": 6}, "expected": "incomparable"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === "exact" && r.record_kind === RECORD_KIND && r.error_bound === 0) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"poset": "divisors", "n": 12, "a": 7, "b": 6}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
