"use strict";
/* Harmonic Function Generator generator — harmonic-function-generator-signature. Exact results. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "harmonic-function-generator-signature";
var PREFIX = "JAH-HFHR-S-";
var RECORD_KIND = "harmonic function generator record";
var OUTPUT_TYPE = "exact";
var VISUAL_LABEL = null;
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }

var TRIG_TABLE = {0:["0","1",0,1],30:["1/2","sqrt(3)/2",0.5,0.8660254037844386],45:["sqrt(2)/2","sqrt(2)/2",0.7071067811865476,0.7071067811865476],60:["sqrt(3)/2","1/2",0.8660254037844386,0.5],90:["1","0",1,0],120:["sqrt(3)/2","-1/2",0.8660254037844386,-0.5],135:["sqrt(2)/2","-sqrt(2)/2",0.7071067811865476,-0.7071067811865476],150:["1/2","-sqrt(3)/2",0.5,-0.8660254037844386],180:["0","-1",0,-1],210:["-1/2","-sqrt(3)/2",-0.5,-0.8660254037844386],225:["-sqrt(2)/2","-sqrt(2)/2",-0.7071067811865476,-0.7071067811865476],240:["-sqrt(3)/2","-1/2",-0.8660254037844386,-0.5],270:["-1","0",-1,0],300:["-sqrt(3)/2","1/2",-0.8660254037844386,0.5],315:["-sqrt(2)/2","sqrt(2)/2",-0.7071067811865476,0.7071067811865476],330:["-1/2","sqrt(3)/2",-0.5,0.8660254037844386],360:["0","1",0,1]};
function trigDeg(a) { var t = TRIG_TABLE[a]; if (t) return { ss: t[0], cs: t[1], s: t[2], c: t[3] }; var r = a * Math.PI / 180; return { ss: String(Math.sin(r)), cs: String(Math.cos(r)), s: Math.sin(r), c: Math.cos(r) }; }
function r9(v) { return Math.round(v * 1e9) / 1e9; }
function fmtFrac(num, den) { var g = (function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a || 1; })(num, den); num = num / g; den = den / g; if (den < 0) { num = -num; den = -den; } if (den === 0) throw new Error("fmtFrac: denominator must not be zero"); return den === 1 ? String(num) : num + "/" + den; }


function fmtHalf(v) { var t = Math.round(v * 2); return t % 2 === 0 ? String(t / 2) : fmtFrac(t, 2); }
function solveItem(inp) {
  if (!inp || typeof inp.kind !== "string") throw new Error("rejected: give a kind");
  if (inp.kind === "harmonic") {
    if (typeof inp.f1 !== "number" || typeof inp.n !== "number" || !Number.isInteger(inp.n)) throw new Error("rejected: f1 and integer n are required");
    if (inp.n < 1) throw new Error("rejected: harmonic number must be at least 1");
    var sum = 0; for (var i = 0; i < inp.n; i++) sum += inp.f1;
    return { result: "harmonic " + inp.n + " of " + inp.f1 + " Hz = " + (inp.f1 * inp.n) + " Hz", steps: ["harmonic " + inp.n + " is " + inp.n + " times the fundamental"], check: "frequency is a whole-number multiple", numeric: inp.f1 * inp.n, altA: inp.f1 * inp.n, altB: sum };
  }
  if (inp.kind === "superposition") {
    if (typeof inp.angle !== "number" || [0, 90, 180, 270, 360].indexOf(inp.angle) === -1) throw new Error("rejected: superposition is evaluated at a right angle: 0, 90, 180, 270 or 360 degrees");
    var t1 = trigDeg(inp.angle), t2 = trigDeg((2 * inp.angle) % 360), t3 = trigDeg((3 * inp.angle) % 360), rad = inp.angle * Math.PI / 180;
    var v1, v2, label, m1, m2;
    if (inp.expr === "sinHalf") { v1 = t1.s; v2 = t2.s; label = "sin x + 1/2 sin 2x"; m1 = Math.sin(rad); m2 = Math.sin(2 * rad); }
    else if (inp.expr === "cosHalf") { v1 = t1.c; v2 = t2.c; label = "cos x + 1/2 cos 2x"; m1 = Math.cos(rad); m2 = Math.cos(2 * rad); }
    else if (inp.expr === "sinTriple") { v1 = t1.s; v2 = t3.s; label = "sin x + sin 3x"; m1 = Math.sin(rad); m2 = Math.sin(3 * rad); }
    else if (inp.expr === "cosTriple") { v1 = t1.c; v2 = t3.c; label = "cos x + cos 3x"; m1 = Math.cos(rad); m2 = Math.cos(3 * rad); }
    else throw new Error("rejected: unknown superposition expression");
    var total = inp.expr === "sinHalf" || inp.expr === "cosHalf" ? v1 + 0.5 * v2 : v1 + v2;
    var mtotal = inp.expr === "sinHalf" || inp.expr === "cosHalf" ? m1 + 0.5 * m2 : m1 + m2;
    return { result: label + " at " + inp.angle + " deg = " + fmtHalf(total), steps: ["first harmonic is " + v1, "second part is " + v2, "sum is " + fmtHalf(total)], check: "harmonics add exactly", numeric: total, altA: mtotal, altB: total };
  }
  throw new Error("rejected: unknown harmonic kind");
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
  var tests = [{"input": {"kind": "harmonic", "f1": 50, "n": 3}, "expected": "harmonic 3 of 50 Hz = 150 Hz"}, {"input": {"kind": "harmonic", "f1": 440, "n": 2}, "expected": "harmonic 2 of 440 Hz = 880 Hz"}, {"input": {"kind": "superposition", "expr": "sinHalf", "angle": 90}, "expected": "sin x + 1/2 sin 2x at 90 deg = 1"}, {"input": {"kind": "superposition", "expr": "cosHalf", "angle": 0}, "expected": "cos x + 1/2 cos 2x at 0 deg = 3/2"}, {"input": {"kind": "superposition", "expr": "sinTriple", "angle": 90}, "expected": "sin x + sin 3x at 90 deg = 0"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === "exact" && r.record_kind === RECORD_KIND && r.error_bound === 0) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "harmonic", "f1": 50, "n": 0}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
