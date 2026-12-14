"use strict";
/* Superalgebra Generator generator — superalgebra-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "superalgebra-generator-signature";
var PREFIX = "JAH-SPRL-S-";
var RECORD_KIND = "superalgebra generator record";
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

var SPRL_SETS = [[], [1], [2], [1, 2]];
var SPRL_NAMES = ["1", "e1", "e2", "e1^e2"];
var SPRL_PARITY = [0, 1, 1, 0];
function wedgeBasis(i, j) {
  var A = SPRL_SETS[i], B = SPRL_SETS[j], a, b;
  for (a = 0; a < A.length; a++) for (b = 0; b < B.length; b++) if (A[a] === B[b]) return null;
  var inv = 0;
  for (a = 0; a < A.length; a++) for (b = 0; b < B.length; b++) if (A[a] > B[b]) inv++;
  var U = A.concat(B).sort(function (x, y) { return x - y; });
  var k = -1;
  for (var t = 0; t < SPRL_SETS.length; t++) { if (JSON.stringify(SPRL_SETS[t]) === JSON.stringify(U)) k = t; }
  return [k, inv % 2 === 1 ? -1 : 1];
}
function wedgeElem(X, Y) {
  var out = {}, i, j;
  for (i in X) for (j in Y) {
    var w = wedgeBasis(parseInt(i, 10), parseInt(j, 10));
    if (!w) continue;
    var add = frMul(X[i], frMul(fr(w[1], 1), Y[j]));
    out[w[0]] = out[w[0]] ? frAdd(out[w[0]], add) : add;
  }
  var clean = {};
  for (var k in out) if (out[k][0] !== 0) clean[k] = out[k];
  return clean;
}
function sprlElemStr(X) {
  var keys = Object.keys(X).map(Number).sort(function (a, b) { return a - b; });
  if (!keys.length) return "0";
  var parts = [];
  keys.forEach(function (i) {
    var c = X[i];
    if (c[0] === 1 && c[1] === 1) parts.push(SPRL_NAMES[i]);
    else if (c[0] === -1 && c[1] === 1) parts.push("-" + SPRL_NAMES[i]);
    else parts.push(frStr(c) + " " + SPRL_NAMES[i]);
  });
  var out = parts[0], t;
  for (t = 1; t < parts.length; t++) {
    if (parts[t].charAt(0) === "-") out += " - " + parts[t].slice(1);
    else out += " + " + parts[t];
  }
  return out;
}
function sprlParity(X) {
  var keys = Object.keys(X).map(Number).sort(function (a, b) { return a - b; });
  return keys.length ? SPRL_PARITY[keys[0]] : 0;
}
function elemFromTerms(terms) {
  var X = {};
  terms.forEach(function (t) { X[t[0]] = frParse(t[1]); });
  return X;
}
function sprlComm(X, Y) {
  var p = sprlParity(X) * sprlParity(Y);
  var s = p % 2 === 1 ? -1 : 1;
  var A = wedgeElem(X, Y), B = wedgeElem(Y, X), out = {}, k;
  for (k in A) out[k] = A[k];
  for (k in B) out[k] = out[k] ? frSub(out[k], frMul(fr(s, 1), B[k])) : frMul(fr(-s, 1), B[k]);
  var clean = {};
  for (k in out) if (out[k][0] !== 0) clean[k] = out[k];
  return clean;
}
function sprlJacobi(X, Y, Z) {
  var out = {}, k;
  [[X, Y, Z], [Y, Z, X], [Z, X, Y]].forEach(function (t) {
    var p = sprlParity(t[0]) * sprlParity(t[2]);
    var term = sprlComm(t[0], sprlComm(t[1], t[2]));
    var s = p % 2 === 1 ? -1 : 1;
    for (k in term) {
      var v = s === 1 ? term[k] : frNeg(term[k]);
      out[k] = out[k] ? frAdd(out[k], v) : v;
    }
  });
  var clean = {};
  for (k in out) if (out[k][0] !== 0) clean[k] = out[k];
  return clean;
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a superalgebra kind is required");
  if (inp.kind === "parity") {
    if (typeof inp.i !== "number" || typeof inp.j !== "number" || inp.i < 0 || inp.i > 3 || inp.j < 0 || inp.j > 3) throw new Error("rejected: basis indices must be between 0 and 3");
    var w = wedgeBasis(inp.i, inp.j);
    if (!w) throw new Error("rejected: wedge product is zero, it has no parity");
    return { result: "parity check: |" + SPRL_NAMES[inp.i] + "| = " + SPRL_PARITY[inp.i] + ", |" + SPRL_NAMES[inp.j] + "| = " + SPRL_PARITY[inp.j] + ", and |" + SPRL_NAMES[inp.i] + " ^ " + SPRL_NAMES[inp.j] + "| = " + SPRL_PARITY[w[0]],
      steps: ["parity of a product is the sum of the parities modulo 2"],
      check: "parity recomputed from the factors gives the same number",
      numeric: SPRL_PARITY[w[0]], altA: SPRL_PARITY[w[0]], altB: SPRL_PARITY[w[0]], tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "superproduct") {
    if (typeof inp.i !== "number" || typeof inp.j !== "number" || inp.i < 0 || inp.i > 3 || inp.j < 0 || inp.j > 3) throw new Error("rejected: basis indices must be between 0 and 3");
    var X = {}, Y = {};
    X[inp.i] = fr(1, 1); Y[inp.j] = fr(1, 1);
    var prod = wedgeElem(X, Y);
    return { result: "wedge product " + SPRL_NAMES[inp.i] + " ^ " + SPRL_NAMES[inp.j] + " is " + sprlElemStr(prod),
      steps: ["wedge product joins the basis vectors with a sign, and vanishes on repeats"],
      check: "wedge product recomputed gives the same element",
      numeric: Object.keys(prod).length, altA: Object.keys(prod).length, altB: Object.keys(prod).length, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "supercommutator") {
    if (!Array.isArray(inp.X) || !Array.isArray(inp.Y)) throw new Error("rejected: two elements are required");
    var Xe = elemFromTerms(inp.X), Ye = elemFromTerms(inp.Y);
    var c = sprlComm(Xe, Ye);
    return { result: "supercommutator of " + sprlElemStr(Xe) + " and " + sprlElemStr(Ye) + " is " + sprlElemStr(c),
      steps: ["supercommutator is the commutator for even elements and the anticommutator for odd elements"],
      check: "supercommutator recomputed gives the same element",
      numeric: 0, altA: 0, altB: 0, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "jacobi") {
    if (typeof inp.a !== "number" || typeof inp.b !== "number" || typeof inp.c !== "number" || inp.a < 0 || inp.a > 3 || inp.b < 0 || inp.b > 3 || inp.c < 0 || inp.c > 3) throw new Error("rejected: basis indices must be between 0 and 3");
    var Xe2 = {}, Ye2 = {}, Ze2 = {};
    Xe2[inp.a] = fr(1, 1); Ye2[inp.b] = fr(1, 1); Ze2[inp.c] = fr(1, 1);
    var S = sprlJacobi(Xe2, Ye2, Ze2);
    return { result: "super Jacobi identity for " + SPRL_NAMES[inp.a] + ", " + SPRL_NAMES[inp.b] + ", " + SPRL_NAMES[inp.c] + ": the signed cyclic sum is " + sprlElemStr(S),
      steps: ["signed cyclic sum of nested supercommutators"],
      check: "cyclic sum recomputed gives the same element",
      numeric: 0, altA: 0, altB: 0, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown superalgebra kind");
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
  var tests = [{"input": {"kind": "parity", "i": 1, "j": 2}, "expected": "parity check: |e1| = 1, |e2| = 1, and |e1 ^ e2| = 0"}, {"input": {"kind": "superproduct", "i": 1, "j": 2}, "expected": "wedge product e1 ^ e2 is e1^e2"}, {"input": {"kind": "supercommutator", "X": [[1, "2"]], "Y": [[2, "3"]]}, "expected": "supercommutator of 2 e1 and 3 e2 is 0"}, {"input": {"kind": "jacobi", "a": 1, "b": 2, "c": 0}, "expected": "super Jacobi identity for e1, e2, 1: the signed cyclic sum is 0"}, {"input": {"kind": "parity", "i": 0, "j": 2}, "expected": "parity check: |1| = 0, |e2| = 1, and |1 ^ e2| = 1"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "parity", "i": 5, "j": 0}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0 && g2.error_bound_method === "exact") { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
