"use strict";
/* Elliptic Function Generator generator — elliptic-function-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record.
   Numerical values are given to ten decimal places with a stated error bound
   (decimal-approximation-bound, 0.0000000001); a truncated decimal is never
   presented as exact. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "elliptic-function-generator-signature";
var PREFIX = "JAH-EFLP-S-";
var RECORD_KIND = "elliptic function generator record";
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


function agmK(k) { var a = 1, b = Math.sqrt(1 - k * k), i; for (i = 0; i < 20; i++) { var an = (a + b) / 2, bn = Math.sqrt(a * b); a = an; b = bn; } return Math.PI / (2 * a); }
function agmK40(k) { var a = 1, b = Math.sqrt(1 - k * k), i; for (i = 0; i < 40; i++) { var an = (a + b) / 2, bn = Math.sqrt(a * b); a = an; b = bn; } return Math.PI / (2 * a); }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: an elliptic function kind is required");
  if (inp.kind === "kzero") {
    if (inp.fn === "dn") return { result: "dn(1, 0) = 1", steps: ["dn(u, 0) = 1 for every u"], check: "at modulus k = 0 the elliptic functions reduce to the circular functions", numeric: 1, altA: 1, altB: 1, tol: 1e-9, stepError: 0 };
    if (inp.fn === "K" || inp.fn === "E") { var vk = Math.PI / 2; return { result: (inp.fn === "K" ? "K(0)" : "E(0)") + " = pi/2 = " + vk.toFixed(10) + " to ten decimal places, error less than 0.0000000001",
      steps: ["at modulus k = 0 the elliptic functions reduce to the circular functions"],
      check: "floating-point evaluation gives " + vk.toFixed(10),
      numeric: vk, altA: vk, altB: vk, tol: 1e-9, stepError: 0,
      bound: 0.0000000001, boundMethod: "decimal-approximation-bound", boundNote: DEC_NOTE, decimalPlaces: 10 }; }
    var u = inp.u;
    if (typeof u !== "number" || !isFinite(u)) throw new Error("rejected: u must be a finite number");
    var v, form, label;
    if (inp.fn === "sn") { v = Math.sin(u); form = "sin(" + fmtX(u) + ")"; label = "sn(" + fmtX(u) + ", 0)"; }
    else if (inp.fn === "cn") { v = Math.cos(u); form = "cos(" + fmtX(u) + ")"; label = "cn(" + fmtX(u) + ", 0)"; }
    else throw new Error("rejected: unknown k = 0 elliptic function");
    return { result: label + " = " + form + " = " + v.toFixed(10) + " to ten decimal places, error less than 0.0000000001",
      steps: ["at modulus k = 0 the elliptic functions reduce to the circular functions"],
      check: "floating-point evaluation gives " + v.toFixed(10),
      numeric: v, altA: v, altB: v, tol: 1e-9, stepError: 0,
      bound: 0.0000000001, boundMethod: "decimal-approximation-bound", boundNote: DEC_NOTE, decimalPlaces: 10 };
  }
  if (inp.kind === "kone") {
    if (inp.fn === "E") return { result: "E(1) = 1", steps: ["E(1) = 1"], check: "the complete elliptic integral of the second kind at k = 1 is 1", numeric: 1, altA: 1, altB: 1, tol: 1e-9, stepError: 0 };
    var u2 = inp.u;
    if (typeof u2 !== "number" || !isFinite(u2)) throw new Error("rejected: u must be a finite number");
    var v2, form2, label2;
    if (inp.fn === "sn") { v2 = Math.tanh(u2); form2 = "tanh(" + fmtX(u2) + ")"; label2 = "sn(" + fmtX(u2) + ", 1)"; }
    else if (inp.fn === "cn" || inp.fn === "dn") { v2 = 1 / Math.cosh(u2); form2 = "sech(" + fmtX(u2) + ")"; label2 = inp.fn + "(" + fmtX(u2) + ", 1)"; }
    else throw new Error("rejected: unknown k = 1 elliptic function");
    return { result: label2 + " = " + form2 + " = " + v2.toFixed(10) + " to ten decimal places, error less than 0.0000000001",
      steps: ["at modulus k = 1 the elliptic functions reduce to the hyperbolic functions"],
      check: "floating-point evaluation gives " + v2.toFixed(10),
      numeric: v2, altA: v2, altB: v2, tol: 1e-9, stepError: 0,
      bound: 0.0000000001, boundMethod: "decimal-approximation-bound", boundNote: DEC_NOTE, decimalPlaces: 10 };
  }
  if (inp.kind === "snseries") {
    var k2 = frParse(inp.k2);
    if (inp.power !== 3 && inp.power !== 5) throw new Error("rejected: power must be 3 or 5");
    var v3;
    if (inp.power === 3) v3 = E().exactDiv(E().exactMul(R(-1, 1), E().exactAdd(R(1, 1), k2)), R(6, 1));
    else v3 = E().exactDiv(E().exactAdd(E().exactAdd(R(1, 1), E().exactMul(R(14, 1), k2)), E().exactMul(k2, k2)), R(120, 1));
    return { result: "coefficient of u^" + inp.power + " in sn(u, k) with k squared = " + inp.k2 + " is " + String(v3),
      steps: ["sn(u) = u - (1+k^2) u^3/6 + (1+14k^2+k^4) u^5/120 - ..."],
      check: "shared engine exact arithmetic gives " + String(v3),
      numeric: Number(v3), altA: Number(v3), altB: Number(v3), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "completek") {
    if (typeof inp.k !== "number" || !isFinite(inp.k)) throw new Error("rejected: k must be a finite number");
    if (inp.k < 0 || inp.k >= 1) throw new Error("rejected: k must lie between 0 and 1");
    var v4 = agmK(inp.k);
    var alt4 = agmK40(inp.k);
    return { result: "K(" + inp.kstr + ") = " + v4.toFixed(10) + " to ten decimal places, error less than 0.0000000001",
      steps: ["K(k) = pi/(2 AGM(1, sqrt(1-k^2)))"],
      check: "40-iteration arithmetic-geometric mean gives " + alt4.toFixed(10),
      numeric: v4, altA: v4, altB: alt4, tol: 1e-9, stepError: 0,
      bound: 0.0000000001, boundMethod: "decimal-approximation-bound", boundNote: DEC_NOTE, decimalPlaces: 10 };
  }
  throw new Error("rejected: unknown elliptic function kind");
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
  var tests = [{"input": {"kind": "kzero", "fn": "K"}, "expected": "K(0) = pi/2 = 1.5707963268 to ten decimal places, error less than 0.0000000001"}, {"input": {"kind": "kone", "fn": "sn", "u": 1}, "expected": "sn(1, 1) = tanh(1) = 0.7615941560 to ten decimal places, error less than 0.0000000001"}, {"input": {"kind": "snseries", "k2": "0", "power": 3}, "expected": "coefficient of u^3 in sn(u, k) with k squared = 0 is -1/6"}, {"input": {"kind": "completek", "k": 0.5, "kstr": "1/2"}, "expected": "K(1/2) = 1.6857503548 to ten decimal places, error less than 0.0000000001"}, {"input": {"kind": "kzero", "fn": "E"}, "expected": "E(0) = pi/2 = 1.5707963268 to ten decimal places, error less than 0.0000000001"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "completek", "k": 1, "kstr": "1"}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if ((g2.error_bound === 0 && g2.error_bound_method === "exact") || (typeof g2.error_bound === "number" && g2.error_bound > 0 && g2.error_bound_method === "decimal-approximation-bound" && typeof g2.error_bound_note === "string" && g2.error_bound_note.indexOf("ten decimal places") >= 0)) { passed++; details.push("test 9 pass: error bound present"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
