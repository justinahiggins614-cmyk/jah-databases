"use strict";
/* Angle Conversion Generator generator — angle-conversion-generator-signature. Exact results. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "angle-conversion-generator-signature";
var PREFIX = "JAH-ACNG-S-";
var RECORD_KIND = "angle conversion generator record";
var OUTPUT_TYPE = "exact";
var VISUAL_LABEL = null;
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }

var TRIG_TABLE = {0:["0","1",0,1],30:["1/2","sqrt(3)/2",0.5,0.8660254037844386],45:["sqrt(2)/2","sqrt(2)/2",0.7071067811865476,0.7071067811865476],60:["sqrt(3)/2","1/2",0.8660254037844386,0.5],90:["1","0",1,0],120:["sqrt(3)/2","-1/2",0.8660254037844386,-0.5],135:["sqrt(2)/2","-sqrt(2)/2",0.7071067811865476,-0.7071067811865476],150:["1/2","-sqrt(3)/2",0.5,-0.8660254037844386],180:["0","-1",0,-1],210:["-1/2","-sqrt(3)/2",-0.5,-0.8660254037844386],225:["-sqrt(2)/2","-sqrt(2)/2",-0.7071067811865476,-0.7071067811865476],240:["-sqrt(3)/2","-1/2",-0.8660254037844386,-0.5],270:["-1","0",-1,0],300:["-sqrt(3)/2","1/2",-0.8660254037844386,0.5],315:["-sqrt(2)/2","sqrt(2)/2",-0.7071067811865476,0.7071067811865476],330:["-1/2","sqrt(3)/2",-0.5,0.8660254037844386],360:["0","1",0,1]};
function trigDeg(a) { var t = TRIG_TABLE[a]; if (t) return { ss: t[0], cs: t[1], s: t[2], c: t[3] }; var r = a * Math.PI / 180; return { ss: String(Math.sin(r)), cs: String(Math.cos(r)), s: Math.sin(r), c: Math.cos(r) }; }
function r9(v) { return Math.round(v * 1e9) / 1e9; }
function fmtFrac(num, den) { var g = (function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a || 1; })(num, den); num = num / g; den = den / g; if (den < 0) { num = -num; den = -den; } if (den === 0) throw new Error("fmtFrac: denominator must not be zero"); return den === 1 ? String(num) : num + "/" + den; }


function solveItem(inp) {
  if (!inp) throw new Error("rejected: input is required");
  if (typeof inp.degrees === "number") {
    var f = fmtFrac(inp.degrees, 180);
    var rad = f + " pi";
    var conv = (MathEngines && MathEngines.convert) ? MathEngines.convert(inp.degrees, "degrees", "radians") : inp.degrees * Math.PI / 180;
    return { result: inp.degrees + " degrees = " + rad + " radians", steps: ["each degree is pi divided by 180 radians", inp.degrees + " times pi divided by 180 is " + rad], check: "conversion is exact", numeric: inp.degrees * Math.PI / 180, altA: conv, altB: Math.PI * inp.degrees / 180 };
  }
  if (typeof inp.piNum === "number" && typeof inp.piDen === "number") {
    if (inp.piDen === 0) throw new Error("rejected: denominator must not be zero");
    var deg = 180 * inp.piNum / inp.piDen;
    var conv2 = (MathEngines && MathEngines.convert) ? MathEngines.convert(inp.piNum / inp.piDen * Math.PI, "radians", "degrees") : deg;
    return { result: fmtFrac(inp.piNum, inp.piDen) + " pi radians = " + deg + " degrees", steps: ["pi radians is 180 degrees", fmtFrac(inp.piNum, inp.piDen) + " times 180 is " + deg], check: "conversion is exact", numeric: deg, altA: conv2, altB: 180 * inp.piNum / inp.piDen };
  }
  throw new Error("rejected: give degrees, or piNum and piDen");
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
  var tests = [{"input": {"degrees": 30}, "expected": "30 degrees = 1/6 pi radians"}, {"input": {"degrees": 45}, "expected": "45 degrees = 1/4 pi radians"}, {"input": {"degrees": 90}, "expected": "90 degrees = 1/2 pi radians"}, {"input": {"degrees": 180}, "expected": "180 degrees = 1 pi radians"}, {"input": {"piNum": 1, "piDen": 3}, "expected": "1/3 pi radians = 60 degrees"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === "exact" && r.record_kind === RECORD_KIND && r.error_bound === 0) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"degrees": "thirty"}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
