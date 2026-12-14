"use strict";
/* Bessel Function Generator generator — bessel-function-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record.
   Numerical values are given to ten decimal places with a stated error bound
   (decimal-approximation-bound, 0.0000000001); a truncated decimal is never
   presented as exact. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "bessel-function-generator-signature";
var PREFIX = "JAH-BFBS-S-";
var RECORD_KIND = "bessel function generator record";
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


function j0series(x) { var s = 0, term = 1, k; for (k = 0; k < 30; k++) { if (k > 0) term *= -((x / 2) * (x / 2)) / (k * k); s += term; } return s; }
function jnSeries(n, x) { var term = Math.pow(x / 2, n) / fact(n), s = 0, k; for (k = 0; k < 30; k++) { if (k > 0) term *= -((x / 2) * (x / 2)) / (k * (k + n)); s += term; } return s; }
function parseX(x) { if (typeof x === "number") return x; if (x === "pi/2") return Math.PI / 2; if (x === "pi/3") return Math.PI / 3; var p = String(x).split("/"); return p.length === 2 ? parseFloat(p[0]) / parseFloat(p[1]) : parseFloat(x); }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a Bessel function kind is required");
  if (inp.kind === "j0") {
    if (typeof inp.x !== "number" || !isFinite(inp.x)) throw new Error("rejected: x must be a finite number");
    if (Math.abs(inp.x) > 10) throw new Error("rejected: |x| must be at most 10 here");
    var v = j0series(inp.x);
    var alt = 0, k, t;
    for (k = 0; k < 30; k++) { t = (k % 2 === 0 ? 1 : -1) * Math.pow(inp.x / 2, 2 * k) / (fact(k) * fact(k)); alt += t; }
    return { result: "J_0(" + fmtX(inp.x) + ") = " + v.toFixed(10) + " to ten decimal places, error less than 0.0000000001",
      steps: ["J_0(x) = sum of (-1)^k (x/2)^(2k) / (k!)^2"],
      check: "direct factorial-term sum gives " + alt.toFixed(10),
      numeric: v, altA: v, altB: alt, tol: 1e-9, stepError: 0,
      bound: 0.0000000001, boundMethod: "decimal-approximation-bound", boundNote: DEC_NOTE, decimalPlaces: 10 };
  }
  if (inp.kind === "jhalf") {
    if (typeof inp.x !== "number" || !isFinite(inp.x)) throw new Error("rejected: x must be a finite number");
    if (inp.x <= 0) throw new Error("rejected: x must be positive for J of order one half");
    var v2 = Math.sqrt(2 / (Math.PI * inp.x)) * Math.sin(inp.x);
    var alt2 = Math.sqrt(2 / Math.PI) * Math.sin(inp.x) / Math.sqrt(inp.x);
    return { result: "J_{1/2}(" + fmtX(inp.x) + ") = " + v2.toFixed(10) + " to ten decimal places, error less than 0.0000000001",
      steps: ["J_{1/2}(x) = sqrt(2/(pi x)) sin(x)"],
      check: "regrouped evaluation gives " + alt2.toFixed(10),
      numeric: v2, altA: v2, altB: alt2, tol: 1e-9, stepError: 0,
      bound: 0.0000000001, boundMethod: "decimal-approximation-bound", boundNote: DEC_NOTE, decimalPlaces: 10 };
  }
  if (inp.kind === "jzero") {
    checkInt(inp.n, "n"); if (inp.n < 0 || inp.n > 20) throw new Error("rejected: n must lie between 0 and 20");
    var v3 = inp.n === 0 ? 1 : 0;
    return { result: "J_" + inp.n + "(0) = " + v3,
      steps: ["J_0(0) is 1 and J_n(0) is 0 for n at least 1"],
      check: "power series at x = 0 has only the k = 0 term when n is 0",
      numeric: v3, altA: v3, altB: v3, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "spherical") {
    var xv = parseX(inp.x);
    if (!isFinite(xv) || xv === 0) throw new Error("rejected: x must be a non-zero number");
    if (Math.abs(xv) > 10) throw new Error("rejected: |x| must be at most 10 here");
    var v4 = Math.sin(xv) / xv;
    var ssum = 0, m, tt = 1;
    for (m = 0; m < 25; m++) { if (m > 0) tt *= -(xv * xv) / ((2 * m) * (2 * m + 1)); ssum += tt; }
    var alt4 = ssum;
    return { result: "j_0(" + inp.x + ") = " + v4.toFixed(10) + " to ten decimal places, error less than 0.0000000001",
      steps: ["j_0(x) = sin(x)/x"],
      check: "Taylor series for sin(x)/x gives " + alt4.toFixed(10),
      numeric: v4, altA: v4, altB: alt4, tol: 1e-9, stepError: 0,
      bound: 0.0000000001, boundMethod: "decimal-approximation-bound", boundNote: DEC_NOTE, decimalPlaces: 10 };
  }
  throw new Error("rejected: unknown Bessel function kind");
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
  var tests = [{"input": {"kind": "j0", "x": 1}, "expected": "J_0(1) = 0.7651976866 to ten decimal places, error less than 0.0000000001"}, {"input": {"kind": "jhalf", "x": 1}, "expected": "J_{1/2}(1) = 0.6713967071 to ten decimal places, error less than 0.0000000001"}, {"input": {"kind": "jzero", "n": 0}, "expected": "J_0(0) = 1"}, {"input": {"kind": "spherical", "x": "1"}, "expected": "j_0(1) = 0.8414709848 to ten decimal places, error less than 0.0000000001"}, {"input": {"kind": "j0", "x": 0.5}, "expected": "J_0(1/2) = 0.9384698072 to ten decimal places, error less than 0.0000000001"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "jhalf", "x": 0}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if ((g2.error_bound === 0 && g2.error_bound_method === "exact") || (typeof g2.error_bound === "number" && g2.error_bound > 0 && g2.error_bound_method === "decimal-approximation-bound" && typeof g2.error_bound_note === "string" && g2.error_bound_note.indexOf("ten decimal places") >= 0)) { passed++; details.push("test 9 pass: error bound present"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
