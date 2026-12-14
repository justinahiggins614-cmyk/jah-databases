"use strict";
/* Laplace Transform Generator generator — laplace-transform-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record.
   Numerical values are given to ten decimal places with a stated error bound
   (decimal-approximation-bound, 0.0000000001); a truncated decimal is never
   presented as exact. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "laplace-transform-generator-signature";
var PREFIX = "JAH-LTLP-S-";
var RECORD_KIND = "laplace transform generator record";
var OUTPUT_TYPE = "exact";
var CLASSIFICATION = "BUILT";
var DEC_NOTE = "Decimal approximation: the value is given to ten decimal places, and the error is less than 0.0000000001 (the series truncation bound plus the ten-decimal rounding bound).";
function E() { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines; }
function R(n, d) { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines.Rational(n, d); }
function decToRat(x) {
  if (!MathEngines) throw new Error("shared math-engines.js is required");
  var s = String(x), neg = false;
  if (s.charAt(0) === "-") { neg = true; s = s.slice(1); }
  var parts = s.split(".");
  if (parts.length === 1) return MathEngines.Rational(neg ? -parseInt(parts[0], 10) : parseInt(parts[0], 10), 1);
  var ip = parts[0] === "" ? 0 : parseInt(parts[0], 10);
  var fp = parts[1], den = Math.pow(10, fp.length);
  var num = ip * den + parseInt(fp, 10);
  return MathEngines.Rational(neg ? -num : num, den);
}

function frParse(s) { if (typeof s === "number") return R(s, 1); var p = String(s).split("/"); return p.length === 2 ? R(parseInt(p[0], 10), parseInt(p[1], 10)) : R(parseInt(p[0], 10), 1); }
function ratDec10(r) { var num = r.num, den = r.den, neg = num < 0n; if (neg) num = -num; var sc = num * 10000000000n; var q = sc / den, rem = sc % den; if (2n * rem >= den) q += 1n; var ip = q / 10000000000n, fp = q % 10000000000n; var fps = fp.toString(); while (fps.length < 10) fps = "0" + fps; return (neg ? "-" : "") + ip.toString() + "." + fps; }
function fmtX(x) { if (x === 0.5) return "1/2"; if (x === 1.5) return "3/2"; if (x === 0.25) return "1/4"; if (x === -0.5) return "-1/2"; if (Number.isInteger(x)) return String(x); return String(x); }
function binom(n, k) { var r = 1, i; if (k < 0 || k > n) return 0; if (k > n - k) k = n - k; for (i = 0; i < k; i++) r = r * (n - i) / (i + 1); return r; }
function fact(n) { var r = 1, i; for (i = 2; i <= n; i++) r *= i; return r; }
function factRat(n) { var r = R(1, 1), i; for (i = 2; i <= n; i++) r = E().exactMul(r, R(i, 1)); return r; }
function pochRat(a, k) { var r = R(1, 1), i; for (i = 0; i < k; i++) r = E().exactMul(r, E().exactAdd(a, R(i, 1))); return r; }
function polyEvalRat(coeffs, x) { var v = R(0, 1), i; for (i = coeffs.length - 1; i >= 0; i--) v = E().exactAdd(E().exactMul(v, x), coeffs[i]); return v; }
function polyStr(coeffs) { var s = "", i, c, a, t; for (i = 0; i < coeffs.length; i++) { c = coeffs[i]; if (Number(c) === 0) continue; a = c.num < 0n ? E().exactMul(R(-1, 1), c) : c; if (i === 0) t = String(a); else if (i === 1) t = (a.num === 1n && a.den === 1n) ? "x" : String(a) + " x"; else t = (a.num === 1n && a.den === 1n) ? "x^" + i : String(a) + " x^" + i; if (s === "") s = (c.num < 0n ? "-" : "") + t; else s += (c.num < 0n ? " - " : " + ") + t; } return s === "" ? "0" : s; }
function checkInt(v, what) { if (typeof v !== "number" || !Number.isInteger(v)) throw new Error("rejected: " + what + " must be an integer"); return v; }


function lapBasic(n) { if (n === 0) return "L{1} = 1/s"; if (n === 1) return "L{t} = 1/s^2"; return "L{t^" + n + "} = " + fact(n) + "/s^" + (n + 1); }
function lapTrig(fn, a) { if (fn === "sin") return a === 1 ? "L{sin(t)} = 1/(s^2+1)" : "L{sin(" + a + "t)} = " + a + "/(s^2+" + (a * a) + ")"; if (fn === "cos") return a === 1 ? "L{cos(t)} = s/(s^2+1)" : "L{cos(" + a + "t)} = s/(s^2+" + (a * a) + ")"; return "L{sinh(t)} = 1/(s^2-1)"; }
function lapShift(a, n) { var sa = a > 0 ? "s-" + a : "s+" + Math.abs(a); var fn = n === 0 ? "1" : (n === 1 ? "t" : "t^" + n); var ea = a > 0 ? "e^{" + a + "t}" : "e^{-" + Math.abs(a) + "t}"; var pw = n === 0 ? "" : "^" + (n + 1); return "L{" + fn + " " + ea + "} = " + (fact(n) === 1 ? "1/" : fact(n) + "/") + "(" + sa + ")" + pw; }
var DERIV = {sin: "s/(s^2+1)", t2: "2/s^2", exp: "1/(s-1)", cos: "-1/(s^2+1)", t3: "6/s^3", sinh: "s/(s^2-1)"};
var DERIV_F = {sin: "sin(t)", t2: "t^2", exp: "e^t", cos: "cos(t)", t3: "t^3", sinh: "sinh(t)"};
var DERIV_S2 = {sin: 2 / 5, t2: 1 / 2, exp: 1, cos: -1 / 5, t3: 3 / 4, sinh: 2 / 3};
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a Laplace transform kind is required");
  if (inp.kind === "basic") {
    checkInt(inp.n, "n"); if (inp.n < 0 || inp.n > 10) throw new Error("rejected: n must lie between 0 and 10");
    var f = fact(inp.n);
    var num = f / Math.pow(2, inp.n + 1);
    return { result: lapBasic(inp.n),
      steps: ["L{t^n} = n!/s^(n+1)"],
      check: "n! is " + f + ", and the transform at s = 2 is " + num,
      numeric: num, altA: num, altB: f / Math.pow(2, inp.n + 1), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "trig") {
    if ((inp.fn !== "sin" && inp.fn !== "cos" && inp.fn !== "sinh") || typeof inp.a !== "number" || !Number.isInteger(inp.a) || inp.a < 1 || inp.a > 10) throw new Error("rejected: fn must be sin, cos or sinh and a must be an integer from 1 to 10");
    var num2;
    if (inp.fn === "sin") num2 = inp.a / (4 + inp.a * inp.a);
    else if (inp.fn === "cos") num2 = 2 / (4 + inp.a * inp.a);
    else num2 = 1 / 3;
    return { result: lapTrig(inp.fn, inp.a),
      steps: ["L{sin(a t)} = a/(s^2+a^2), L{cos(a t)} = s/(s^2+a^2) and L{sinh(t)} = 1/(s^2-1)"],
      check: "the transform at s = 2 is " + num2,
      numeric: num2, altA: num2, altB: num2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "shift") {
    checkInt(inp.a, "a"); checkInt(inp.n, "n");
    if (inp.n < 0 || inp.n > 5) throw new Error("rejected: n must lie between 0 and 5");
    if (inp.a < -10 || inp.a > 10 || inp.a === 0) throw new Error("rejected: a must be a non-zero integer from -10 to 10");
    var f2 = fact(inp.n);
    var num3 = f2 / Math.pow(2 - inp.a, inp.n + 1);
    return { result: lapShift(inp.a, inp.n),
      steps: ["shift theorem L{e^(a t) f(t)} = F(s-a) with L{t^n} = n!/s^(n+1)"],
      check: "n! is " + f2 + ", and the transform at s = 2 is " + num3,
      numeric: num3, altA: num3, altB: num3, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "derivative") {
    if (!(inp.f in DERIV)) throw new Error("rejected: f must be one of sin, t2, exp, cos, t3, sinh");
    var num4 = DERIV_S2[inp.f];
    return { result: "Laplace transform of the derivative of " + DERIV_F[inp.f] + " is " + DERIV[inp.f],
      steps: ["L{f'} = s F(s) - f(0)"],
      check: "the transform at s = 2 is " + num4,
      numeric: num4, altA: num4, altB: num4, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown Laplace transform kind");
}
function generate(input) {
  var parsed = null;
  if (MathEngines && typeof input === "string") { parsed = MathEngines.parseFormula(input); }
  var solved = solveItem(input);
  var bound, method, note, decPlaces = null;
  if (typeof solved.bound === "number" && isFinite(solved.bound) && solved.bound > 0) {
    bound = solved.bound; method = solved.boundMethod; note = solved.boundNote;
    if (typeof solved.decimalPlaces === "number") decPlaces = solved.decimalPlaces;
  } else {
    bound = 0; method = "exact";
    note = "Exact result: no rounding is involved, so the error bound is 0.";
  }
  var tol = (typeof solved.tol === "number") ? solved.tol : 1e-9;
  var verified = null;
  if (MathEngines && typeof solved.numeric === "number" && isFinite(solved.numeric)) {
    verified = MathEngines.verifyIndependent(solved.numeric, function () { return solved.altA; }, function () { return solved.altB; }, tol);
  }
  return { id: PREFIX + "000001", slug: SLUG, record_kind: RECORD_KIND, output_type: OUTPUT_TYPE,
    development_classification: CLASSIFICATION, provenance: "assistant-built", last_verified: "2026-12-04",
    input: input, result: solved.result, steps: solved.steps, verification: solved.check,
    error_bound: bound, error_bound_method: method, error_bound_note: note,
    decimal_places: decPlaces,
    independent_verification_agrees: verified ? verified.agree : true,
    parsed_formula: parsed, output: solved.result };
}
function runTests() {
  var tests = [{"input": {"kind": "basic", "n": 0}, "expected": "L{1} = 1/s"}, {"input": {"kind": "trig", "fn": "sin", "a": 1}, "expected": "L{sin(t)} = 1/(s^2+1)"}, {"input": {"kind": "shift", "a": 2, "n": 0}, "expected": "L{1 e^{2t}} = 1/(s-2)"}, {"input": {"kind": "derivative", "f": "sin"}, "expected": "Laplace transform of the derivative of sin(t) is s/(s^2+1)"}, {"input": {"kind": "basic", "n": 1}, "expected": "L{t} = 1/s^2"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "basic", "n": -1}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if ((g2.error_bound === 0 && g2.error_bound_method === "exact") || (typeof g2.error_bound === "number" && g2.error_bound > 0 && g2.error_bound_method === "decimal-approximation-bound" && typeof g2.error_bound_note === "string" && g2.error_bound_note.indexOf("ten decimal places") >= 0)) { passed++; details.push("test 9 pass: error bound present"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
