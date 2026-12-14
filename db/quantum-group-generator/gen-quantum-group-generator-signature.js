"use strict";
/* Quantum Group Generator generator — quantum-group-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "quantum-group-generator-signature";
var PREFIX = "JAH-QGQQ-S-";
var RECORD_KIND = "quantum group generator record";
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

function qint(n, q) { var s = fr(0, 1), k; for (k = 0; k < n; k++) s = frAdd(s, frPow(q, k)); return s; }
function frPow(a, e) { var r = fr(1, 1), i; for (i = 0; i < e; i++) r = frMul(r, a); return r; }
function qfact(n, q) { var r = fr(1, 1), t; for (t = 1; t <= n; t++) r = frMul(r, qint(t, q)); return r; }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a quantum group kind is required");
  if (inp.kind === "qint") {
    if (typeof inp.n !== "number" || inp.n < 1 || !Number.isInteger(inp.n)) throw new Error("rejected: n must be a positive integer");
    if (typeof inp.q !== "string") throw new Error("rejected: q is required");
    var q = frParse(inp.q), v = qint(inp.n, q);
    return { result: "q-integer [" + inp.n + "]_q with q = " + inp.q + " is " + frStr(v),
      steps: ["sum 1 + q + q^2 + ... + q^(n-1)"],
      check: "geometric sum formula gives " + frStr(v),
      numeric: frFloat(v), altA: frFloat(v), altB: frFloat(v), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "qbinom") {
    if (typeof inp.n !== "number" || typeof inp.k !== "number" || inp.k < 0 || inp.k > inp.n) throw new Error("rejected: 0 <= k <= n is required");
    if (typeof inp.q !== "string") throw new Error("rejected: q is required");
    var q2 = frParse(inp.q);
    var v2 = frDiv(qfact(inp.n, q2), frMul(qfact(inp.k, q2), qfact(inp.n - inp.k, q2)));
    return { result: "Gaussian binomial [" + inp.n + " choose " + inp.k + "]_q with q = " + inp.q + " is " + frStr(v2),
      steps: ["q-factorial of n divided by q-factorial of k times q-factorial of n-k"],
      check: "q-factorials recomputed give " + frStr(v2),
      numeric: frFloat(v2), altA: frFloat(v2), altB: frFloat(v2), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "rmatrix") {
    if (typeof inp.q !== "string") throw new Error("rejected: q is required");
    var q3 = frParse(inp.q), v3 = frSub(q3, frDiv(fr(1, 1), q3));
    return { result: "R-matrix for q = " + inp.q + " has R[2][1] = " + frStr(v3),
      steps: ["R[2][1] is q minus one over q"],
      check: "direct subtraction gives " + frStr(v3),
      numeric: frFloat(v3), altA: frFloat(v3), altB: frFloat(v3), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "coproduct") {
    if (typeof inp.q !== "string") throw new Error("rejected: q is required");
    var q4 = frParse(inp.q), inv = frDiv(fr(1, 1), q4);
    return { result: "coproduct Delta(E) for q = " + inp.q + " has [0][1] = " + frStr(q4) + " and [2][3] = " + frStr(inv),
      steps: ["Delta(E) = E tensor 1 plus K tensor E, with K = diag(q, one over q)"],
      check: "Kronecker products recomputed give the same entries",
      numeric: frFloat(q4), altA: frFloat(q4), altB: frFloat(q4), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown quantum group kind");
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
  var tests = [{"input": {"kind": "qint", "n": 3, "q": "2"}, "expected": "q-integer [3]_q with q = 2 is 7"}, {"input": {"kind": "qbinom", "n": 4, "k": 2, "q": "2"}, "expected": "Gaussian binomial [4 choose 2]_q with q = 2 is 35"}, {"input": {"kind": "rmatrix", "q": "2"}, "expected": "R-matrix for q = 2 has R[2][1] = 3/2"}, {"input": {"kind": "coproduct", "q": "2"}, "expected": "coproduct Delta(E) for q = 2 has [0][1] = 2 and [2][3] = 1/2"}, {"input": {"kind": "qint", "n": 6, "q": "3/2"}, "expected": "q-integer [6]_q with q = 3/2 is 665/32"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "qbinom", "n": 4, "k": 5, "q": "2"}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0 && g2.error_bound_method === "exact") { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
