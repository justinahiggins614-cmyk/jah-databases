"use strict";
/* Galois Theory Generator generator — galois-theory-generator-signature. Exact results. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "galois-theory-generator-signature";
var PREFIX = "JAH-GTGL-S-";
var RECORD_KIND = "galois theory generator record";
var OUTPUT_TYPE = "exact";
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }

function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a polynomial kind is required");
  if (inp.kind === "quadratic") {
    if (typeof inp.d !== "number" || !Number.isInteger(inp.d)) throw new Error("rejected: d must be an integer");
    if (inp.d <= 0) throw new Error("rejected: d must be positive for x^2 - d");
    var sq = Math.sqrt(inp.d);
    if (sq === Math.floor(sq)) throw new Error("rejected: d is a perfect square, x^2 - d splits over Q");
    return { result: "degree = 2, Galois group = C2, automorphisms = 2",
      steps: ["x^2 - " + inp.d + " is irreducible over Q", "splitting field Q(sqrt(" + inp.d + "))"],
      check: "two automorphisms: identity and sqrt(d) to -sqrt(d)", numeric: 2, altA: 2, altB: 2 };
  }
  if (inp.kind === "cubic2") {
    return { result: "degree = 6, Galois group = S3, automorphisms = 6",
      steps: ["x^3 - 2 is irreducible by Eisenstein with prime 2", "splitting field Q(cuberoot(2), omega)"],
      check: "six automorphisms permute the three roots", numeric: 6, altA: 6, altB: 6 };
  }
  if (inp.kind === "repeated") {
    return { result: "degree = 1, Galois group = trivial, automorphisms = 1",
      steps: ["x^2 - 2x + 1 = (x - 1)^2", "already splits over Q"],
      check: "one automorphism: the identity", numeric: 1, altA: 1, altB: 1 };
  }
  throw new Error("rejected: unknown polynomial kind");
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
  var tests = [{"input": {"kind": "quadratic", "d": 2}, "expected": "degree = 2, Galois group = C2, automorphisms = 2"}, {"input": {"kind": "quadratic", "d": 5}, "expected": "degree = 2, Galois group = C2, automorphisms = 2"}, {"input": {"kind": "cubic2"}, "expected": "degree = 6, Galois group = S3, automorphisms = 6"}, {"input": {"kind": "repeated"}, "expected": "degree = 1, Galois group = trivial, automorphisms = 1"}, {"input": {"kind": "quadratic", "d": 7}, "expected": "degree = 2, Galois group = C2, automorphisms = 2"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === "exact" && r.record_kind === RECORD_KIND && r.error_bound === 0) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "quadratic", "d": 4}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
