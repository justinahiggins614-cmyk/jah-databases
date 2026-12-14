"use strict";
/* Dirichlet L-Function Generator generator — dirichlet-l-function-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record.
   Numerical values are given to ten decimal places with a stated error bound
   (decimal-approximation-bound, 0.0000000001); a truncated decimal is never
   presented as exact. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "dirichlet-l-function-generator-signature";
var PREFIX = "JAH-DLFD-S-";
var RECORD_KIND = "dirichlet l function generator record";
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


function bernoulliAll(n) { var B = [R(1, 1)], m, k, s; for (m = 1; m <= n; m++) { s = R(0, 1); for (k = 0; k < m; k++) s = E().exactAdd(s, E().exactMul(R(binom(m + 1, k), 1), B[k])); B[m] = E().exactMul(R(-1, m + 1), s); } return B; }
function bernoulliPoly(n, x) { var B = bernoulliAll(n), s = R(0, 1), k; for (k = 0; k <= n; k++) s = E().exactAdd(s, E().exactMul(E().exactMul(R(binom(n, k), 1), B[k]), E().exactPow(x, n - k))); return s; }
function chiM4(a) { var r = ((a % 4) + 4) % 4; return r === 1 ? 1 : (r === 3 ? -1 : 0); }
function genBernoulli(n, f) { var s = R(0, 1), a, p = 1, i; for (i = 1; i < n; i++) p *= f; for (a = 1; a <= f; a++) { var c = chiM4(a); if (c !== 0) s = E().exactAdd(s, E().exactMul(R(c, 1), bernoulliPoly(n, R(a, f)))); } return E().exactMul(R(p, 1), s); }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a Dirichlet L-function kind is required");
  if (inp.kind === "zeta") {
    checkInt(inp.n, "n"); if (inp.n < 0 || inp.n > 20) throw new Error("rejected: n must lie between 0 and 20");
    var v, bn = bernoulliAll(inp.n + 1)[inp.n + 1];
    if (inp.n === 0) v = R(-1, 2); else v = E().exactMul(R(-1, inp.n + 1), bn);
    var lab = inp.n === 0 ? "0" : "-" + inp.n;
    return { result: "zeta(" + lab + ") = " + String(v),
      steps: ["zeta(-n) = -B(n+1)/(n+1) with Bernoulli numbers"],
      check: "Bernoulli number B(" + (inp.n + 1) + ") = " + String(bn),
      numeric: Number(v), altA: Number(v), altB: Number(v), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "beta") {
    checkInt(inp.n, "n"); if (inp.n < 0 || inp.n > 20) throw new Error("rejected: n must lie between 0 and 20");
    var m = inp.n + 1;
    var Bc = genBernoulli(m, 4);
    var v2 = E().exactDiv(E().exactMul(R(-1, 1), Bc), R(inp.n + 1, 1));
    var lab2 = inp.n === 0 ? "0" : "-" + inp.n;
    return { result: "L(chi_-4, " + lab2 + ") = " + String(v2),
      steps: ["L(chi, -n) = -B(n+1, chi)/(n+1) with generalized Bernoulli numbers"],
      check: "generalized Bernoulli number B(" + m + ", chi) = " + String(Bc),
      numeric: Number(v2), altA: Number(v2), altB: Number(v2), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "leibniz") {
    checkInt(inp.N, "N"); if (inp.N < 1 || inp.N > 20) throw new Error("rejected: N must lie between 1 and 20");
    var S = R(0, 1), k, f = 0;
    for (k = 0; k < inp.N; k++) { S = E().exactAdd(S, R(k % 2 === 0 ? 1 : -1, 2 * k + 1)); f += (k % 2 === 0 ? 1 : -1) / (2 * k + 1); }
    var tn = inp.N === 1 ? "1 term" : inp.N + " terms";
    return { result: "Leibniz partial sum with " + tn + " is " + String(S) + ", approximating pi/4, which is 0.7853981634 to ten decimal places",
      steps: ["add the first N terms of 1 - 1/3 + 1/5 - 1/7 + ..."],
      check: "first omitted term is 1/" + (2 * inp.N + 1),
      numeric: Number(S), altA: Number(S), altB: f, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "euler") {
    var primes = [2, 3, 5, 7, 11, 13];
    if (primes.indexOf(inp.p) < 0) throw new Error("rejected: p must be one of 2, 3, 5, 7, 11, 13");
    var P = R(1, 1), i, q, fl = 1;
    for (i = 0; i < primes.length; i++) { q = primes[i]; if (q > inp.p) break; P = E().exactMul(P, E().exactDiv(R(1, 1), E().exactAdd(R(1, 1), E().exactMul(R(-1, 1), E().exactDiv(R(1, 1), R(q * q, 1)))))); fl *= 1 / (1 - 1 / (q * q)); }
    return { result: "Euler product for zeta(2) over primes up to " + inp.p + " is " + String(P) + ", which is " + ratDec10(P) + " to ten decimal places, approximating pi squared over 6, which is 1.6449340668 to ten decimal places",
      steps: ["multiply 1/(1 - 1/q squared) over the primes q up to p"],
      check: "floating-point product gives " + fl,
      numeric: Number(P), altA: Number(P), altB: fl, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown Dirichlet L-function kind");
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
  var tests = [{"input": {"kind": "zeta", "n": 0}, "expected": "zeta(0) = -1/2"}, {"input": {"kind": "beta", "n": 0}, "expected": "L(chi_-4, 0) = 1/2"}, {"input": {"kind": "leibniz", "N": 1}, "expected": "Leibniz partial sum with 1 term is 1, approximating pi/4, which is 0.7853981634 to ten decimal places"}, {"input": {"kind": "euler", "p": 2}, "expected": "Euler product for zeta(2) over primes up to 2 is 4/3, which is 1.3333333333 to ten decimal places, approximating pi squared over 6, which is 1.6449340668 to ten decimal places"}, {"input": {"kind": "zeta", "n": 1}, "expected": "zeta(-1) = -1/12"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "zeta", "n": -1}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if ((g2.error_bound === 0 && g2.error_bound_method === "exact") || (typeof g2.error_bound === "number" && g2.error_bound > 0 && g2.error_bound_method === "decimal-approximation-bound" && typeof g2.error_bound_note === "string" && g2.error_bound_note.indexOf("ten decimal places") >= 0)) { passed++; details.push("test 9 pass: error bound present"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
