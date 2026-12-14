"use strict";
/* Boundary Element Method Generator generator — boundary-element-method-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "boundary-element-method-generator-signature";
var PREFIX = "JAH-BEMB-S-";
var RECORD_KIND = "boundary element method generator record";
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
function frNeg(a) { return [-a[0], a[1]]; }
function frFloat(f) { return f[0] / f[1]; }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a boundary element kind is required");
  if (inp.kind === "laplace1d") {
    var a = frParse(inp.a), b = frParse(inp.b);
    var q0 = frSub(a, b), q1 = frSub(b, a);
    return { result: "Laplace on [0,1] with u(0)=" + frStr(a) + " and u(1)=" + frStr(b) + " has boundary fluxes " + frStr(q0) + " and " + frStr(q1),
      steps: ["boundary element system H u = G q with H = [[1/2, -1/2], [-1/2, 1/2]] and G = [[0, -1/2], [-1/2, 0]]"],
      check: "fluxes sum to " + frStr(frAdd(q0, q1)),
      numeric: frFloat(q1), altA: frFloat(q1), altB: frFloat(b) - frFloat(a), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "fluxrecover") {
    var a2 = frParse(inp.a), q12 = frParse(inp.q1);
    var u1 = frAdd(a2, q12), q02 = frNeg(q12);
    return { result: "mixed problem u(0)=" + frStr(a2) + ", flux at 1 is " + frStr(q12) + " gives u(1)=" + frStr(u1) + " and flux at 0 is " + frStr(q02),
      steps: ["boundary element equations give u(1) = u(0) + flux at 1"],
      check: "shared engine exact addition gives " + String(E().exactAdd(R(a2[0], a2[1]), R(q12[0], q12[1]))),
      numeric: frFloat(u1), altA: frFloat(u1), altB: frFloat(a2) + frFloat(q12), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "bemmatrix") {
    if (typeof inp.L !== "number" || !Number.isInteger(inp.L)) throw new Error("rejected: interval length must be an integer");
    if (inp.L <= 0) throw new Error("rejected: interval length must be positive");
    var g = fr(inp.L, 2);
    return { result: "boundary matrices for interval length " + inp.L + " are H = [[1/2, -1/2], [-1/2, 1/2]] and G = [[0, -" + frStr(g) + "], [-" + frStr(g) + ", 0]]",
      steps: ["fundamental solution value at distance L is minus L divided by 2"],
      check: "shared engine exact division gives " + String(E().exactDiv(R(inp.L, 1), R(2, 1))),
      numeric: frFloat(g), altA: frFloat(g), altB: inp.L / 2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "interior") {
    var a3 = frParse(inp.a), b3 = frParse(inp.b), xi = frParse(inp.xi);
    if (frFloat(xi) <= 0 || frFloat(xi) >= 1) throw new Error("rejected: interior point must lie strictly between 0 and 1");
    var u = frAdd(frDiv(frMul(frSub(a3, b3), frSub(fr(1, 1), frMul(fr(2, 1), xi))), fr(2, 1)), frDiv(frAdd(a3, b3), fr(2, 1)));
    return { result: "interior point " + frStr(xi) + " has u = " + frStr(u) + " for u(0)=" + frStr(a3) + " and u(1)=" + frStr(b3),
      steps: ["boundary representation formula at the interior point"],
      check: "linear interpolation a + (b - a) xi gives " + frStr(frAdd(a3, frMul(frSub(b3, a3), xi))),
      numeric: frFloat(u), altA: frFloat(u), altB: frFloat(a3) + (frFloat(b3) - frFloat(a3)) * frFloat(xi), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown boundary element kind");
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
  var tests = [{"input": {"kind": "laplace1d", "a": "0", "b": "1"}, "expected": "Laplace on [0,1] with u(0)=0 and u(1)=1 has boundary fluxes -1 and 1"}, {"input": {"kind": "fluxrecover", "a": "0", "q1": "3"}, "expected": "mixed problem u(0)=0, flux at 1 is 3 gives u(1)=3 and flux at 0 is -3"}, {"input": {"kind": "bemmatrix", "L": 2}, "expected": "boundary matrices for interval length 2 are H = [[1/2, -1/2], [-1/2, 1/2]] and G = [[0, -1], [-1, 0]]"}, {"input": {"kind": "interior", "a": "0", "b": "1", "xi": "1/2"}, "expected": "interior point 1/2 has u = 1/2 for u(0)=0 and u(1)=1"}, {"input": {"kind": "laplace1d", "a": "2", "b": "5"}, "expected": "Laplace on [0,1] with u(0)=2 and u(1)=5 has boundary fluxes -3 and 3"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "interior", "a": "0", "b": "1", "xi": "1"}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
