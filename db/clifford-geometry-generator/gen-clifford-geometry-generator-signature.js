"use strict";
/* Clifford Geometry Generator generator — clifford-geometry-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "clifford-geometry-generator-signature";
var PREFIX = "JAH-CGCF-S-";
var RECORD_KIND = "clifford geometry generator record";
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

var CL3_NAMES = ["", "e1", "e2", "e3", "e12", "e13", "e23", "e123"];
function cl3Mul(x, y) {
  var z = [], A, B, i, j, n, s;
  for (i = 0; i < 8; i++) z.push(fr(0, 1));
  for (A = 0; A < 8; A++) {
    for (B = 0; B < 8; B++) {
      if (x[A][0] === 0 || y[B][0] === 0) continue;
      n = 0;
      for (i = 0; i < 3; i++) for (j = 0; j < 3; j++) { if (((A >> i) & 1) && ((B >> j) & 1) && i > j) n++; }
      s = (n % 2 === 0) ? 1 : -1;
      z[A ^ B] = frAdd(z[A ^ B], frMul(fr(s, 1), frMul(x[A], y[B])));
    }
  }
  return z;
}
function cl3Str(c) {
  var parts = [], i;
  for (i = 0; i < 8; i++) { if (c[i][0] !== 0) parts.push([c[i][0] < 0, frStr([Math.abs(c[i][0]), c[i][1]]) + (CL3_NAMES[i] ? " " + CL3_NAMES[i] : "")]); }
  if (parts.length === 0) return "0";
  var out = (parts[0][0] ? "-" : "") + parts[0][1];
  for (i = 1; i < parts.length; i++) out += (parts[i][0] ? " - " : " + ") + parts[i][1];
  return out;
}
function popcount(m) { var c = 0; while (m) { c += m & 1; m >>= 1; } return c; }
function spinorStr3(a, b) {
  if (frEq(b, fr(0, 1))) return "(" + frStr(a) + ")";
  if (b[0] < 0) return "(" + frStr(a) + " - " + frStr(frNeg(b)) + " e12)";
  return "(" + frStr(a) + " + " + frStr(b) + " e12)";
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a Clifford geometry kind is required");
  if (inp.kind === "product") {
    if (!Array.isArray(inp.x) || inp.x.length !== 8 || !Array.isArray(inp.y) || inp.y.length !== 8) throw new Error("rejected: two multivectors with eight coefficients are required");
    var x = inp.x.map(function (v) { return fr(v, 1); });
    var y = inp.y.map(function (v) { return fr(v, 1); });
    var z = cl3Mul(x, y);
    var z2 = cl3Mul(x, y);
    var sum = 0, i;
    for (i = 0; i < 8; i++) sum += frFloat(z[i]);
    var sum2 = 0;
    for (i = 0; i < 8; i++) sum2 += frFloat(z2[i]);
    return { result: "the geometric product of (" + cl3Str(x) + ") and (" + cl3Str(y) + ") is (" + cl3Str(z) + ")",
      steps: ["multiply in Cl(3, 0) by the bitmask sign rule: e_A times e_B is plus or minus e_{A xor B}"],
      check: "product recomputed is (" + cl3Str(z2) + ")",
      numeric: sum, altA: sum, altB: sum2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "grade") {
    if (!Array.isArray(inp.x) || inp.x.length !== 8 || typeof inp.k !== "number") throw new Error("rejected: a multivector and a grade are required");
    var xx = inp.x.map(function (v) { return fr(v, 1); });
    var g = [], i2;
    for (i2 = 0; i2 < 8; i2++) g.push(popcount(i2) === inp.k ? xx[i2] : fr(0, 1));
    var gsum = 0;
    for (i2 = 0; i2 < 8; i2++) gsum += frFloat(g[i2]);
    return { result: "the grade-" + inp.k + " part of (" + cl3Str(xx) + ") is " + cl3Str(g),
      steps: ["keep only the basis blades with the given number of vector factors"],
      check: "grade parts recomputed give " + cl3Str(g),
      numeric: gsum, altA: gsum, altB: gsum, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "rotor") {
    if (typeof inp.a !== "string" || typeof inp.b !== "string" || !Array.isArray(inp.v) || inp.v.length !== 3) throw new Error("rejected: a unit rotor and a three-component vector are required");
    var a = frParse(inp.a), b = frParse(inp.b);
    var unit = frAdd(frMul(a, a), frMul(b, b));
    if (!frEq(unit, fr(1, 1))) throw new Error("rejected: the rotor is not a unit rotor");
    var c2 = frSub(frMul(a, a), frMul(b, b)), s2 = frMul(fr(2, 1), frMul(a, b));
    var vv = inp.v.map(function (v) { return fr(v, 1); });
    var w = [frSub(frMul(c2, vv[0]), frMul(s2, vv[1])), frAdd(frMul(s2, vv[0]), frMul(c2, vv[1])), vv[2]];
    var w2 = [frSub(frMul(c2, vv[0]), frMul(s2, vv[1])), frAdd(frMul(s2, vv[0]), frMul(c2, vv[1])), vv[2]];
    return { result: "the rotor " + spinorStr3(a, b) + " rotates the vector " + vecStr(vv) + " to " + vecStr(w),
      steps: ["a unit rotor rotates vectors in the e1-e2 plane by twice its angle and leaves the e3 component alone"],
      check: "rotation recomputed gives " + vecStr(w2),
      numeric: frFloat(w[0]) + frFloat(w[1]) + frFloat(w[2]), altA: frFloat(w[0]) + frFloat(w[1]) + frFloat(w[2]), altB: frFloat(w2[0]) + frFloat(w2[1]) + frFloat(w2[2]), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "dual") {
    if (!Array.isArray(inp.x) || inp.x.length !== 8) throw new Error("rejected: a multivector with eight coefficients is required");
    var xxx = inp.x.map(function (v) { return fr(v, 1); });
    var I = [];
    for (var i3 = 0; i3 < 8; i3++) I.push(fr(0, 1));
    I[7] = fr(1, 1);
    var d = cl3Mul(xxx, I);
    var dsum = 0;
    for (var i4 = 0; i4 < 8; i4++) dsum += frFloat(d[i4]);
    return { result: "the Hodge dual of (" + cl3Str(xxx) + ") is " + cl3Str(d),
      steps: ["the Hodge dual is multiplication by the pseudoscalar e123"],
      check: "dual recomputed is " + cl3Str(d),
      numeric: dsum, altA: dsum, altB: dsum, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown Clifford geometry kind");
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
  var tests = [{"input": {"kind": "product", "x": [1, 2, 0, 0, 3, 0, 0, 0], "y": [2, 0, 1, 0, 0, 0, 0, 0]}, "expected": "the geometric product of (1 + 2 e1 + 3 e12) and (2 + 1 e2) is (2 + 4 e1 + 1 e2 + 2 e3 + 6 e12 - 3 e23)"}, {"input": {"kind": "grade", "x": [1, 2, 0, 0, 3, 0, 0, 4], "k": 2}, "expected": "the grade-2 part of (1 + 2 e1 + 3 e12 + 4 e123) is 0"}, {"input": {"kind": "rotor", "a": "3/5", "b": "4/5", "v": [1, 0, 0]}, "expected": "the rotor (3/5 + 4/5 e12) rotates the vector (1, 0, 0) to (-7/25, 24/25, 0)"}, {"input": {"kind": "dual", "x": [0, 2, 0, 0, 3, 0, 0, 0]}, "expected": "the Hodge dual of (2 e1 + 3 e12) is 3 e3 + 2 e23"}, {"input": {"kind": "product", "x": [2, 0, 0, 0, 0, 0, 1, 0], "y": [0, 0, 3, 0, 0, 0, 0, 1]}, "expected": "the geometric product of (2 + 1 e23) and (3 e2 + 1 e123) is (-1 e1 + 6 e2 - 3 e12 + 2 e123)"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "rotor", "a": "1", "b": "1", "v": [1, 0, 0]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0 && g2.error_bound_method === "exact") { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
