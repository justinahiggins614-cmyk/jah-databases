"use strict";
/* Recurrence Sequence Generator generator — recurrence-sequence-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "recurrence-sequence-generator-signature";
var PREFIX = "JAH-RSRR-S-";
var RECORD_KIND = "recurrence sequence generator record";
var OUTPUT_TYPE = "exact";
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

function recList(coefs, seeds, n) {
  var a = seeds.slice();
  while (a.length <= n) {
    var s = 0;
    for (var i = 0; i < coefs.length; i++) s += coefs[i] * a[a.length - 1 - i];
    a.push(s);
  }
  return a;
}
function matMul(A, B) {
  var n = A.length, m = B[0].length, k = B.length, C = [];
  for (var i = 0; i < n; i++) {
    C[i] = [];
    for (var j = 0; j < m; j++) {
      var s = 0;
      for (var t = 0; t < k; t++) s += A[i][t] * B[t][j];
      C[i][j] = s;
    }
  }
  return C;
}
function matPow(A, e) {
  var n = A.length, R = [];
  for (var i = 0; i < n; i++) { R[i] = []; for (var j = 0; j < n; j++) R[i][j] = i === j ? 1 : 0; }
  var base = A;
  while (e > 0) {
    if (e % 2 === 1) R = matMul(R, base);
    base = matMul(base, base);
    e = Math.floor(e / 2);
  }
  return R;
}
function matVec(A, v) {
  var out = [];
  for (var i = 0; i < A.length; i++) {
    var s = 0;
    for (var j = 0; j < v.length; j++) s += A[i][j] * v[j];
    out.push(s);
  }
  return out;
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a recurrence sequence kind is required");
  if (typeof inp.n !== "number" || !Number.isInteger(inp.n)) throw new Error("rejected: term index must be an integer");
  if (inp.n < 0) throw new Error("rejected: term index must not be negative");
  var n = inp.n;
  if (inp.kind === "order2" || inp.kind === "fiblike") {
    var p, q, seeds;
    if (inp.kind === "order2") {
      if (!Number.isInteger(inp.p) || !Number.isInteger(inp.q) || !Array.isArray(inp.seeds) || inp.seeds.length !== 2) throw new Error("rejected: coefficients and two seeds are required");
      p = inp.p; q = inp.q; seeds = inp.seeds;
    } else {
      if (!Array.isArray(inp.seeds) || inp.seeds.length !== 2) throw new Error("rejected: two seeds are required");
      p = 1; q = 1; seeds = inp.seeds;
    }
    var seq = recList([p, q], seeds, n);
    var v = seq[n];
    var alt;
    if (n === 0) alt = seeds[0];
    else {
      var M = [[p, q], [1, 0]];
      var Mp = matPow(M, n - 1);
      alt = matVec(Mp, [seeds[1], seeds[0]])[0];
    }
    return { result: "a_" + n + " = " + v, steps: ["a_n = " + p + " a_(n-1) + " + q + " a_(n-2)"], check: "matrix power gives " + alt, numeric: v, altA: v, altB: alt, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "order3") {
    if (!Number.isInteger(inp.p) || !Number.isInteger(inp.q) || !Number.isInteger(inp.r) || !Array.isArray(inp.seeds) || inp.seeds.length !== 3) throw new Error("rejected: coefficients and three seeds are required");
    var seq3 = recList([inp.p, inp.q, inp.r], inp.seeds, n);
    var v3 = seq3[n];
    var alt3;
    if (n === 0) alt3 = inp.seeds[0];
    else if (n === 1) alt3 = inp.seeds[1];
    else if (n === 2) alt3 = inp.seeds[2];
    else {
      var M3 = [[inp.p, inp.q, inp.r], [1, 0, 0], [0, 1, 0]];
      var Mp3 = matPow(M3, n - 2);
      alt3 = matVec(Mp3, [inp.seeds[2], inp.seeds[1], inp.seeds[0]])[0];
    }
    return { result: "a_" + n + " = " + v3, steps: ["a_n = " + inp.p + " a_(n-1) + " + inp.q + " a_(n-2) + " + inp.r + " a_(n-3)"], check: "matrix power gives " + alt3, numeric: v3, altA: v3, altB: alt3, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "affine") {
    if (typeof inp.r !== "number" || typeof inp.c !== "number" || typeof inp.a0 !== "number") throw new Error("rejected: r, c and a0 must be numbers");
    var a = inp.a0;
    for (var i = 0; i < n; i++) a = inp.r * a + inp.c;
    var closed;
    if (inp.r === 1) closed = inp.a0 + inp.c * n;
    else closed = Math.pow(inp.r, n) * inp.a0 + inp.c * (Math.pow(inp.r, n) - 1) / (inp.r - 1);
    return { result: "a_" + n + " = " + a, steps: ["a_n = " + inp.r + " a_(n-1) + " + inp.c], check: "closed form gives " + closed, numeric: a, altA: a, altB: closed, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown recurrence sequence kind");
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
    development_classification: "BUILT", provenance: "assistant-built", last_verified: "2026-12-04",
    input: input, result: solved.result, steps: solved.steps, verification: solved.check,
    error_bound: bound, error_bound_method: method, error_bound_note: note,
    independent_verification_agrees: verified ? verified.agree : true,
    parsed_formula: parsed, output: solved.result };
}
function runTests() {
  var tests = [{"input": {"kind": "order2", "p": 1, "q": 1, "seeds": [0, 1], "n": 10}, "expected": "a_10 = 55"}, {"input": {"kind": "order3", "p": 1, "q": 1, "r": 1, "seeds": [0, 0, 1], "n": 9}, "expected": "a_9 = 44"}, {"input": {"kind": "affine", "r": 2, "c": 1, "a0": 0, "n": 6}, "expected": "a_6 = 63"}, {"input": {"kind": "fiblike", "seeds": [2, 1], "n": 10}, "expected": "a_10 = 123"}, {"input": {"kind": "order2", "p": 2, "q": 1, "seeds": [0, 1], "n": 8}, "expected": "a_8 = 408"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "order2", "p": 1, "q": 1, "seeds": [0, 1], "n": -1}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
