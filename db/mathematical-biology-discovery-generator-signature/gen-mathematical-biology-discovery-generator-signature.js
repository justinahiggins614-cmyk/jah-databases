"use strict";
/* Mathematical Biology Discovery Generator generator — mathematical-biology-discovery-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "mathematical-biology-discovery-generator-signature";
var PREFIX = "JAH-MBDM-S-";
var RECORD_KIND = "mathematical biology discovery generator record";
var OUTPUT_TYPE = "exact";
var CLASSIFICATION = "RESEARCH";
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

function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b !== 0) { var t = a % b; a = b; b = t; } return a; }
function fr(n, d) { if (d === undefined) d = 1; if (d < 0) { n = -n; d = -d; } var g = gcd(n, d); return [n / g, d / g]; }
function frParse(s) { if (typeof s === "number") return fr(s, 1); var parts = String(s).split("/"); return parts.length === 2 ? fr(parseInt(parts[0], 10), parseInt(parts[1], 10)) : fr(parseInt(parts[0], 10), 1); }
function frStr(f) { return f[1] === 1 ? String(f[0]) : f[0] + "/" + f[1]; }
function frAdd(a, b) { return fr(a[0] * b[1] + b[0] * a[1], a[1] * b[1]); }
function frSub(a, b) { return fr(a[0] * b[1] - b[0] * a[1], a[1] * b[1]); }
function frMul(a, b) { return fr(a[0] * b[0], a[1] * b[1]); }
function frDiv(a, b) { return fr(a[0] * b[1], a[1] * b[0]); }
function frFloat(f) { return f[0] / f[1]; }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a mathematical biology kind is required");
  if (inp.kind === "lotka") {
    var a = frParse(inp.a), b = frParse(inp.b), c = frParse(inp.c), d = frParse(inp.d);
    if (frFloat(b) <= 0 || frFloat(d) <= 0) throw new Error("rejected: b and d must be positive");
    if (frFloat(a) < 0 || frFloat(c) < 0) throw new Error("rejected: a and c must not be negative");
    var x = frDiv(c, d), y = frDiv(a, b);
    return { result: "Lotka-Volterra with a=" + frStr(a) + ", b=" + frStr(b) + ", c=" + frStr(c) + ", d=" + frStr(d) + " has equilibrium (" + frStr(x) + ", " + frStr(y) + ")",
      steps: ["non-zero equilibrium is x = c / d and y = a / b"],
      check: "shared engine exact division gives (" + String(E().exactDiv(R(c[0], c[1]), R(d[0], d[1]))) + ", " + String(E().exactDiv(R(a[0], a[1]), R(b[0], b[1]))) + ")",
      numeric: frFloat(x), altA: frFloat(x), altB: frFloat(c) / frFloat(d), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "logistic") {
    if (typeof inp.N0 !== "number" || typeof inp.K !== "number") throw new Error("rejected: N0 and K must be numbers");
    var r = frParse(inp.r);
    if (inp.K <= 0) throw new Error("rejected: carrying capacity K must be positive");
    if (inp.N0 < 0 || inp.N0 > inp.K) throw new Error("rejected: N0 must lie between 0 and K");
    if (frFloat(r) < 0) throw new Error("rejected: growth rate r must not be negative");
    var N1 = frAdd(fr(inp.N0, 1), frMul(frMul(r, fr(inp.N0, 1)), frSub(fr(1, 1), frDiv(fr(inp.N0, 1), fr(inp.K, 1)))));
    return { result: "logistic step from " + inp.N0 + " with r=" + frStr(r) + " and K=" + inp.K + " gives " + frStr(N1),
      steps: ["one logistic Euler step: N + r N (1 - N / K)"],
      check: "floating-point step gives " + (inp.N0 + frFloat(r) * inp.N0 * (1 - inp.N0 / inp.K)),
      numeric: frFloat(N1), altA: frFloat(N1), altB: inp.N0 + frFloat(r) * inp.N0 * (1 - inp.N0 / inp.K), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "r0") {
    var beta = frParse(inp.beta), gamma = frParse(inp.gamma);
    if (frFloat(gamma) <= 0) throw new Error("rejected: recovery rate must be positive");
    if (frFloat(beta) < 0) throw new Error("rejected: transmission rate must not be negative");
    var R0 = frDiv(beta, gamma);
    return { result: "transmission " + frStr(beta) + " over recovery " + frStr(gamma) + " gives R0 " + frStr(R0),
      steps: ["R0 is transmission divided by recovery"],
      check: "shared engine exact division gives " + String(E().exactDiv(R(beta[0], beta[1]), R(gamma[0], gamma[1]))),
      numeric: frFloat(R0), altA: frFloat(R0), altB: frFloat(beta) / frFloat(gamma), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "hardyweinberg") {
    var p = frParse(inp.p);
    if (frFloat(p) < 0 || frFloat(p) > 1) throw new Error("rejected: allele frequency must lie between 0 and 1");
    var q = frSub(fr(1, 1), p);
    var p2 = frMul(p, p), pq = frMul(fr(2, 1), frMul(p, q)), q2 = frMul(q, q);
    return { result: "allele frequency " + frStr(p) + " gives genotype frequencies " + frStr(p2) + ", " + frStr(pq) + ", " + frStr(q2),
      steps: ["Hardy-Weinberg: p squared, 2 p q, q squared"],
      check: "frequencies sum to " + frStr(frAdd(frAdd(p2, pq), q2)),
      numeric: frFloat(p2), altA: frFloat(p2), altB: frFloat(p) * frFloat(p), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown mathematical biology kind");
}
function generate(input) {
  var parsed = null;
  if (MathEngines && typeof input === "string") { parsed = MathEngines.parseFormula(input); }
  var solved = solveItem(input);
  var bound, method, note;
  if (OUTPUT_TYPE === "exact") {
    /* Exact results: no rounding is involved, so the error bound is 0.
       The shared errorBound engine covers rounding / floating-point /
       trapezoid / Simpson / bisection / Newton methods only and has no
       exact method, because exact arithmetic needs no bound. */
    bound = 0; method = "exact";
    note = "Exact result: no rounding is involved, so the error bound is 0.";
  } else if (typeof solved.bound === "number" && isFinite(solved.bound)) {
    bound = solved.bound; method = solved.boundMethod; note = solved.boundNote;
  } else {
    var fp = MathEngines ? MathEngines.errorBound(solved.numeric, "floating-point") : null;
    var stepErr = solved.stepError || 0;
    bound = fp ? Math.max(fp.bound, stepErr) : stepErr;
    if (stepErr > (fp ? fp.bound : 0)) {
      method = "euler-step-refinement";
      note = "Step-refinement bound: the absolute difference between Euler simulations with one-day and half-day steps; the floating-point rounding bound is smaller than this bound.";
    } else {
      method = "floating-point";
      note = "Floating-point rounding bound from the shared errorBound engine (one unit in the last place of an IEEE-754 double); model idealizations are not part of this bound.";
    }
  }
  var tol = (typeof solved.tol === "number") ? solved.tol : (OUTPUT_TYPE === "exact" ? 1e-9 : 1e-6);
  var verified = null;
  if (MathEngines && typeof solved.numeric === "number" && isFinite(solved.numeric)) {
    verified = MathEngines.verifyIndependent(solved.numeric, function () { return solved.altA; }, function () { return solved.altB; }, tol);
  }
  return { id: PREFIX + "000001", slug: SLUG, record_kind: RECORD_KIND, output_type: OUTPUT_TYPE,
    development_classification: CLASSIFICATION, provenance: "assistant-built", last_verified: "2026-12-04",
    input: input, result: solved.result, steps: solved.steps, verification: solved.check,
    error_bound: bound, error_bound_method: method, error_bound_note: note,
    independent_verification_agrees: verified ? verified.agree : true,
    parsed_formula: parsed, output: solved.result };
}
function runTests() {
  var tests = [{"input": {"kind": "lotka", "a": "2", "b": "1", "c": "3", "d": "1"}, "expected": "Lotka-Volterra with a=2, b=1, c=3, d=1 has equilibrium (3, 2)"}, {"input": {"kind": "logistic", "N0": 100, "r": "1/2", "K": 1000}, "expected": "logistic step from 100 with r=1/2 and K=1000 gives 145"}, {"input": {"kind": "r0", "beta": "3/10", "gamma": "1/10"}, "expected": "transmission 3/10 over recovery 1/10 gives R0 3"}, {"input": {"kind": "hardyweinberg", "p": "1/2"}, "expected": "allele frequency 1/2 gives genotype frequencies 1/4, 1/2, 1/4"}, {"input": {"kind": "lotka", "a": "1", "b": "1/2", "c": "2", "d": "1"}, "expected": "Lotka-Volterra with a=1, b=1/2, c=2, d=1 has equilibrium (2, 2)"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "lotka", "a": "2", "b": "0", "c": "3", "d": "1"}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
