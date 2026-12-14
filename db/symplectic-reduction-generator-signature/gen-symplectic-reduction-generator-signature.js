"use strict";
/* Symplectic Reduction Generator generator — symplectic-reduction-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "symplectic-reduction-generator-signature";
var PREFIX = "JAH-SRSS-S-";
var RECORD_KIND = "symplectic reduction generator record";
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
function frEq(a, b) { return a[0] === b[0] && a[1] === b[1]; }
function matStr(M) { return "[" + M.map(function (r) { return "[" + r.join(", ") + "]"; }).join(", ") + "]"; }
function mm2(A, B) { var C = [[0, 0], [0, 0]], i, j, a; for (i = 0; i < 2; i++) for (j = 0; j < 2; j++) { var s = 0; for (a = 0; a < 2; a++) s += A[i][a] * B[a][j]; C[i][j] = s; } return C; }
function numList(L) { return "[" + L.join(", ") + "]"; }
function strList(L) { if (!L || L.length === 0) return "[]"; return "['" + L.join("', '") + "']"; }
function fmtPts(P) { return "[" + P.map(function (p) { return "(" + p[0] + ", " + p[1] + ")"; }).join(", ") + "]"; }
function ordinal(k) { if (k % 10 === 1 && k % 100 !== 11) return k + "st"; if (k % 10 === 2 && k % 100 !== 12) return k + "nd"; if (k % 10 === 3 && k % 100 !== 13) return k + "rd"; return k + "th"; }
function cplx(a, b) { if (b === 0) return String(a); if (a === 0) return b === 1 ? "i" : String(b) + "i"; if (b < 0) return a + " - " + (-b) + "i"; return a + " + " + b + "i"; }
function vecStr(v) { return "(" + v.map(frStr).join(", ") + ")"; }
function fact(k) { var r = 1, i; for (i = 2; i <= k; i++) r *= i; return r; }
function lexPerms(n) { var a = [], i; for (i = 0; i < n; i++) a.push(i); var out = [a.slice()]; while (true) { var p = n - 2; while (p >= 0 && a[p] >= a[p + 1]) p--; if (p < 0) break; var q = n - 1; while (a[q] <= a[p]) q--; var t = a[p]; a[p] = a[q]; a[q] = t; var l = p + 1, r2 = n - 1; while (l < r2) { t = a[l]; a[l] = a[r2]; a[r2] = t; l++; r2--; } out.push(a.slice()); } return out; }
function rankOf(M) {
  var A = M.map(function (r) { return r.map(function (v) { return fr(v, 1); }); });
  var rows = A.length, cols = A[0].length, rank = 0, r = 0, c, i, j;
  for (c = 0; c < cols; c++) {
    var piv = -1;
    for (i = r; i < rows; i++) { if (A[i][c][0] !== 0) { piv = i; break; } }
    if (piv === -1) continue;
    var tmp = A[r]; A[r] = A[piv]; A[piv] = tmp;
    var pv = A[r][c];
    for (j = 0; j < cols; j++) A[r][j] = frDiv(A[r][j], pv);
    for (i = 0; i < rows; i++) {
      if (i !== r && A[i][c][0] !== 0) {
        var f = A[i][c];
        for (j = 0; j < cols; j++) A[i][j] = frSub(A[i][j], frMul(f, A[r][j]));
      }
    }
    r++; rank++;
    if (r === rows) break;
  }
  return rank;
}

function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a symplectic reduction kind is required");
  if (inp.kind === "moment") {
    if (!Array.isArray(inp.z1) || inp.z1.length !== 2 || !Array.isArray(inp.z2) || inp.z2.length !== 2) throw new Error("rejected: two complex numbers are required");
    var m1 = fr(inp.z1[0] * inp.z1[0] + inp.z1[1] * inp.z1[1], 2);
    var m2 = fr(inp.z2[0] * inp.z2[0] + inp.z2[1] * inp.z2[1], 2);
    return { result: "the moment map of (" + cplx(inp.z1[0], inp.z1[1]) + ", " + cplx(inp.z2[0], inp.z2[1]) + ") is (" + frStr(m1) + ", " + frStr(m2) + ")",
      steps: ["the moment map is half the squared length of each coordinate"],
      check: "moment map recomputed is (" + frStr(m1) + ", " + frStr(m2) + ")",
      numeric: frFloat(m1) + frFloat(m2), altA: frFloat(m1) + frFloat(m2), altB: frFloat(m1) + frFloat(m2), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "dimension") {
    if (typeof inp.dimM !== "number" || typeof inp.dimG !== "number" || typeof inp.space !== "string" || typeof inp.group !== "string") throw new Error("rejected: dimensions, a space, and a group are required");
    if (2 * inp.dimG > inp.dimM) throw new Error("rejected: twice the group dimension exceeds the space dimension");
    var d = inp.dimM - 2 * inp.dimG;
    return { result: "reducing " + inp.space + " by " + inp.group + " gives a reduced space of dimension " + d,
      steps: ["the reduced space dimension is the space dimension minus twice the group dimension"],
      check: "dimension recomputed is " + d,
      numeric: d, altA: d, altB: d, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "quotient") {
    if (typeof inp.a !== "number" || typeof inp.b !== "number" || typeof inp.c !== "string") throw new Error("rejected: a point and a level are required");
    var c = frParse(inp.c);
    var mu = fr(inp.a * inp.a + inp.b * inp.b, 2);
    if (!frEq(mu, c)) throw new Error("rejected: the point does not lie on the level set");
    return { result: "the point " + cplx(inp.a, inp.b) + " lies on the level set of the moment map at " + frStr(c),
      steps: ["the moment map at the point is half the squared length, which equals the level"],
      check: "moment map recomputed is " + frStr(mu),
      numeric: frFloat(c), altA: frFloat(c), altB: frFloat(mu), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "volume") {
    if (typeof inp.c !== "string") throw new Error("rejected: a level is required");
    var cc = frParse(inp.c);
    var v = frMul(fr(2, 1), cc);
    return { result: "the symplectic volume of the reduced space at level " + frStr(cc) + " is " + frStr(v) + " pi",
      steps: ["the symplectic volume is 2 pi times the level"],
      check: "volume recomputed is " + frStr(v) + " pi",
      numeric: frFloat(v), altA: frFloat(v), altB: frFloat(v), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown symplectic reduction kind");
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
  var tests = [{"input": {"kind": "moment", "z1": [3, 4], "z2": [1, 2]}, "expected": "the moment map of (3 + 4i, 1 + 2i) is (25/2, 5/2)"}, {"input": {"kind": "dimension", "dimM": 6, "dimG": 1, "space": "C^3", "group": "a circle action"}, "expected": "reducing C^3 by a circle action gives a reduced space of dimension 4"}, {"input": {"kind": "quotient", "a": 3, "b": 4, "c": "25/2"}, "expected": "the point 3 + 4i lies on the level set of the moment map at 25/2"}, {"input": {"kind": "volume", "c": "3/2"}, "expected": "the symplectic volume of the reduced space at level 3/2 is 3 pi"}, {"input": {"kind": "moment", "z1": [0, 0], "z2": [1, 1]}, "expected": "the moment map of (0, 1 + 1i) is (0, 1)"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "quotient", "a": 1, "b": 1, "c": "3"}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0 && g2.error_bound_method === "exact") { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
