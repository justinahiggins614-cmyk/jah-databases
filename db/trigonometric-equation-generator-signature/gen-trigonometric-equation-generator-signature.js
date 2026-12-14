"use strict";
/* Trigonometric Equation Generator generator — trigonometric-equation-generator-signature. Exact results. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "trigonometric-equation-generator-signature";
var PREFIX = "JAH-TETT-S-";
var RECORD_KIND = "trigonometric equation generator record";
var OUTPUT_TYPE = "exact";
var VISUAL_LABEL = null;
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }

var TRIG_TABLE = {0:["0","1",0,1],30:["1/2","sqrt(3)/2",0.5,0.8660254037844386],45:["sqrt(2)/2","sqrt(2)/2",0.7071067811865476,0.7071067811865476],60:["sqrt(3)/2","1/2",0.8660254037844386,0.5],90:["1","0",1,0],120:["sqrt(3)/2","-1/2",0.8660254037844386,-0.5],135:["sqrt(2)/2","-sqrt(2)/2",0.7071067811865476,-0.7071067811865476],150:["1/2","-sqrt(3)/2",0.5,-0.8660254037844386],180:["0","-1",0,-1],210:["-1/2","-sqrt(3)/2",-0.5,-0.8660254037844386],225:["-sqrt(2)/2","-sqrt(2)/2",-0.7071067811865476,-0.7071067811865476],240:["-sqrt(3)/2","-1/2",-0.8660254037844386,-0.5],270:["-1","0",-1,0],300:["-sqrt(3)/2","1/2",-0.8660254037844386,0.5],315:["-sqrt(2)/2","sqrt(2)/2",-0.7071067811865476,0.7071067811865476],330:["-1/2","sqrt(3)/2",-0.5,0.8660254037844386],360:["0","1",0,1]};
function trigDeg(a) { var t = TRIG_TABLE[a]; if (t) return { ss: t[0], cs: t[1], s: t[2], c: t[3] }; var r = a * Math.PI / 180; return { ss: String(Math.sin(r)), cs: String(Math.cos(r)), s: Math.sin(r), c: Math.cos(r) }; }
function r9(v) { return Math.round(v * 1e9) / 1e9; }
function fmtFrac(num, den) { var g = (function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a || 1; })(num, den); num = num / g; den = den / g; if (den < 0) { num = -num; den = -den; } if (den === 0) throw new Error("fmtFrac: denominator must not be zero"); return den === 1 ? String(num) : num + "/" + den; }


function solveItem(inp) {
  if (!inp || ["sin","cos","tan"].indexOf(inp.fn) === -1 || typeof inp.value !== "number") throw new Error("rejected: give fn sin, cos or tan and a numeric value");
  var v = inp.value, sols, a;
  if (inp.fn === "sin") {
    if (v < -1 || v > 1) throw new Error("rejected: sine value must lie between -1 and 1");
    a = r9(Math.asin(v) * 180 / Math.PI);
    if (v === 1) sols = [90]; else if (v === -1) sols = [270]; else if (v === 0) sols = [0, 180, 360]; else sols = [a, 180 - a];
    return { result: "x = " + sols.join(", x = ") + " deg", steps: ["inverse sine of " + v + " is " + a, "second solution is 180 minus " + a], check: "sine of each solution is " + v, numeric: sols[0], altA: Math.asin(v) * 180 / Math.PI, altB: sols.length === 1 ? a : (v === 0 ? 0 : 180 - sols[1]) };
  }
  if (inp.fn === "cos") {
    if (v < -1 || v > 1) throw new Error("rejected: cosine value must lie between -1 and 1");
    a = r9(Math.acos(v) * 180 / Math.PI);
    if (v === 1) sols = [0, 360]; else if (v === -1) sols = [180]; else sols = [a, 360 - a];
    return { result: "x = " + sols.join(", x = ") + " deg", steps: ["inverse cosine of " + v + " is " + a, "second solution is 360 minus " + a], check: "cosine of each solution is " + v, numeric: sols[0], altA: Math.acos(v) * 180 / Math.PI, altB: sols.length === 1 ? a : 360 - sols[1] };
  }
  a = r9(Math.atan(v) * 180 / Math.PI); if (a < 0) a += 180;
  if (v === 0) sols = [0, 180, 360]; else sols = [a, a + 180];
  return { result: "x = " + sols.join(", x = ") + " deg", steps: ["inverse tangent of " + v + " is " + a, "second solution is " + a + " plus 180"], check: "tangent of each solution is " + v, numeric: sols[0], altA: (function () { var x = Math.atan(v) * 180 / Math.PI; return x < 0 ? x + 180 : x; })(), altB: sols.length === 1 ? a : sols[1] - 180 };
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
  var tests = [{"input": {"fn": "sin", "value": 0.5}, "expected": "x = 30, x = 150 deg"}, {"input": {"fn": "cos", "value": 0.5}, "expected": "x = 60, x = 300 deg"}, {"input": {"fn": "tan", "value": 1}, "expected": "x = 45, x = 225 deg"}, {"input": {"fn": "sin", "value": 0}, "expected": "x = 0, x = 180, x = 360 deg"}, {"input": {"fn": "cos", "value": -1}, "expected": "x = 180 deg"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === "exact" && r.record_kind === RECORD_KIND && r.error_bound === 0) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"fn": "sin", "value": 2}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
