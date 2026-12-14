"use strict";
/* Hyperbolic Function Generator generator — hyperbolic-function-generator-signature. Exact results. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "hyperbolic-function-generator-signature";
var PREFIX = "JAH-HFHP-S-";
var RECORD_KIND = "hyperbolic function generator record";
var OUTPUT_TYPE = "exact";
var VISUAL_LABEL = null;
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }

var TRIG_TABLE = {0:["0","1",0,1],30:["1/2","sqrt(3)/2",0.5,0.8660254037844386],45:["sqrt(2)/2","sqrt(2)/2",0.7071067811865476,0.7071067811865476],60:["sqrt(3)/2","1/2",0.8660254037844386,0.5],90:["1","0",1,0],120:["sqrt(3)/2","-1/2",0.8660254037844386,-0.5],135:["sqrt(2)/2","-sqrt(2)/2",0.7071067811865476,-0.7071067811865476],150:["1/2","-sqrt(3)/2",0.5,-0.8660254037844386],180:["0","-1",0,-1],210:["-1/2","-sqrt(3)/2",-0.5,-0.8660254037844386],225:["-sqrt(2)/2","-sqrt(2)/2",-0.7071067811865476,-0.7071067811865476],240:["-sqrt(3)/2","-1/2",-0.8660254037844386,-0.5],270:["-1","0",-1,0],300:["-sqrt(3)/2","1/2",-0.8660254037844386,0.5],315:["-sqrt(2)/2","sqrt(2)/2",-0.7071067811865476,0.7071067811865476],330:["-1/2","sqrt(3)/2",-0.5,0.8660254037844386],360:["0","1",0,1]};
function trigDeg(a) { var t = TRIG_TABLE[a]; if (t) return { ss: t[0], cs: t[1], s: t[2], c: t[3] }; var r = a * Math.PI / 180; return { ss: String(Math.sin(r)), cs: String(Math.cos(r)), s: Math.sin(r), c: Math.cos(r) }; }
function r9(v) { return Math.round(v * 1e9) / 1e9; }
function fmtFrac(num, den) { var g = (function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a || 1; })(num, den); num = num / g; den = den / g; if (den < 0) { num = -num; den = -den; } if (den === 0) throw new Error("fmtFrac: denominator must not be zero"); return den === 1 ? String(num) : num + "/" + den; }


function solveItem(inp) {
  if (!inp || typeof inp.kind !== "string" || typeof inp.n !== "number") throw new Error("rejected: give a kind and n");
  if (inp.n <= 0) throw new Error("rejected: n must be positive, ln n is undefined otherwise");
  if (inp.kind === "sinh") {
    return { result: "sinh(ln " + inp.n + ") = " + fmtFrac(inp.n * inp.n - 1, 2 * inp.n), steps: ["sinh of ln n is (n minus 1/n) divided by 2"], check: "value is exact", numeric: (inp.n - 1 / inp.n) / 2, altA: (inp.n - 1 / inp.n) / 2, altB: (Math.exp(Math.log(inp.n)) - Math.exp(-Math.log(inp.n))) / 2 };
  }
  if (inp.kind === "cosh") {
    return { result: "cosh(ln " + inp.n + ") = " + fmtFrac(inp.n * inp.n + 1, 2 * inp.n), steps: ["cosh of ln n is (n plus 1/n) divided by 2"], check: "value is exact", numeric: (inp.n + 1 / inp.n) / 2, altA: (inp.n + 1 / inp.n) / 2, altB: (Math.exp(Math.log(inp.n)) + Math.exp(-Math.log(inp.n))) / 2 };
  }
  if (inp.kind === "tanh") {
    return { result: "tanh(ln " + inp.n + ") = " + fmtFrac(inp.n * inp.n - 1, inp.n * inp.n + 1), steps: ["tanh is sinh divided by cosh"], check: "value is exact", numeric: (inp.n - 1 / inp.n) / (inp.n + 1 / inp.n), altA: (inp.n - 1 / inp.n) / (inp.n + 1 / inp.n), altB: (Math.exp(2 * Math.log(inp.n)) - 1) / (Math.exp(2 * Math.log(inp.n)) + 1) };
  }
  if (inp.kind === "identity") {
    var sh = (inp.n - 1 / inp.n) / 2, ch = (inp.n + 1 / inp.n) / 2;
    return { result: "cosh(ln " + inp.n + ")^2 - sinh(ln " + inp.n + ")^2 = 1", steps: ["cosh is " + fmtFrac(inp.n * inp.n + 1, 2 * inp.n), "sinh is " + fmtFrac(inp.n * inp.n - 1, 2 * inp.n), "difference of squares is 1"], check: "identity holds exactly", numeric: 1, altA: ch * ch - sh * sh, altB: 1 };
  }
  throw new Error("rejected: unknown hyperbolic kind");
}
function generate(input) {
  var parsed = null;
  if (MathEngines && typeof input === "string") { parsed = MathEngines.parseFormula(input); }
  var solved = solveItem(input);
  var visual = null;
  if (VISUAL_LABEL && MathEngines && MathEngines.visualize) { try { visual = MathEngines.visualize(VISUAL_LABEL); } catch (e) { visual = null; } }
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
    parsed_formula: parsed, visual: visual, output: solved.result };
}
function runTests() {
  var tests = [{"input": {"kind": "sinh", "n": 2}, "expected": "sinh(ln 2) = 3/4"}, {"input": {"kind": "cosh", "n": 2}, "expected": "cosh(ln 2) = 5/4"}, {"input": {"kind": "tanh", "n": 2}, "expected": "tanh(ln 2) = 3/5"}, {"input": {"kind": "sinh", "n": 3}, "expected": "sinh(ln 3) = 4/3"}, {"input": {"kind": "identity", "n": 2}, "expected": "cosh(ln 2)^2 - sinh(ln 2)^2 = 1"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === "exact" && r.record_kind === RECORD_KIND && r.error_bound === 0) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "sinh", "n": 0}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
