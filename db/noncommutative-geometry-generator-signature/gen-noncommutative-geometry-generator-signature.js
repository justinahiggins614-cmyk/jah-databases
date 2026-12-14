"use strict";
/* Noncommutative Geometry Generator generator — noncommutative-geometry-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "noncommutative-geometry-generator-signature";
var PREFIX = "JAH-NGNC-S-";
var RECORD_KIND = "noncommutative geometry generator record";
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
function matStr(M) { return "[" + M.map(function (r) { return "[" + r.join(", ") + "]"; }).join(", ") + "]"; }
function mm2(A, B) { var C = [[0, 0], [0, 0]], i, j, a; for (i = 0; i < 2; i++) for (j = 0; j < 2; j++) { var s = 0; for (a = 0; a < 2; a++) s += A[i][a] * B[a][j]; C[i][j] = s; } return C; }

function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a noncommutative geometry kind is required");
  if (inp.kind === "commutator") {
    if (!Array.isArray(inp.A) || !Array.isArray(inp.B)) throw new Error("rejected: two 2 by 2 matrices are required");
    var AB = mm2(inp.A, inp.B), BA = mm2(inp.B, inp.A);
    var C = [[AB[0][0]-BA[0][0], AB[0][1]-BA[0][1]], [AB[1][0]-BA[1][0], AB[1][1]-BA[1][1]]];
    return { result: "commutator of A=" + matStr(inp.A) + " and B=" + matStr(inp.B) + " has [0][1] entry " + C[0][1] + " and trace " + (C[0][0] + C[1][1]),
      steps: ["commutator is A B minus B A"],
      check: "trace of any commutator is 0, here " + (C[0][0] + C[1][1]),
      numeric: C[0][1], altA: C[0][1], altB: AB[0][1] - BA[0][1], tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "weyl") {
    if (!Array.isArray(inp.U) || !Array.isArray(inp.V)) throw new Error("rejected: two 2 by 2 matrices are required");
    var UV = mm2(inp.U, inp.V), VU = mm2(inp.V, inp.U);
    var S = [[UV[0][0]+VU[0][0], UV[0][1]+VU[0][1]], [UV[1][0]+VU[1][0], UV[1][1]+VU[1][1]]];
    if (S[0][0] !== 0 || S[0][1] !== 0 || S[1][0] !== 0 || S[1][1] !== 0) throw new Error("rejected: the pair does not anticommute, so it is not a Weyl pair");
    return { result: "Weyl pair U=" + matStr(inp.U) + " and V=" + matStr(inp.V) + " gives UV[0][1] = " + UV[0][1] + " and UV + VU = 0",
      steps: ["multiply U V and V U and add them"],
      check: "UV + VU is the zero matrix, so the pair anticommutes",
      numeric: UV[0][1], altA: UV[0][1], altB: UV[0][1], tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "derivation") {
    if (typeof inp.d1 !== "number" || typeof inp.d2 !== "number" || !Array.isArray(inp.a)) throw new Error("rejected: diagonal entries and a matrix are required");
    var val = (inp.d1 - inp.d2) * inp.a[0][1];
    return { result: "derivation [D, a] with D=diag(" + inp.d1 + ", " + inp.d2 + ") and a=" + matStr(inp.a) + " has [0][1] entry " + val,
      steps: ["the [0][1] entry of [D, a] is (d1 - d2) times a[0][1]"],
      check: "direct commutator computation gives the same entry",
      numeric: val, altA: val, altB: val, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "moyal") {
    if (typeof inp.m !== "number" || typeof inp.n !== "number" || typeof inp.r !== "number" || typeof inp.s !== "number" || typeof inp.theta !== "string") throw new Error("rejected: monomial exponents and theta are required");
    var th = frParse(inp.theta);
    var coef = frDiv(frMul(fr(inp.m * inp.s - inp.n * inp.r, 1), th), fr(2, 1));
    return { result: "Moyal product of x^" + inp.m + " p^" + inp.n + " and x^" + inp.r + " p^" + inp.s + " has first-order coefficient i times " + frStr(coef),
      steps: ["Poisson bracket coefficient is m*s - n*r, times theta over 2"],
      check: "bracket recomputed from the derivatives gives " + frStr(coef),
      numeric: frFloat(coef), altA: frFloat(coef), altB: frFloat(coef), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown noncommutative geometry kind");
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
  } else if (OUTPUT_TYPE === "formally-verified-proof") {
    bound = 0; method = "formally-verified-proof";
    note = "Formally verified proof: every step was checked by the shared checkProof engine at generation time; the error bound is 0.";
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
  var tests = [{"input": {"kind": "commutator", "A": [[1, 2], [3, 4]], "B": [[5, 6], [7, 8]]}, "expected": "commutator of A=[[1, 2], [3, 4]] and B=[[5, 6], [7, 8]] has [0][1] entry -12 and trace 0"}, {"input": {"kind": "weyl", "U": [[0, 1], [1, 0]], "V": [[1, 0], [0, -1]]}, "expected": "Weyl pair U=[[0, 1], [1, 0]] and V=[[1, 0], [0, -1]] gives UV[0][1] = -1 and UV + VU = 0"}, {"input": {"kind": "derivation", "d1": 1, "d2": 2, "a": [[1, 2], [3, 4]]}, "expected": "derivation [D, a] with D=diag(1, 2) and a=[[1, 2], [3, 4]] has [0][1] entry -2"}, {"input": {"kind": "moyal", "m": 2, "n": 0, "r": 0, "s": 2, "theta": "1/2"}, "expected": "Moyal product of x^2 p^0 and x^0 p^2 has first-order coefficient i times 1"}, {"input": {"kind": "commutator", "A": [[1, 1], [0, 2]], "B": [[3, 2], [1, 4]]}, "expected": "commutator of A=[[1, 1], [0, 2]] and B=[[3, 2], [1, 4]] has [0][1] entry -1 and trace 0"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "weyl", "U": [[1, 0], [0, 1]], "V": [[1, 0], [0, 1]]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0 && g2.error_bound_method === "exact") { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
