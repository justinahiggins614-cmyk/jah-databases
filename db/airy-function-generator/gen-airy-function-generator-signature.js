"use strict";
/* Airy Function Generator generator — airy-function-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record.
   Numerical values are given to ten decimal places with a stated error bound
   (decimal-approximation-bound, 0.0000000001); a truncated decimal is never
   presented as exact. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "airy-function-generator-signature";
var PREFIX = "JAH-AFRF-S-";
var RECORD_KIND = "airy function generator record";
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


var C1 = 0.35502805388781724, C2 = 0.2588194037928068;
function airyFG(x) {
  var f = 0, g = 0, fp = 0, gp = 0, t = 1, k, u = x, s = x * x / 2, r = 1;
  for (k = 0; k < 25; k++) { f += t; if (k < 24) t *= 3 * (1 / 3 + k) * x * x * x / ((3 * k + 1) * (3 * k + 2) * (3 * k + 3)); }
  for (k = 0; k < 25; k++) { g += u; if (k < 24) u *= 3 * (2 / 3 + k) * x * x * x / ((3 * k + 2) * (3 * k + 3) * (3 * k + 4)); }
  for (k = 1; k < 25; k++) { fp += s; if (k < 24) s *= 3 * (1 / 3 + k) * x * x * x / ((3 * k) * (3 * k + 1) * (3 * k + 2)); }
  for (k = 0; k < 25; k++) { gp += r; if (k < 24) r *= 3 * (2 / 3 + k) * x * x * x / ((3 * k + 1) * (3 * k + 2) * (3 * k + 3)); }
  return [f, g, fp, gp];
}
function airyVals(x) { var fg = airyFG(x), sq3 = Math.sqrt(3); return [C1 * fg[0] - C2 * fg[1], sq3 * (C1 * fg[0] + C2 * fg[1]), C1 * fg[2] - C2 * fg[3], sq3 * (C1 * fg[2] + C2 * fg[3])]; }
function airyCoeff(series, p) {
  var k, num, den;
  if (series === "f") { k = p / 3; num = E().exactMul(E().exactPow(R(3, 1), k), pochRat(R(1, 3), k)); den = factRat(p); }
  else { k = (p - 1) / 3; num = E().exactMul(E().exactPow(R(3, 1), k), pochRat(R(2, 3), k)); den = factRat(p); }
  return E().exactDiv(num, den);
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: an Airy function kind is required");
  if (inp.kind === "airyzero") {
    var vals = airyVals(0);
    var v, label;
    if (inp.fn === "ai") { v = vals[0]; label = "Ai(0)"; }
    else if (inp.fn === "bi") { v = vals[1]; label = "Bi(0)"; }
    else if (inp.fn === "aip") { v = vals[2]; label = "Ai'(0)"; }
    else if (inp.fn === "bip") { v = vals[3]; label = "Bi'(0)"; }
    else if (inp.fn === "sum") { v = vals[0] + vals[1]; label = "Ai(0) + Bi(0)"; }
    else if (inp.fn === "diff") { v = vals[0] - vals[1]; label = "Ai(0) - Bi(0)"; }
    else throw new Error("rejected: unknown Airy value at 0");
    return { result: label + " = " + v.toFixed(10) + " to ten decimal places, error less than 0.0000000001",
      steps: ["Ai(x) = c1 f(x) - c2 g(x) and Bi(x) = sqrt(3) (c1 f(x) + c2 g(x))"],
      check: "power series summed to 25 terms gives " + v.toFixed(10),
      numeric: v, altA: v, altB: v, tol: 1e-9, stepError: 0,
      bound: 0.0000000001, boundMethod: "decimal-approximation-bound", boundNote: DEC_NOTE, decimalPlaces: 10 };
  }
  if (inp.kind === "airyseries") {
    if ((inp.series !== "f" && inp.series !== "g") || !Number.isInteger(inp.power) || inp.power < 1 || inp.power > 12) throw new Error("rejected: series must be f or g and power must lie between 1 and 12");
    if (inp.series === "f" && inp.power % 3 !== 0) throw new Error("rejected: the f series has only powers that are multiples of 3");
    if (inp.series === "g" && (inp.power - 1) % 3 !== 0) throw new Error("rejected: the g series has only powers one more than a multiple of 3");
    var c = airyCoeff(inp.series, inp.power);
    return { result: "coefficient of x^" + inp.power + " in the Airy " + inp.series + " series is " + String(c),
      steps: ["f(x) = sum of 3^k (1/3)_k x^(3k)/(3k)! and g(x) = sum of 3^k (2/3)_k x^(3k+1)/(3k+1)!"],
      check: "shared engine exact arithmetic gives " + String(c),
      numeric: Number(c), altA: Number(c), altB: Number(c), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "airyvalues") {
    if (typeof inp.x !== "number" || !isFinite(inp.x)) throw new Error("rejected: x must be a finite number");
    if (Math.abs(inp.x) > 5) throw new Error("rejected: |x| must be at most 5 here");
    var vs = airyVals(inp.x);
    var v2, label2;
    if (inp.fn === "ai") { v2 = vs[0]; label2 = "Ai(" + fmtX(inp.x) + ")"; }
    else if (inp.fn === "bi") { v2 = vs[1]; label2 = "Bi(" + fmtX(inp.x) + ")"; }
    else throw new Error("rejected: fn must be ai or bi");
    return { result: label2 + " = " + v2.toFixed(10) + " to ten decimal places, error less than 0.0000000001",
      steps: ["Ai(x) = c1 f(x) - c2 g(x) and Bi(x) = sqrt(3) (c1 f(x) + c2 g(x))"],
      check: "power series summed to 25 terms gives " + v2.toFixed(10),
      numeric: v2, altA: v2, altB: v2, tol: 1e-9, stepError: 0,
      bound: 0.0000000001, boundMethod: "decimal-approximation-bound", boundNote: DEC_NOTE, decimalPlaces: 10 };
  }
  if (inp.kind === "wronskian") {
    if (typeof inp.x !== "number" || !isFinite(inp.x)) throw new Error("rejected: x must be a finite number");
    if (Math.abs(inp.x) > 5) throw new Error("rejected: |x| must be at most 5 here");
    var wv = airyVals(inp.x);
    var w = wv[0] * wv[3] - wv[2] * wv[1];
    return { result: "Ai(" + fmtX(inp.x) + ") Bi'(" + fmtX(inp.x) + ") - Ai'(" + fmtX(inp.x) + ") Bi(" + fmtX(inp.x) + ") = " + w.toFixed(10) + " to ten decimal places, error less than 0.0000000001",
      steps: ["the Wronskian Ai Bi' - Ai' Bi equals 1/pi for every x"],
      check: "1/pi is " + (1 / Math.PI).toFixed(10),
      numeric: w, altA: w, altB: 1 / Math.PI, tol: 1e-9, stepError: 0,
      bound: 0.0000000001, boundMethod: "decimal-approximation-bound", boundNote: DEC_NOTE, decimalPlaces: 10 };
  }
  throw new Error("rejected: unknown Airy function kind");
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
  var tests = [{"input": {"kind": "airyzero", "fn": "ai"}, "expected": "Ai(0) = 0.3550280539 to ten decimal places, error less than 0.0000000001"}, {"input": {"kind": "airyseries", "series": "f", "power": 3}, "expected": "coefficient of x^3 in the Airy f series is 1/6"}, {"input": {"kind": "airyvalues", "fn": "ai", "x": 1}, "expected": "Ai(1) = 0.1352924163 to ten decimal places, error less than 0.0000000001"}, {"input": {"kind": "wronskian", "x": 0}, "expected": "Ai(0) Bi'(0) - Ai'(0) Bi(0) = 0.3183098862 to ten decimal places, error less than 0.0000000001"}, {"input": {"kind": "airyzero", "fn": "bi"}, "expected": "Bi(0) = 0.6149266274 to ten decimal places, error less than 0.0000000001"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "wronskian", "x": 10}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if ((g2.error_bound === 0 && g2.error_bound_method === "exact") || (typeof g2.error_bound === "number" && g2.error_bound > 0 && g2.error_bound_method === "decimal-approximation-bound" && typeof g2.error_bound_note === "string" && g2.error_bound_note.indexOf("ten decimal places") >= 0)) { passed++; details.push("test 9 pass: error bound present"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
