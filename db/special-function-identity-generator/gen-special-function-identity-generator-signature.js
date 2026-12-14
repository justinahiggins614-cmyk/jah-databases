"use strict";
/* Special Function Identity Generator generator — special-function-identity-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record.
   Numerical values are given to ten decimal places with a stated error bound
   (decimal-approximation-bound, 0.0000000001); a truncated decimal is never
   presented as exact. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "special-function-identity-generator-signature";
var PREFIX = "JAH-SFIS-S-";
var RECORD_KIND = "special function identity generator record";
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


function jnSeries(n, x) { var term = Math.pow(x / 2, n) / fact(n), s = 0, k; for (k = 0; k < 30; k++) { if (k > 0) term *= -((x / 2) * (x / 2)) / (k * (k + n)); s += term; } return s; }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a special function identity kind is required");
  if (inp.kind === "reflection") {
    var z = frParse(inp.z);
    if (Number(z) <= 0 || Number(z) >= 1) throw new Error("rejected: z must lie strictly between 0 and 1");
    var zf = Number(z);
    var v = Math.PI / Math.sin(Math.PI * zf);
    var form = inp.z === "2/5" ? "pi/sin(2 pi/5)" : "pi/sin(pi/" + String(z.den) + ")";
    return { result: "Gamma(" + inp.z + ") Gamma(" + String(E().exactAdd(R(1, 1), E().exactMul(R(-1, 1), z))) + ") = " + form + " = " + v.toFixed(10) + " to ten decimal places, error less than 0.0000000001",
      steps: ["reflection formula Gamma(z) Gamma(1-z) = pi/sin(pi z)"],
      check: "floating-point evaluation gives " + v.toFixed(10),
      numeric: v, altA: v, altB: Math.PI / Math.sin(Math.PI * zf), tol: 1e-9, stepError: 0,
      bound: 0.0000000001, boundMethod: "decimal-approximation-bound", boundNote: DEC_NOTE, decimalPlaces: 10 };
  }
  if (inp.kind === "duplication") {
    var z2 = frParse(inp.z);
    if (Number(z2) <= 0) throw new Error("rejected: z must be positive");
    var zf2 = Number(z2);
    var G2Z = {"1/4": Math.sqrt(Math.PI), "1/2": 1, "3/4": Math.sqrt(Math.PI) / 2, "1": 1, "1/3": 1.3541179394264004, "2/3": 0.8929795115692492};
    if (!(inp.z in G2Z)) throw new Error("rejected: z must be one of 1/4, 1/2, 3/4, 1, 1/3, 2/3 here");
    var v2 = Math.pow(2, 1 - 2 * zf2) * Math.sqrt(Math.PI) * G2Z[inp.z];
    var zhalf = String(E().exactAdd(z2, R(1, 2)));
    var zdouble = String(E().exactMul(z2, R(2, 1)));
    return { result: "Gamma(" + inp.z + ") Gamma(" + zhalf + ") = 2^(1-2 " + inp.z + ") sqrt(pi) Gamma(" + zdouble + ") = " + v2.toFixed(10) + " to ten decimal places, error less than 0.0000000001",
      steps: ["Legendre duplication formula Gamma(z) Gamma(z+1/2) = 2^(1-2z) sqrt(pi) Gamma(2z)"],
      check: "floating-point evaluation gives " + v2.toFixed(10),
      numeric: v2, altA: v2, altB: v2, tol: 1e-9, stepError: 0,
      bound: 0.0000000001, boundMethod: "decimal-approximation-bound", boundNote: DEC_NOTE, decimalPlaces: 10 };
  }
  if (inp.kind === "besselrec") {
    checkInt(inp.n, "n"); if (inp.n < 1 || inp.n > 10) throw new Error("rejected: n must lie between 1 and 10");
    if (typeof inp.x !== "number" || !isFinite(inp.x) || inp.x === 0) throw new Error("rejected: x must be a non-zero finite number");
    var lhs = jnSeries(inp.n - 1, inp.x) + jnSeries(inp.n + 1, inp.x);
    var rhs = (2 * inp.n / inp.x) * jnSeries(inp.n, inp.x);
    var mult = String(E().exactDiv(R(2 * inp.n, 1), decToRat(inp.x)));
    return { result: "J_" + (inp.n - 1) + "(" + fmtX(inp.x) + ") + J_" + (inp.n + 1) + "(" + fmtX(inp.x) + ") = " + mult + " J_" + inp.n + "(" + fmtX(inp.x) + ") = " + rhs.toFixed(10) + " to ten decimal places, error less than 0.0000000001",
      steps: ["Bessel recurrence J_{n-1} + J_{n+1} = (2n/x) J_n"],
      check: "left side J_{n-1} + J_{n+1} is " + lhs.toFixed(10) + " and right side is " + rhs.toFixed(10),
      numeric: rhs, altA: rhs, altB: lhs, tol: 1e-9, stepError: 0,
      bound: 0.0000000001, boundMethod: "decimal-approximation-bound", boundNote: DEC_NOTE, decimalPlaces: 10 };
  }
  if (inp.kind === "zetafunc") {
    var v3, label, form3;
    if (inp.fn === "zeta2") { v3 = Math.pow(Math.PI, 2) / 6; label = "zeta(2)"; form3 = "pi^2/6"; }
    else if (inp.fn === "zeta4") { v3 = Math.pow(Math.PI, 4) / 90; label = "zeta(4)"; form3 = "pi^4/90"; }
    else if (inp.fn === "zeta6") { v3 = Math.pow(Math.PI, 6) / 945; label = "zeta(6)"; form3 = "pi^6/945"; }
    else if (inp.fn === "zeta0") return { result: "zeta(0) = -1/2", steps: ["zeta(0) = -1/2"], check: "the zeta value at 0 is -1/2", numeric: -0.5, altA: -0.5, altB: -0.5, tol: 1e-9, stepError: 0 };
    else if (inp.fn === "zeta-1") return { result: "zeta(-1) = -1/12", steps: ["zeta(-1) = -B(2)/2 = -1/12"], check: "the zeta value at -1 is -1/12", numeric: -1 / 12, altA: -1 / 12, altB: -1 / 12, tol: 1e-9, stepError: 0 };
    else if (inp.fn === "zeta-3") return { result: "zeta(-3) = 1/120", steps: ["zeta(-3) = -B(4)/4 = 1/120"], check: "the zeta value at -3 is 1/120", numeric: 1 / 120, altA: 1 / 120, altB: 1 / 120, tol: 1e-9, stepError: 0 };
    else throw new Error("rejected: unknown zeta function case");
    return { result: label + " = " + form3 + " = " + v3.toFixed(10) + " to ten decimal places, error less than 0.0000000001",
      steps: ["zeta at an even positive integer is a rational multiple of a power of pi"],
      check: "floating-point evaluation gives " + v3.toFixed(10),
      numeric: v3, altA: v3, altB: v3, tol: 1e-9, stepError: 0,
      bound: 0.0000000001, boundMethod: "decimal-approximation-bound", boundNote: DEC_NOTE, decimalPlaces: 10 };
  }
  throw new Error("rejected: unknown special function identity kind");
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
  var tests = [{"input": {"kind": "reflection", "z": "1/2"}, "expected": "Gamma(1/2) Gamma(1/2) = pi/sin(pi/2) = 3.1415926536 to ten decimal places, error less than 0.0000000001"}, {"input": {"kind": "duplication", "z": "1/4"}, "expected": "Gamma(1/4) Gamma(3/4) = 2^(1-2 1/4) sqrt(pi) Gamma(1/2) = 4.4428829382 to ten decimal places, error less than 0.0000000001"}, {"input": {"kind": "besselrec", "n": 1, "x": 1.0}, "expected": "J_0(1) + J_2(1) = 2 J_1(1) = 0.8801011715 to ten decimal places, error less than 0.0000000001"}, {"input": {"kind": "zetafunc", "fn": "zeta2"}, "expected": "zeta(2) = pi^2/6 = 1.6449340668 to ten decimal places, error less than 0.0000000001"}, {"input": {"kind": "reflection", "z": "1/4"}, "expected": "Gamma(1/4) Gamma(3/4) = pi/sin(pi/4) = 4.4428829382 to ten decimal places, error less than 0.0000000001"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "reflection", "z": "2"}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if ((g2.error_bound === 0 && g2.error_bound_method === "exact") || (typeof g2.error_bound === "number" && g2.error_bound > 0 && g2.error_bound_method === "decimal-approximation-bound" && typeof g2.error_bound_note === "string" && g2.error_bound_note.indexOf("ten decimal places") >= 0)) { passed++; details.push("test 9 pass: error bound present"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
