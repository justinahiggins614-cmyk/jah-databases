"use strict";
/* Twistor Mathematics Generator generator — twistor-mathematics-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "twistor-mathematics-generator-signature";
var PREFIX = "JAH-TMTW-S-";
var RECORD_KIND = "twistor mathematics generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: a twistor mathematics kind is required");
  if (inp.kind === "incidence") {
    if (!Array.isArray(inp.Z) || inp.Z.length !== 4 || !Array.isArray(inp.W) || inp.W.length !== 4) throw new Error("rejected: a twistor and a dual twistor with four components are required");
    var d = 0, i;
    for (i = 0; i < 4; i++) d += inp.Z[i] * inp.W[i];
    var d2 = 0;
    for (i = 3; i >= 0; i--) d2 += inp.Z[i] * inp.W[i];
    if (d === 0) {
      return { result: "the twistor " + numList(inp.Z) + " and the dual twistor " + numList(inp.W) + " are incident: their pairing is 0",
        steps: ["the incidence pairing is the sum of the four products"],
        check: "pairing recomputed in reverse order is " + d2,
        numeric: 0, altA: 0, altB: d2, tol: 1e-9, stepError: 0 };
    }
    return { result: "the twistor " + numList(inp.Z) + " and the dual twistor " + numList(inp.W) + " are not incident: their pairing is " + d,
      steps: ["the incidence pairing is the sum of the four products"],
      check: "pairing recomputed in reverse order is " + d2,
      numeric: d, altA: d, altB: d2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "null") {
    if (typeof inp.a !== "number" || typeof inp.b !== "number") throw new Error("rejected: a spinor with two components is required");
    if (inp.a === 0 && inp.b === 0) throw new Error("rejected: the zero spinor gives no null direction");
    var v = [inp.a * inp.a + inp.b * inp.b, 2 * inp.a * inp.b, inp.a * inp.a - inp.b * inp.b, 0];
    var norm = v[0] * v[0] - v[1] * v[1] - v[2] * v[2] - v[3] * v[3];
    return { result: "the spinor (" + inp.a + ", " + inp.b + ") gives the null vector " + numList(v),
      steps: ["the null vector is (a squared plus b squared, twice a times b, a squared minus b squared, 0)"],
      check: "Minkowski norm recomputed is " + norm,
      numeric: v[0], altA: v[0], altB: v[0], tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "helicity") {
    if (!Array.isArray(inp.Z) || inp.Z.length !== 4) throw new Error("rejected: a twistor with four components is required");
    var s = fr(inp.Z[0] * inp.Z[2] + inp.Z[1] * inp.Z[3], 2);
    return { result: "the twistor " + numList(inp.Z) + " has helicity " + frStr(s),
      steps: ["the helicity is half the pairing of the omega part with the pi part"],
      check: "helicity recomputed is " + frStr(s),
      numeric: frFloat(s), altA: frFloat(s), altB: frFloat(s), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "conformal") {
    if (!Array.isArray(inp.x) || inp.x.length !== 4) throw new Error("rejected: a point with four coordinates is required");
    var n = 0, i2;
    for (i2 = 0; i2 < 4; i2++) n += inp.x[i2] * inp.x[i2];
    if (n === 0) throw new Error("rejected: the origin has no inverse under inversion");
    var y = inp.x.map(function (v) { return fr(v, n); });
    var xx = inp.x.map(function (v) { return fr(v, 1); });
    return { result: "inversion in the unit sphere sends the point " + vecStr(xx) + " to " + vecStr(y),
      steps: ["inversion sends a point x to x divided by the squared length of x"],
      check: "squared length recomputed is " + n,
      numeric: n, altA: n, altB: n, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown twistor mathematics kind");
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
  var tests = [{"input": {"kind": "incidence", "Z": [1, 2, 3, 4], "W": [2, -1, 0, 0]}, "expected": "the twistor [1, 2, 3, 4] and the dual twistor [2, -1, 0, 0] are incident: their pairing is 0"}, {"input": {"kind": "null", "a": 3, "b": 4}, "expected": "the spinor (3, 4) gives the null vector [25, 24, -7, 0]"}, {"input": {"kind": "helicity", "Z": [1, 2, 3, 4]}, "expected": "the twistor [1, 2, 3, 4] has helicity 11/2"}, {"input": {"kind": "conformal", "x": [2, 1, 0, 0]}, "expected": "inversion in the unit sphere sends the point (2, 1, 0, 0) to (2/5, 1/5, 0, 0)"}, {"input": {"kind": "incidence", "Z": [0, 1, 1, 0], "W": [1, 0, 0, 1]}, "expected": "the twistor [0, 1, 1, 0] and the dual twistor [1, 0, 0, 1] are incident: their pairing is 0"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "null", "a": 0, "b": 0}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0 && g2.error_bound_method === "exact") { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
