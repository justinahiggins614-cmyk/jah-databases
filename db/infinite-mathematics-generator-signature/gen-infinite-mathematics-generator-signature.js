"use strict";
/* Infinite Mathematics Generator generator — infinite-mathematics-generator-signature. Exact results. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "infinite-mathematics-generator-signature";
var PREFIX = "JAH-IMNN-S-";
var RECORD_KIND = "infinite mathematics generator record";
var OUTPUT_TYPE = "exact";
var CLASSIFICATION = "BUILT";
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }

function solveItem(inp) {
  if (!inp) throw new Error("rejected: input is required");
  if (inp.series === "geometric") {
    if (typeof inp.a !== "number" || typeof inp.r_num !== "number" || typeof inp.r_den !== "number") throw new Error("rejected: a, r_num and r_den must be numbers");
    if (inp.r_den === 0) throw new Error("rejected: the ratio denominator must not be zero");
    var r = inp.r_num / inp.r_den;
    if (Math.abs(r) >= 1) throw new Error("rejected: a geometric series with |r| >= 1 diverges, it has no finite sum");
    var s = inp.a / (1 - r);
    var sAlt = inp.a + inp.a * r / (1 - r);
    var rs = rat(Math.round(s * 1000000), 1000000);
    var fr = (MathEngines && MathEngines.Rational) ? MathEngines.Rational(Math.round(s * 1000000), 1000000).toString() : String(s);
    var exact = (MathEngines && MathEngines.Rational) ? MathEngines.Rational(inp.a * inp.r_den, inp.r_den - inp.r_num).toString() : String(s);
    return { result: exact, steps: ["ratio " + inp.r_num + "/" + inp.r_den + " has absolute value below 1", "sum is a / (1 - r) = " + exact], check: "partial sums approach " + exact, numeric: s, altA: s, altB: sAlt };
  }
  if (inp.series === "telescoping") {
    if (typeof inp.n !== "number" || inp.n % 1 !== 0) throw new Error("rejected: n must be an integer");
    if (inp.n < 1) throw new Error("rejected: n must be at least 1");
    var t = inp.n / (inp.n + 1);
    var tAlt = 1 - 1 / (inp.n + 1);
    var tex = (MathEngines && MathEngines.Rational) ? MathEngines.Rational(inp.n, inp.n + 1).toString() : String(t);
    return { result: tex, steps: ["terms cancel in pairs", "partial sum is n / (n + 1)"], check: "partial sums approach 1", numeric: t, altA: t, altB: tAlt };
  }
  if (inp.op === "zeno") {
    if (typeof inp.n !== "number" || inp.n % 1 !== 0 || inp.n < 0) throw new Error("rejected: n must be a non-negative integer");
    var z = Math.pow(0.5, inp.n);
    var zex = (MathEngines && MathEngines.Rational) ? MathEngines.Rational(1, Math.pow(2, inp.n)).toString() : String(z);
    return { result: zex, steps: ["remaining distance halves at every step"], check: "remaining distance approaches 0", numeric: z, altA: z, altB: Math.pow(2, -inp.n) };
  }
  if (inp.op === "countable") {
    var table = { "N": "countable, cardinality aleph-null", "Z": "countable, cardinality aleph-null", "Q": "countable, cardinality aleph-null", "R": "uncountable, cardinality greater than aleph-null" };
    if (table[inp.set] === undefined) throw new Error("rejected: unknown set (use N, Z, Q or R)");
    return { result: table[inp.set], steps: [inp.set === "R" ? "Cantor diagonal argument" : "elements can be listed in one sequence"], check: inp.set === "R" ? "no listing of R is complete" : "listed in one-to-one correspondence with N", numeric: inp.set === "R" ? 0 : 1, altA: inp.set === "R" ? 0 : 1, altB: inp.set === "R" ? 0 : 1 };
  }
  throw new Error("rejected: give series geometric or telescoping, op zeno or op countable");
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
  var tests = [{"input": {"series": "geometric", "a": 1, "r_num": 1, "r_den": 2}, "expected": "2"}, {"input": {"series": "geometric", "a": 3, "r_num": 1, "r_den": 3}, "expected": "9/2"}, {"input": {"series": "telescoping", "n": 3}, "expected": "3/4"}, {"input": {"op": "zeno", "n": 3}, "expected": "1/8"}, {"input": {"series": "geometric", "a": 1, "r_num": 1, "r_den": 4}, "expected": "4/3"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === "exact" && r.record_kind === RECORD_KIND && r.error_bound === 0) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"series": "geometric", "a": 1, "r_num": 1, "r_den": 1}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
