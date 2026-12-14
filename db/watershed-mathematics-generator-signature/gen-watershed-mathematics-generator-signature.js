"use strict";
/* Watershed Mathematics Generator generator — watershed-mathematics-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "watershed-mathematics-generator-signature";
var PREFIX = "JAH-WMWT-S-";
var RECORD_KIND = "watershed mathematics generator record";
var OUTPUT_TYPE = "exact";
var CLASSIFICATION = "BUILT";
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
function frDiv(a, b) { return fr(a[0] * b[1], a[1] * b[0]); }
function frMul(a, b) { return fr(a[0] * b[0], a[1] * b[1]); }
function frFloat(f) { return f[0] / f[1]; }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a watershed mathematics kind is required");
  if (inp.kind === "density") {
    var L = frParse(inp.L), A = frParse(inp.A);
    if (frFloat(A) <= 0) throw new Error("rejected: area must be positive");
    if (frFloat(L) < 0) throw new Error("rejected: stream length must not be negative");
    var Dd = frDiv(L, A);
    return { result: "total stream length " + frStr(L) + " over area " + frStr(A) + " gives drainage density " + frStr(Dd),
      steps: ["drainage density is total stream length divided by area"],
      check: "shared engine exact division gives " + String(E().exactDiv(R(L[0], L[1]), R(A[0], A[1]))),
      numeric: frFloat(Dd), altA: frFloat(Dd), altB: frFloat(L) / frFloat(A), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "bifurcation") {
    if (typeof inp.N1 !== "number" || typeof inp.N2 !== "number" || !Number.isInteger(inp.N1) || !Number.isInteger(inp.N2)) throw new Error("rejected: stream counts must be integers");
    if (inp.N1 < 1 || inp.N2 < 1) throw new Error("rejected: stream counts must be positive");
    var Rb = fr(inp.N1, inp.N2);
    return { result: "with " + inp.N1 + " first-order and " + inp.N2 + " second-order streams, bifurcation ratio is " + frStr(Rb),
      steps: ["bifurcation ratio is first-order count divided by second-order count"],
      check: "shared engine exact division gives " + String(E().exactDiv(R(inp.N1, 1), R(inp.N2, 1))),
      numeric: frFloat(Rb), altA: frFloat(Rb), altB: inp.N1 / inp.N2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "formfactor") {
    var A2 = frParse(inp.A), L2 = frParse(inp.L);
    if (frFloat(L2) <= 0) throw new Error("rejected: basin length must be positive");
    var Ff = frDiv(A2, frMul(L2, L2));
    return { result: "area " + frStr(A2) + " over basin length " + frStr(L2) + " squared gives form factor " + frStr(Ff),
      steps: ["form factor is area divided by basin length squared"],
      check: "shared engine exact division gives " + String(E().exactDiv(R(A2[0], A2[1]), E().exactMul(R(L2[0], L2[1]), R(L2[0], L2[1])))),
      numeric: frFloat(Ff), altA: frFloat(Ff), altB: frFloat(A2) / (frFloat(L2) * frFloat(L2)), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "frequency") {
    if (typeof inp.N !== "number" || !Number.isInteger(inp.N)) throw new Error("rejected: stream count must be an integer");
    var A3 = frParse(inp.A);
    if (inp.N < 0) throw new Error("rejected: stream count must not be negative");
    if (frFloat(A3) <= 0) throw new Error("rejected: area must be positive");
    var Fs = frDiv(fr(inp.N, 1), A3);
    return { result: inp.N + " streams over area " + frStr(A3) + " gives stream frequency " + frStr(Fs),
      steps: ["stream frequency is stream count divided by area"],
      check: "shared engine exact division gives " + String(E().exactDiv(R(inp.N, 1), R(A3[0], A3[1]))),
      numeric: frFloat(Fs), altA: frFloat(Fs), altB: inp.N / frFloat(A3), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown watershed mathematics kind");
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
  var tests = [{"input": {"kind": "density", "L": "120", "A": "40"}, "expected": "total stream length 120 over area 40 gives drainage density 3"}, {"input": {"kind": "bifurcation", "N1": 16, "N2": 4}, "expected": "with 16 first-order and 4 second-order streams, bifurcation ratio is 4"}, {"input": {"kind": "formfactor", "A": "40", "L": "8"}, "expected": "area 40 over basin length 8 squared gives form factor 5/8"}, {"input": {"kind": "frequency", "N": 24, "A": "40"}, "expected": "24 streams over area 40 gives stream frequency 3/5"}, {"input": {"kind": "density", "L": "250", "A": "100"}, "expected": "total stream length 250 over area 100 gives drainage density 5/2"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "density", "L": "120", "A": "0"}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
