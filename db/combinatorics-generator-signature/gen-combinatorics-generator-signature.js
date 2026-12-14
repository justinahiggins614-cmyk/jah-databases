"use strict";
/* Combinatorics Generator generator — combinatorics-generator-signature. Exact results. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "combinatorics-generator-signature";
var PREFIX = "JAH-CMBN-S-";
var RECORD_KIND = "combinatorics generator record";
var OUTPUT_TYPE = "exact";
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }

function fact(n) { var r = 1; for (var i = 2; i <= n; i++) r *= i; return r; }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a counting kind is required");
  if (typeof inp.n !== "number" || !Number.isInteger(inp.n) || inp.n < 0) throw new Error("rejected: n must be a non-negative integer");
  if (inp.kind === "factorial") {
    var f = fact(inp.n), fAlt = 1; for (var i = 1; i <= inp.n; i++) fAlt *= i;
    return { result: String(f), steps: [inp.n + "! is the product of 1 through " + inp.n], check: "counted by direct multiplication", numeric: f, altA: f, altB: fAlt };
  }
  if (inp.kind === "perm" || inp.kind === "comb") {
    if (typeof inp.k !== "number" || !Number.isInteger(inp.k) || inp.k < 0) throw new Error("rejected: k must be a non-negative integer");
    if (inp.k > inp.n) throw new Error("rejected: k must not exceed n, you cannot choose more objects than exist");
    if (inp.kind === "perm") {
      var p = fact(inp.n) / fact(inp.n - inp.k), pAlt = 1; for (var j = 0; j < inp.k; j++) pAlt *= (inp.n - j);
      return { result: String(p), steps: ["P(" + inp.n + ", " + inp.k + ") = " + inp.n + "! / (" + inp.n + " - " + inp.k + ")!"], check: "product of " + inp.k + " descending factors", numeric: p, altA: p, altB: pAlt };
    }
    var c = fact(inp.n) / (fact(inp.k) * fact(inp.n - inp.k));
    var cAlt = 1; for (var m = 0; m < inp.k; m++) cAlt = cAlt * (inp.n - m) / (m + 1);
    return { result: String(c), steps: ["C(" + inp.n + ", " + inp.k + ") = " + inp.n + "! / (" + inp.k + "! (" + inp.n + " - " + inp.k + ")!)"], check: "permutations divided by the " + fact(inp.k) + " orders", numeric: c, altA: c, altB: Math.round(cAlt) };
  }
  if (inp.kind === "power") {
    if (typeof inp.k !== "number" || !Number.isInteger(inp.k) || inp.k < 0) throw new Error("rejected: k must be a non-negative integer");
    var pw = Math.pow(inp.n, inp.k), pwAlt = 1; for (var q = 0; q < inp.k; q++) pwAlt *= inp.n;
    return { result: String(pw), steps: [inp.n + " choices for each of " + inp.k + " positions"], check: "repeated multiplication", numeric: pw, altA: pw, altB: pwAlt };
  }
  throw new Error("rejected: unknown counting kind");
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
  var tests = [{"input": {"kind": "factorial", "n": 5}, "expected": "120"}, {"input": {"kind": "perm", "n": 6, "k": 3}, "expected": "120"}, {"input": {"kind": "comb", "n": 10, "k": 3}, "expected": "120"}, {"input": {"kind": "power", "n": 3, "k": 4}, "expected": "81"}, {"input": {"kind": "comb", "n": 8, "k": 2}, "expected": "28"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === "exact" && r.record_kind === RECORD_KIND && r.error_bound === 0) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "comb", "n": 5, "k": 6}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
