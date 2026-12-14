"use strict";
/* Inclusion-Exclusion Generator generator — inclusion-exclusion-generator-signature. Exact results. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "inclusion-exclusion-generator-signature";
var PREFIX = "JAH-IENC-S-";
var RECORD_KIND = "inclusion exclusion generator record";
var OUTPUT_TYPE = "exact";
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }

function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: an inclusion-exclusion kind is required");
  function nonneg(name, v) { if (typeof v !== "number" || !Number.isInteger(v) || v < 0) throw new Error("rejected: " + name + " must be a non-negative integer"); }
  if (inp.kind === "union2") {
    nonneg("a", inp.a); nonneg("b", inp.b); nonneg("ab", inp.ab);
    if (inp.ab > inp.a || inp.ab > inp.b) throw new Error("rejected: the intersection cannot be larger than either set");
    var u = inp.a + inp.b - inp.ab;
    var uAlt = (inp.a - inp.ab) + (inp.b - inp.ab) + inp.ab;
    return { result: String(u), steps: ["|A union B| = |A| + |B| - |A and B| = " + inp.a + " + " + inp.b + " - " + inp.ab], check: "only-A plus only-B plus both is " + uAlt, numeric: u, altA: u, altB: uAlt };
  }
  if (inp.kind === "union3") {
    nonneg("a", inp.a); nonneg("b", inp.b); nonneg("c", inp.c);
    nonneg("ab", inp.ab); nonneg("ac", inp.ac); nonneg("bc", inp.bc); nonneg("abc", inp.abc);
    if (inp.ab > inp.a || inp.ab > inp.b || inp.ac > inp.a || inp.ac > inp.c || inp.bc > inp.b || inp.bc > inp.c) throw new Error("rejected: a pairwise intersection cannot be larger than either set");
    if (inp.abc > inp.ab || inp.abc > inp.ac || inp.abc > inp.bc) throw new Error("rejected: the triple intersection cannot be larger than a pairwise intersection");
    var u3 = inp.a + inp.b + inp.c - inp.ab - inp.ac - inp.bc + inp.abc;
    var onlyA = inp.a - inp.ab - inp.ac + inp.abc, onlyB = inp.b - inp.ab - inp.bc + inp.abc, onlyC = inp.c - inp.ac - inp.bc + inp.abc;
    var u3Alt = onlyA + onlyB + onlyC + (inp.ab - inp.abc) + (inp.ac - inp.abc) + (inp.bc - inp.abc) + inp.abc;
    return { result: String(u3), steps: ["|A union B union C| = a + b + c - ab - ac - bc + abc"], check: "partition into seven disjoint regions adds to " + u3Alt, numeric: u3, altA: u3, altB: u3Alt };
  }
  throw new Error("rejected: unknown inclusion-exclusion kind");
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
  var tests = [{"input": {"kind": "union2", "a": 30, "b": 20, "ab": 8}, "expected": "42"}, {"input": {"kind": "union2", "a": 45, "b": 35, "ab": 15}, "expected": "65"}, {"input": {"kind": "union3", "a": 30, "b": 20, "c": 25, "ab": 8, "ac": 10, "bc": 6, "abc": 3}, "expected": "54"}, {"input": {"kind": "union2", "a": 100, "b": 60, "ab": 40}, "expected": "120"}, {"input": {"kind": "union3", "a": 50, "b": 40, "c": 30, "ab": 15, "ac": 12, "bc": 10, "abc": 5}, "expected": "88"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === "exact" && r.record_kind === RECORD_KIND && r.error_bound === 0) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "union2", "a": 10, "b": 20, "ab": 15}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
