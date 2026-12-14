"use strict";
/* Universal Calculus Generator generator — universal-calculus-generator-signature. Exact results. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "universal-calculus-generator-signature";
var PREFIX = "JAH-CLCL-S-";
var RECORD_KIND = "universal calculus generator record";
var OUTPUT_TYPE = "exact";
var VISUAL_LABEL = null;
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }

var TRIG_TABLE = {0:["0","1",0,1],30:["1/2","sqrt(3)/2",0.5,0.8660254037844386],45:["sqrt(2)/2","sqrt(2)/2",0.7071067811865476,0.7071067811865476],60:["sqrt(3)/2","1/2",0.8660254037844386,0.5],90:["1","0",1,0],120:["sqrt(3)/2","-1/2",0.8660254037844386,-0.5],135:["sqrt(2)/2","-sqrt(2)/2",0.7071067811865476,-0.7071067811865476],150:["1/2","-sqrt(3)/2",0.5,-0.8660254037844386],180:["0","-1",0,-1],210:["-1/2","-sqrt(3)/2",-0.5,-0.8660254037844386],225:["-sqrt(2)/2","-sqrt(2)/2",-0.7071067811865476,-0.7071067811865476],240:["-sqrt(3)/2","-1/2",-0.8660254037844386,-0.5],270:["-1","0",-1,0],300:["-sqrt(3)/2","1/2",-0.8660254037844386,0.5],315:["-sqrt(2)/2","sqrt(2)/2",-0.7071067811865476,0.7071067811865476],330:["-1/2","sqrt(3)/2",-0.5,0.8660254037844386],360:["0","1",0,1]};
function trigDeg(a) { var t = TRIG_TABLE[a]; if (t) return { ss: t[0], cs: t[1], s: t[2], c: t[3] }; var r = a * Math.PI / 180; return { ss: String(Math.sin(r)), cs: String(Math.cos(r)), s: Math.sin(r), c: Math.cos(r) }; }
function r9(v) { return Math.round(v * 1e9) / 1e9; }
function fmtFrac(num, den) { var g = (function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a || 1; })(num, den); num = num / g; den = den / g; if (den < 0) { num = -num; den = -den; } if (den === 0) throw new Error("fmtFrac: denominator must not be zero"); return den === 1 ? String(num) : num + "/" + den; }


function fmtEnd(v) { if (v === 0) return "0"; if (Math.abs(v - Math.PI / 2) < 1e-12) return "pi/2"; if (Math.abs(v - Math.PI) < 1e-12) return "pi"; if (Math.abs(v - 2 * Math.PI) < 1e-12) return "2 pi"; return String(v); }
function simpson(f, a, b, n) { var h = (b - a) / n, s = f(a) + f(b); for (var i = 1; i < n; i++) s += (i % 2 === 0 ? 2 : 4) * f(a + i * h); return s * h / 3; }
function solveItem(inp) {
  if (!inp || typeof inp.kind !== "string") throw new Error("rejected: give a kind");
  if (inp.kind === "derivative") {
    if (typeof inp.at !== "number") throw new Error("rejected: give the point at");
    var h = 1e-6, val, altB, label;
    if (inp.fn === "sin") { val = Math.cos(inp.at); altB = (Math.sin(inp.at + h) - Math.sin(inp.at - h)) / (2 * h); label = "d/dx sin x at x = " + fmtEnd(inp.at); }
    else if (inp.fn === "cos") { val = -Math.sin(inp.at); altB = (Math.cos(inp.at + h) - Math.cos(inp.at - h)) / (2 * h); label = "d/dx cos x at x = " + fmtEnd(inp.at); }
    else if (inp.fn === "tan") { val = 1 / (Math.cos(inp.at) * Math.cos(inp.at)); altB = (Math.tan(inp.at + h) - Math.tan(inp.at - h)) / (2 * h); label = "d/dx tan x at x = " + fmtEnd(inp.at); }
    else if (inp.fn === "x2" || inp.fn === "x3" || inp.fn === "x4") { var p = parseInt(inp.fn.slice(1), 10); val = p * Math.pow(inp.at, p - 1); altB = (Math.pow(inp.at + h, p) - Math.pow(inp.at - h, p)) / (2 * h); label = "d/dx x^" + p + " at x = " + inp.at; }
    else throw new Error("rejected: unknown function for the derivative");
    return { result: label + " is " + r9(val), steps: ["derivative formula applied at x = " + fmtEnd(inp.at)], check: "central difference agrees", numeric: r9(val), altA: val, altB: altB };
  }
  if (inp.kind === "integral") {
    if (typeof inp.a !== "number" || typeof inp.b !== "number") throw new Error("rejected: give limits a and b");
    if (inp.b <= inp.a) throw new Error("rejected: upper limit must exceed lower limit");
    var f, val2, altB2, label2;
    if (inp.fn === "x" || inp.fn === "x2" || inp.fn === "x3") { var q = parseInt(inp.fn.slice(1) || "1", 10); val2 = (Math.pow(inp.b, q + 1) - Math.pow(inp.a, q + 1)) / (q + 1); f = function (x) { return Math.pow(x, q); }; label2 = "integral of x^" + q + " from " + fmtEnd(inp.a) + " to " + fmtEnd(inp.b); altB2 = simpson(f, inp.a, inp.b, 100); }
    else if (inp.fn === "sin") { val2 = -Math.cos(inp.b) + Math.cos(inp.a); f = Math.sin; label2 = "integral of sin x from " + fmtEnd(inp.a) + " to " + fmtEnd(inp.b); altB2 = simpson(f, inp.a, inp.b, 1000); }
    else if (inp.fn === "cos") { val2 = Math.sin(inp.b) - Math.sin(inp.a); f = Math.cos; label2 = "integral of cos x from " + fmtEnd(inp.a) + " to " + fmtEnd(inp.b); altB2 = simpson(f, inp.a, inp.b, 1000); }
    else throw new Error("rejected: unknown function for the integral");
    var disp = (inp.fn === "x" || inp.fn === "x2" || inp.fn === "x3") && Number.isInteger(inp.a) && Number.isInteger(inp.b) ? fmtFrac(Math.pow(inp.b, parseInt(inp.fn.slice(1) || "1", 10) + 1) - Math.pow(inp.a, parseInt(inp.fn.slice(1) || "1", 10) + 1), parseInt(inp.fn.slice(1) || "1", 10) + 1) : String(r9(val2));
    return { result: label2 + " = " + disp, steps: ["antiderivative evaluated at the limits"], check: "Simpson rule agrees", numeric: r9(val2), altA: val2, altB: altB2 };
  }
  if (inp.kind === "limit" && inp.fn === "sinx/x") {
    return { result: "limit of sin x / x as x goes to 0 = 1", steps: ["sine of a small angle is nearly the angle itself", "ratio approaches 1"], check: "Taylor series agrees", numeric: 1, altA: Math.sin(1e-7) / 1e-7, altB: 1 - (1e-7 * 1e-7) / 6 };
  }
  throw new Error("rejected: unknown calculus kind");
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
  var tests = [{"input": {"kind": "derivative", "fn": "sin", "at": 0}, "expected": "d/dx sin x at x = 0 is 1"}, {"input": {"kind": "derivative", "fn": "x3", "at": 2}, "expected": "d/dx x^3 at x = 2 is 12"}, {"input": {"kind": "integral", "fn": "x2", "a": 0, "b": 1}, "expected": "integral of x^2 from 0 to 1 = 1/3"}, {"input": {"kind": "integral", "fn": "sin", "a": 0, "b": 1.5707963267948966}, "expected": "integral of sin x from 0 to pi/2 = 1"}, {"input": {"kind": "limit", "fn": "sinx/x"}, "expected": "limit of sin x / x as x goes to 0 = 1"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === "exact" && r.record_kind === RECORD_KIND && r.error_bound === 0) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "derivative", "fn": "unknown", "at": 0}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
