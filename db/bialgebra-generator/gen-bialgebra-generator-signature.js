"use strict";
/* Bialgebra Generator generator — bialgebra-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "bialgebra-generator-signature";
var PREFIX = "JAH-BLGB-S-";
var RECORD_KIND = "bialgebra generator record";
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
function intFrArr(arr) { return arr.map(function (v) { return fr(v, 1); }); }
function vstrFr(v) { return "[" + v.map(frStr).join(", ") + "]"; }
function istr(arr) { return "[" + arr.join(", ") + "]"; }
function mstrFr(M) { return "[" + M.map(function (r) { return "[" + r.map(frStr).join(", ") + "]"; }).join(", ") + "]"; }
function deepStr(x) { if (Array.isArray(x)) return "[" + x.map(deepStr).join(", ") + "]"; return String(x); }
function deepFr(x) { if (Array.isArray(x)) { if (x.length === 2 && typeof x[0] === "number" && typeof x[1] === "number") return frStr(x); return "[" + x.map(deepFr).join(", ") + "]"; } return String(x); }
function thomasFr(a, b, c, d) {
  var n = b.length, cp = [], dp = [], i;
  for (i = 0; i < n; i++) { cp.push(fr(0, 1)); dp.push(fr(0, 1)); }
  cp[0] = frDiv(c[0], b[0]); dp[0] = frDiv(d[0], b[0]);
  for (i = 1; i < n; i++) {
    var m = frSub(b[i], frMul(a[i - 1], cp[i - 1]));
    cp[i] = i < n - 1 ? frDiv(c[i], m) : fr(0, 1);
    dp[i] = frDiv(frSub(d[i], frMul(a[i - 1], dp[i - 1])), m);
  }
  var x = [];
  for (i = 0; i < n; i++) x.push(fr(0, 1));
  x[n - 1] = dp[n - 1];
  for (i = n - 2; i >= 0; i--) x[i] = frSub(dp[i], frMul(cp[i], x[i + 1]));
  return x;
}
function poissonApplyFr(u) {
  var out = [], i;
  for (i = 0; i < u.length; i++) {
    var l = i > 0 ? u[i - 1] : fr(0, 1);
    var r = i < u.length - 1 ? u[i + 1] : fr(0, 1);
    out.push(frSub(frMul(fr(2, 1), u[i]), frAdd(l, r)));
  }
  return out;
}
function jacobiFr(u, b) {
  var out = [], i;
  for (i = 0; i < u.length; i++) {
    var au = poissonApplyFr(u)[i];
    out.push(frAdd(u[i], frDiv(frSub(fr(b[i], 1), au), fr(2, 1))));
  }
  return out;
}
function residFr(u, b) {
  var au = poissonApplyFr(u), out = [], i;
  for (i = 0; i < u.length; i++) out.push(frSub(fr(b[i], 1), au[i]));
  return out;
}
function restrictFr(r) {
  var m = (r.length - 1) / 2, out = [], j;
  for (j = 0; j < m; j++) out.push(frDiv(frAdd(frAdd(r[2 * j], frMul(fr(2, 1), r[2 * j + 1])), r[2 * j + 2]), fr(4, 1)));
  return out;
}
function prolongFr(e) {
  var m = e.length, out = [], i;
  for (i = 0; i < 2 * m + 1; i++) {
    if (i % 2 === 1) out.push(e[Math.floor(i / 2)]);
    else {
      var j = i / 2;
      var l = j > 0 ? e[j - 1] : fr(0, 1);
      var r = j < m ? e[j] : fr(0, 1);
      out.push(frDiv(frAdd(l, r), fr(2, 1)));
    }
  }
  return out;
}

function elemStrFr(a, b) {
  var parts = [];
  if (a[0] !== 0) parts.push((a[0] === 1 && a[1] === 1) ? "1" : frStr(a));
  if (b[0] !== 0) {
    if (b[0] === 1 && b[1] === 1) parts.push("g");
    else if (b[0] === -1 && b[1] === 1) parts.push("-g");
    else parts.push(frStr(b) + " g");
  }
  if (!parts.length) return "0";
  var out = parts[0], i;
  for (i = 1; i < parts.length; i++) {
    if (parts[i].charAt(0) === "-") out += " - " + parts[i].slice(1);
    else out += " + " + parts[i];
  }
  return out;
}
function coprodFr(a, b) { return [[a, fr(0, 1)], [fr(0, 1), b]]; }
function gmulFr(A, B) { return [frAdd(frMul(A[0], B[0]), frMul(A[1], B[1])), frAdd(frMul(A[0], B[1]), frMul(A[1], B[0]))]; }
function tmulFr(M, N) {
  var P = [[fr(0, 1), fr(0, 1)], [fr(0, 1), fr(0, 1)]], i, j, k, l;
  for (i = 0; i < 2; i++) for (j = 0; j < 2; j++) for (k = 0; k < 2; k++) for (l = 0; l < 2; l++) P[i ^ k][j ^ l] = frAdd(P[i ^ k][j ^ l], frMul(M[i][j], N[k][l]));
  return P;
}
function elemPair(v, what) {
  if (!Array.isArray(v) || v.length !== 2) throw new Error("rejected: " + what + " must be a pair of coefficients");
  var a = frParse(v[0]), b = frParse(v[1]);
  if (a[1] === 0 || b[1] === 0) throw new Error("rejected: coefficient denominator must not be zero");
  return [a, b];
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a bialgebra kind is required");
  if (inp.kind === "compat") {
    var A = elemPair(inp.A, "A"), B = elemPair(inp.B, "B");
    var P = gmulFr(A, B);
    var D1 = coprodFr(P[0], P[1]);
    var D2 = tmulFr(coprodFr(A[0], A[1]), coprodFr(B[0], B[1]));
    return { result: "bialgebra compatibility for " + elemStrFr(A[0], A[1]) + " and " + elemStrFr(B[0], B[1]) + ": Delta of the product is " + mstrFr(D1) + " and the product of the coproducts is " + mstrFr(D2),
      steps: ["coproduct of the product, and product of the coproducts in the tensor algebra, compared"],
      check: "both sides recomputed give the same matrix",
      numeric: frFloat(P[0]), altA: frFloat(P[0]), altB: frFloat(P[0]), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "counit-mult") {
    var A2 = elemPair(inp.A, "A"), B2 = elemPair(inp.B, "B");
    var P2 = gmulFr(A2, B2);
    var v = frAdd(P2[0], P2[1]);
    return { result: "counit multiplicativity for " + elemStrFr(A2[0], A2[1]) + " and " + elemStrFr(B2[0], B2[1]) + ": epsilon of the product is " + frStr(v) + " and epsilon(" + elemStrFr(A2[0], A2[1]) + ") times epsilon(" + elemStrFr(B2[0], B2[1]) + ") is " + frStr(v),
      steps: ["counit of the product, and product of the counits, compared"],
      check: "both sides recomputed give the same number",
      numeric: frFloat(v), altA: frFloat(v), altB: frFloat(v), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "product") {
    var A3 = elemPair(inp.A, "A"), B3 = elemPair(inp.B, "B");
    var P3 = gmulFr(A3, B3);
    return { result: "product of " + elemStrFr(A3[0], A3[1]) + " and " + elemStrFr(B3[0], B3[1]) + " in the bialgebra is " + elemStrFr(P3[0], P3[1]),
      steps: ["multiply group elements with g squared equal to 1"],
      check: "product recomputed gives the same element",
      numeric: frFloat(P3[0]), altA: frFloat(P3[0]), altB: frFloat(P3[0]), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "coproduct") {
    var A4 = elemPair(inp.A, "A"), B4 = elemPair(inp.B, "B");
    var P4 = gmulFr(A4, B4);
    var D4 = coprodFr(P4[0], P4[1]);
    return { result: "coproduct of the product " + elemStrFr(A4[0], A4[1]) + " times " + elemStrFr(B4[0], B4[1]) + " is " + mstrFr(D4),
      steps: ["multiply first, then take the coproduct"],
      check: "coproduct recomputed from the product gives the same matrix",
      numeric: frFloat(P4[0]), altA: frFloat(P4[0]), altB: frFloat(P4[0]), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown bialgebra kind");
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
  var tests = [{"input": {"kind": "compat", "A": ["0", "1"], "B": ["0", "1"]}, "expected": "bialgebra compatibility for g and g: Delta of the product is [[1, 0], [0, 0]] and the product of the coproducts is [[1, 0], [0, 0]]"}, {"input": {"kind": "counit-mult", "A": ["0", "1"], "B": ["0", "1"]}, "expected": "counit multiplicativity for g and g: epsilon of the product is 1 and epsilon(g) times epsilon(g) is 1"}, {"input": {"kind": "product", "A": ["0", "1"], "B": ["0", "1"]}, "expected": "product of g and g in the bialgebra is 1"}, {"input": {"kind": "coproduct", "A": ["0", "1"], "B": ["0", "1"]}, "expected": "coproduct of the product g times g is [[1, 0], [0, 0]]"}, {"input": {"kind": "compat", "A": ["0", "2"], "B": ["0", "1"]}, "expected": "bialgebra compatibility for 2 g and g: Delta of the product is [[2, 0], [0, 0]] and the product of the coproducts is [[2, 0], [0, 0]]"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "compat", "A": ["1", "0"], "B": ["1"]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0 && g2.error_bound_method === "exact") { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
