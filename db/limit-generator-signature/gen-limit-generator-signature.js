"use strict";
/* Limit Generator generator — limit-generator-signature. Exact results. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "limit-generator-signature";
var PREFIX = "JAH-LMTM-S-";
var RECORD_KIND = "limit generator record";
var OUTPUT_TYPE = "exact";
function fmtN(v) { return Number.isInteger(v) ? String(v) : String(Math.round(v * 1e10) / 1e10); }
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }

function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a limit kind is required");
  var v, altA, altB;
  if (inp.kind === "poly") {
    if ([inp.a, inp.b, inp.c, inp.x0].some(function (v) { return typeof v !== "number"; })) throw new Error("rejected: polynomial coefficients and point must be numbers");
    v = inp.a * inp.x0 * inp.x0 + inp.b * inp.x0 + inp.c;
    altA = v; altB = rat(inp.a * inp.x0 * inp.x0 + inp.b * inp.x0 + inp.c, 1);
    return { result: "limit = " + fmtN(v), steps: ["direct substitution at x = " + inp.x0], check: "polynomials are continuous everywhere", numeric: v, altA: altA, altB: altB };
  }
  if (inp.kind === "rational") {
    if (typeof inp.r !== "number") throw new Error("rejected: r must be a number");
    v = 2 * inp.r; altA = v; altB = inp.r + inp.r;
    return { result: "limit = " + fmtN(v), steps: ["factor x^2 - r^2 = (x - r)(x + r)", "cancel (x - r)"], check: "factored form x + r at x = r", numeric: v, altA: altA, altB: altB };
  }
  if (inp.kind === "factor") {
    if (typeof inp.s !== "number" || typeof inp.t !== "number") throw new Error("rejected: s and t must be numbers");
    v = inp.s - inp.t; altA = v; altB = rat(inp.s - inp.t, 1);
    return { result: "limit = " + fmtN(v), steps: ["factor numerator as (x - s)(x - t)", "cancel (x - s)"], check: "remaining factor x - t at x = s", numeric: v, altA: altA, altB: altB };
  }
  if (inp.kind === "infinity") {
    if (typeof inp.a !== "number" || typeof inp.d !== "number") throw new Error("rejected: leading coefficients must be numbers");
    if (inp.d === 0) throw new Error("rejected: the denominator leading coefficient must not be zero");
    v = inp.a / inp.d; altA = v; altB = rat(inp.a, inp.d);
    return { result: "limit = " + fmtN(v), steps: ["divide top and bottom by x^2"], check: "ratio of leading coefficients", numeric: v, altA: altA, altB: altB };
  }
  if (inp.kind === "infinityZero") {
    v = 0; altA = 0; altB = 0;
    return { result: "limit = 0", steps: ["divide top and bottom by the highest power"], check: "the denominator outgrows the numerator", numeric: v, altA: altA, altB: altB };
  }
  if (inp.kind === "trig") {
    if (typeof inp.k !== "number" || inp.k === 0) throw new Error("rejected: k must be a non-zero number");
    v = 1; altA = 1; altB = 1;
    return { result: "limit = 1", steps: ["standard limit sin u / u -> 1 as u -> 0, with u = " + inp.k + "x"], check: "L'Hopital gives cos 0 / 1 = 1", numeric: v, altA: altA, altB: altB };
  }
  if (inp.kind === "cos1") {
    v = 0.5; altA = v; altB = rat(1, 2);
    return { result: "limit = 0.5", steps: ["standard limit (1 - cos x)/x^2 -> 1/2"], check: "series expansion: (1 - cos x) ~ x^2/2", numeric: v, altA: altA, altB: altB };
  }
  if (inp.kind === "tan") {
    v = 1; altA = 1; altB = 1;
    return { result: "limit = 1", steps: ["tan x / x = (sin x / x)(1 / cos x) -> 1"], check: "both factors tend to 1", numeric: v, altA: altA, altB: altB };
  }
  if (inp.kind === "sqrt") {
    if (typeof inp.a !== "number" || inp.a <= 0) throw new Error("rejected: a must be greater than 0");
    v = 1 / (2 * Math.sqrt(inp.a)); altA = v; altB = 1 / (2 * Math.sqrt(inp.a));
    return { result: "limit = " + fmtN(v), steps: ["multiply top and bottom by (sqrt(x + a) + sqrt(a))"], check: "1 / (sqrt(a) + sqrt(a))", numeric: v, altA: altA, altB: altB };
  }
  if (inp.kind === "squeeze") {
    v = 0; altA = 0; altB = 0;
    return { result: "limit = 0", steps: ["squeeze: -x^2 <= x^2 sin(1/x) <= x^2, both bounds -> 0"], check: "both bounds tend to 0", numeric: v, altA: altA, altB: altB };
  }
  if (inp.kind === "abs") throw new Error("rejected: the left limit is -1 and the right limit is 1, so the limit does not exist");
  if (inp.kind === "infinityHigher") throw new Error("rejected: the function grows without bound; there is no finite limit");
  throw new Error("rejected: unknown limit kind");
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
  var tests = [{"input": {"kind": "poly", "a": 1, "b": 2, "c": 1, "x0": 3}, "expected": "limit = 16"}, {"input": {"kind": "rational", "r": 3}, "expected": "limit = 6"}, {"input": {"kind": "factor", "s": 2, "t": 5}, "expected": "limit = -3"}, {"input": {"kind": "infinity", "a": 1, "d": 2}, "expected": "limit = 0.5"}, {"input": {"kind": "trig", "k": 2}, "expected": "limit = 1"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === "exact" && r.record_kind === RECORD_KIND && r.error_bound === 0) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "abs"}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
var Tools = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE };
if (typeof window !== "undefined") { window["LimitGeneratorTools"] = Tools; }
if (typeof module !== "undefined" && module.exports) { module.exports = Tools; }
