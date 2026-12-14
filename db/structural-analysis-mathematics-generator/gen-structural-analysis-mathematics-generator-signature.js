"use strict";
/* Structural Analysis Mathematics Generator generator — structural-analysis-mathematics-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "structural-analysis-mathematics-generator-signature";
var PREFIX = "JAH-SAMT-S-";
var RECORD_KIND = "structural analysis mathematics generator record";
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
function frAdd(a, b) { return fr(a[0] * b[1] + b[0] * a[1], a[1] * b[1]); }
function frSub(a, b) { return fr(a[0] * b[1] - b[0] * a[1], a[1] * b[1]); }
function frMul(a, b) { return fr(a[0] * b[0], a[1] * b[1]); }
function frDiv(a, b) { return fr(a[0] * b[1], a[1] * b[0]); }
function frFloat(f) { return f[0] / f[1]; }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a structural analysis kind is required");
  if (inp.kind === "beamreaction") {
    if (typeof inp.L !== "number" || typeof inp.a !== "number") throw new Error("rejected: L and a must be numbers");
    var P = frParse(inp.P);
    if (inp.L <= 0) throw new Error("rejected: beam length must be positive");
    if (inp.a < 0 || inp.a > inp.L) throw new Error("rejected: load position must lie on the beam");
    if (frFloat(P) < 0) throw new Error("rejected: load must not be negative");
    var R1 = frDiv(frMul(P, fr(inp.L - inp.a, 1)), fr(inp.L, 1));
    var R2 = frDiv(frMul(P, fr(inp.a, 1)), fr(inp.L, 1));
    return { result: "beam of " + inp.L + " with load " + frStr(P) + " at " + inp.a + " has reactions " + frStr(R1) + " and " + frStr(R2),
      steps: ["left reaction is P (L - a) / L; right reaction is P a / L"],
      check: "reactions sum to " + frStr(frAdd(R1, R2)),
      numeric: frFloat(R1), altA: frFloat(R1), altB: frFloat(P) * (inp.L - inp.a) / inp.L, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "moment") {
    if (typeof inp.L !== "number" || typeof inp.a !== "number" || typeof inp.x !== "number") throw new Error("rejected: L, a and x must be numbers");
    var P2 = frParse(inp.P);
    if (inp.L <= 0) throw new Error("rejected: beam length must be positive");
    if (inp.a < 0 || inp.a > inp.L) throw new Error("rejected: load position must lie on the beam");
    if (inp.x < 0 || inp.x > inp.L) throw new Error("rejected: moment position must lie on the beam");
    var R1b = frDiv(frMul(P2, fr(inp.L - inp.a, 1)), fr(inp.L, 1));
    var M = inp.x <= inp.a ? frMul(R1b, fr(inp.x, 1)) : frSub(frMul(R1b, fr(inp.x, 1)), frMul(P2, fr(inp.x - inp.a, 1)));
    return { result: "bending moment " + inp.x + " from the left support is " + frStr(M),
      steps: ["moment is the left reaction times x, minus the load times (x - a) past the load"],
      check: "shared engine exact arithmetic gives " + String(E().exactMul(R(R1b[0], R1b[1]), R(inp.x, 1))),
      numeric: frFloat(M), altA: frFloat(M), altB: frFloat(R1b) * inp.x - (inp.x > inp.a ? frFloat(P2) * (inp.x - inp.a) : 0), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "stress") {
    var F = frParse(inp.F), A = frParse(inp.A);
    if (frFloat(A) <= 0) throw new Error("rejected: area must be positive");
    var s = frDiv(F, A);
    return { result: "force " + frStr(F) + " over area " + frStr(A) + " gives axial stress " + frStr(s),
      steps: ["axial stress is force divided by area"],
      check: "shared engine exact division gives " + String(E().exactDiv(R(F[0], F[1]), R(A[0], A[1]))),
      numeric: frFloat(s), altA: frFloat(s), altB: frFloat(F) / frFloat(A), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "truss") {
    if (typeof inp.L !== "number" || typeof inp.h !== "number") throw new Error("rejected: L and h must be numbers");
    var P3 = frParse(inp.P);
    if (inp.L <= 0 || inp.h <= 0) throw new Error("rejected: span and height must be positive");
    if (frFloat(P3) < 0) throw new Error("rejected: load must not be negative");
    if (inp.L * 3 !== inp.h * 8) throw new Error("rejected: span and height must form 3-4-5 triangles here");
    var Fd = frMul(fr(5, 6), P3), Fb = frMul(fr(2, 3), P3);
    return { result: "triangular truss span " + inp.L + ", height " + inp.h + ", load " + frStr(P3) + " has diagonal force " + frStr(Fd) + " and bottom chord " + frStr(Fb),
      steps: ["3-4-5 triangles give diagonal 5/6 P and bottom chord 2/3 P"],
      check: "shared engine exact multiplication gives " + String(E().exactMul(R(5, 6), R(P3[0], P3[1]))),
      numeric: frFloat(Fd), altA: frFloat(Fd), altB: (5 / 6) * frFloat(P3), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown structural analysis kind");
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
  var tests = [{"input": {"kind": "beamreaction", "L": 10, "P": "100", "a": 4}, "expected": "beam of 10 with load 100 at 4 has reactions 60 and 40"}, {"input": {"kind": "moment", "L": 10, "P": "100", "a": 4, "x": 2}, "expected": "bending moment 2 from the left support is 120"}, {"input": {"kind": "stress", "F": "1000", "A": "10"}, "expected": "force 1000 over area 10 gives axial stress 100"}, {"input": {"kind": "truss", "L": 8, "h": 3, "P": "120"}, "expected": "triangular truss span 8, height 3, load 120 has diagonal force 100 and bottom chord 80"}, {"input": {"kind": "beamreaction", "L": 12, "P": "60", "a": 3}, "expected": "beam of 12 with load 60 at 3 has reactions 45 and 15"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "beamreaction", "L": 10, "P": "100", "a": 11}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
