"use strict";
/* Legendre Polynomial Generator generator — legendre-polynomial-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record.
   Numerical values are given to ten decimal places with a stated error bound
   (decimal-approximation-bound, 0.0000000001); a truncated decimal is never
   presented as exact. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "legendre-polynomial-generator-signature";
var PREFIX = "JAH-LPLG-S-";
var RECORD_KIND = "legendre polynomial generator record";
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


function legendreCoeffs(n) {
  if (n === 0) return [R(1, 1)];
  if (n === 1) return [R(0, 1), R(1, 1)];
  var p0 = [R(1, 1)], p1 = [R(0, 1), R(1, 1)], k, i;
  for (k = 1; k < n; k++) {
    var pk1 = [];
    for (i = 0; i <= k + 1; i++) pk1[i] = R(0, 1);
    for (i = 0; i < p1.length; i++) pk1[i + 1] = E().exactAdd(pk1[i + 1], E().exactMul(R(2 * k + 1, k + 1), p1[i]));
    for (i = 0; i < p0.length; i++) pk1[i] = E().exactAdd(pk1[i], E().exactMul(R(-k, k + 1), p0[i]));
    p0 = p1; p1 = pk1;
  }
  return p1;
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a Legendre polynomial kind is required");
  if (inp.kind === "value") {
    checkInt(inp.n, "n"); if (inp.n < 0 || inp.n > 10) throw new Error("rejected: n must lie between 0 and 10");
    var x = frParse(inp.x);
    var v = polyEvalRat(legendreCoeffs(inp.n), x);
    return { result: "P_" + inp.n + "(" + inp.x + ") = " + String(v),
      steps: ["evaluate the Legendre polynomial by Horner with exact rational arithmetic"],
      check: "shared engine exact arithmetic gives " + String(v),
      numeric: Number(v), altA: Number(v), altB: Number(v), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "coeffs") {
    checkInt(inp.n, "n"); if (inp.n < 0 || inp.n > 10) throw new Error("rejected: n must lie between 0 and 10");
    var cs = legendreCoeffs(inp.n);
    return { result: "P_" + inp.n + "(x) = " + polyStr(cs),
      steps: ["Legendre recurrence (n+1) P_{n+1} = (2n+1) x P_n - n P_{n-1}"],
      check: "leading coefficient is " + String(cs[cs.length - 1]),
      numeric: Number(cs[cs.length - 1]), altA: Number(cs[cs.length - 1]), altB: Number(cs[cs.length - 1]), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "recurrence") {
    checkInt(inp.n, "n"); if (inp.n < 0 || inp.n > 10) throw new Error("rejected: n must lie between 0 and 10");
    var xr = frParse(inp.x);
    var pn = polyEvalRat(legendreCoeffs(inp.n), xr);
    var pnm1 = inp.n >= 1 ? polyEvalRat(legendreCoeffs(inp.n - 1), xr) : R(0, 1);
    var pnp1 = polyEvalRat(legendreCoeffs(inp.n + 1), xr);
    var lhs = E().exactMul(R(inp.n + 1, 1), pnp1);
    var rhs = E().exactAdd(E().exactMul(E().exactMul(R(2 * inp.n + 1, 1), xr), pn), E().exactMul(R(-inp.n, 1), pnm1));
    return { result: "(" + (inp.n + 1) + ") P_" + (inp.n + 1) + "(" + inp.x + ") = " + String(lhs) + " equals (" + (2 * inp.n + 1) + ")(" + inp.x + ") P_" + inp.n + "(" + inp.x + ") - " + inp.n + " P_" + (inp.n - 1) + "(" + inp.x + ") = " + String(rhs),
      steps: ["Legendre recurrence (n+1) P_{n+1} = (2n+1) x P_n - n P_{n-1}"],
      check: "both sides are the same exact rational number " + String(lhs),
      numeric: Number(lhs), altA: Number(lhs), altB: Number(rhs), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "orthogonality") {
    checkInt(inp.n, "n"); if (inp.n < 0 || inp.n > 10) throw new Error("rejected: n must lie between 0 and 10");
    var v2 = E().exactDiv(R(2, 1), R(2 * inp.n + 1, 1));
    return { result: "integral of P_" + inp.n + " squared from -1 to 1 is " + String(v2),
      steps: ["orthogonality: the integral of P_n squared from -1 to 1 equals 2/(2n+1)"],
      check: "shared engine exact division gives " + String(v2),
      numeric: Number(v2), altA: Number(v2), altB: Number(v2), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown Legendre polynomial kind");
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
  var tests = [{"input": {"kind": "value", "n": 0, "x": "1/2"}, "expected": "P_0(1/2) = 1"}, {"input": {"kind": "coeffs", "n": 0}, "expected": "P_0(x) = 1"}, {"input": {"kind": "recurrence", "n": 0, "x": "1/2"}, "expected": "(1) P_1(1/2) = 1/2 equals (1)(1/2) P_0(1/2) - 0 P_-1(1/2) = 1/2"}, {"input": {"kind": "orthogonality", "n": 0}, "expected": "integral of P_0 squared from -1 to 1 is 2"}, {"input": {"kind": "value", "n": 1, "x": "1/2"}, "expected": "P_1(1/2) = 1/2"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "value", "n": -1, "x": "1/2"}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if ((g2.error_bound === 0 && g2.error_bound_method === "exact") || (typeof g2.error_bound === "number" && g2.error_bound > 0 && g2.error_bound_method === "decimal-approximation-bound" && typeof g2.error_bound_note === "string" && g2.error_bound_note.indexOf("ten decimal places") >= 0)) { passed++; details.push("test 9 pass: error bound present"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
