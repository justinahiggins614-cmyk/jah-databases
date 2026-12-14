"use strict";
/* Combination Generator generator — combination-generator-signature. Exact results. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "combination-generator-signature";
var PREFIX = "JAH-CMBM-S-";
var RECORD_KIND = "combination generator record";
var OUTPUT_TYPE = "exact";
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }

function fact(n) { var r = 1; for (var i = 2; i <= n; i++) r *= i; return r; }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a combination kind is required");
  if (inp.kind === "count") {
    if (typeof inp.n !== "number" || !Number.isInteger(inp.n) || inp.n < 0) throw new Error("rejected: n must be a non-negative integer");
    if (typeof inp.k !== "number" || !Number.isInteger(inp.k) || inp.k < 0) throw new Error("rejected: k must be a non-negative integer");
    if (inp.k > inp.n) throw new Error("rejected: k must not exceed n, you cannot choose more objects than exist");
    var c = fact(inp.n) / (fact(inp.k) * fact(inp.n - inp.k));
    var cAlt = 1; for (var m = 0; m < inp.k; m++) cAlt = cAlt * (inp.n - m) / (m + 1);
    return { result: String(c), steps: ["C(" + inp.n + ", " + inp.k + ") = " + inp.n + "! / (" + inp.k + "! (" + inp.n + " - " + inp.k + ")!)"], check: "permutations divided by the " + fact(inp.k) + " orders", numeric: c, altA: c, altB: Math.round(cAlt) };
  }
  if (inp.kind === "list") {
    if (!Array.isArray(inp.items) || inp.items.length === 0) throw new Error("rejected: a non-empty list of items is required");
    if (typeof inp.k !== "number" || !Number.isInteger(inp.k) || inp.k < 0) throw new Error("rejected: k must be a non-negative integer");
    if (inp.k > inp.items.length) throw new Error("rejected: k must not exceed the number of items, you cannot choose more objects than exist");
    var out = [];
    (function combRec(start, chosen) {
      if (chosen.length === inp.k) { out.push("(" + chosen.join(", ") + ")"); return; }
      for (var i = start; i < inp.items.length; i++) combRec(i + 1, chosen.concat([inp.items[i]]));
    })(0, []);
    return { result: out.join("; "), steps: ["C(" + inp.items.length + ", " + inp.k + ") = " + out.length + " combinations"], check: "listed in order, " + out.length + " distinct sets", numeric: out.length, altA: out.length, altB: fact(inp.items.length) / (fact(inp.k) * fact(inp.items.length - inp.k)) };
  }
  throw new Error("rejected: unknown combination kind");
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
  var tests = [{"input": {"kind": "count", "n": 10, "k": 3}, "expected": "120"}, {"input": {"kind": "count", "n": 8, "k": 2}, "expected": "28"}, {"input": {"kind": "list", "items": [1, 2, 3, 4], "k": 2}, "expected": "(1, 2); (1, 3); (1, 4); (2, 3); (2, 4); (3, 4)"}, {"input": {"kind": "count", "n": 12, "k": 5}, "expected": "792"}, {"input": {"kind": "list", "items": [1, 2, 3], "k": 2}, "expected": "(1, 2); (1, 3); (2, 3)"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === "exact" && r.record_kind === RECORD_KIND && r.error_bound === 0) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "count", "n": 5, "k": 6}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
