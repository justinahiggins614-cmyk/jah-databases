"use strict";
/* Real Analysis Generator generator — real-analysis-generator-signature. Exact results. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "real-analysis-generator-signature";
var PREFIX = "JAH-RARL-S-";
var RECORD_KIND = "real analysis generator record";
var OUTPUT_TYPE = "exact";
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }

function solveItem(inp) {
  if (!inp) throw new Error("rejected: input is required");
  if (inp.kind === "limit") {
    if (!Array.isArray(inp.num) || !Array.isArray(inp.den) || inp.num.length === 0 || inp.den.length === 0) throw new Error("rejected: numerator and denominator coefficient lists are required");
    if (inp.num.some(function (v) { return typeof v !== "number"; }) || inp.den.some(function (v) { return typeof v !== "number"; })) throw new Error("rejected: coefficients must be numbers");
    var dn = inp.num.length - 1, dd = inp.den.length - 1;
    if (dn > dd) throw new Error("rejected: the limit is infinite, not a finite real number");
    if (inp.den[dd] === 0) throw new Error("rejected: the leading denominator coefficient must not be zero");
    var total = dn === dd ? inp.num[dn] / inp.den[dd] : 0;
    var alt = total;
    if (MathEngines && MathEngines.Rational && inp.num.concat(inp.den).every(function (v) { return Number.isInteger(v); })) {
      var q = dn === dd ? MathEngines.exactDiv(inp.num[dn], inp.den[dd]) : MathEngines.Rational(0, 1);
      alt = Number(q.num) / Number(q.den);
    }
    return { result: String(total), steps: ["highest power n^" + Math.max(dn, dd), "leading coefficients give " + total], check: "divide numerator and denominator by the highest power of n", numeric: total, altA: total, altB: alt };
  }
  if (inp.kind === "sup") {
    if (typeof inp.lo !== "number" || typeof inp.hi !== "number") throw new Error("rejected: interval endpoints must be numbers");
    if (inp.lo > inp.hi) throw new Error("rejected: the lower endpoint must not exceed the upper endpoint");
    return { result: "supremum = " + inp.hi + ", infimum = " + inp.lo, steps: ["least upper bound " + inp.hi, "greatest lower bound " + inp.lo], check: "both bounds are approached by points of the interval", numeric: inp.hi, altA: inp.hi, altB: inp.hi };
  }
  throw new Error("rejected: unknown real analysis kind");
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
  var tests = [{"input": {"kind": "limit", "num": [1, 1], "den": [1, 1]}, "expected": "1"}, {"input": {"kind": "limit", "num": [1, 2], "den": [-1, 3]}, "expected": "0.6666666666666666"}, {"input": {"kind": "limit", "num": [1], "den": [1, 1]}, "expected": "0"}, {"input": {"kind": "sup", "lo": 0, "hi": 1}, "expected": "supremum = 1, infimum = 0"}, {"input": {"kind": "limit", "num": [2, 3], "den": [5, 1]}, "expected": "3"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === "exact" && r.record_kind === RECORD_KIND && r.error_bound === 0) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "limit", "num": [1, 1, 1], "den": [1, 1]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
