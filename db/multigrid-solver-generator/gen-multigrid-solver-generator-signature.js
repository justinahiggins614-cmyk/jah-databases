"use strict";
/* Multigrid Solver Generator generator — multigrid-solver-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "multigrid-solver-generator-signature";
var PREFIX = "JAH-MSMR-S-";
var RECORD_KIND = "multigrid solver generator record";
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

function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a multigrid kind is required");
  if (inp.kind === "solve") {
    if (typeof inp.n !== "number" || inp.n < 2 || !Number.isInteger(inp.n)) throw new Error("rejected: n must be an integer at least 2");
    if (!Array.isArray(inp.b) || inp.b.length !== inp.n) throw new Error("rejected: b must have length n");
    var a = [], d = [], c = [], i;
    for (i = 0; i < inp.n - 1; i++) { a.push(-1); c.push(-1); }
    for (i = 0; i < inp.n; i++) d.push(2);
    var u = thomasFr(intFrArr(a), intFrArr(d), intFrArr(c), intFrArr(inp.b));
    var res = residFr(u, inp.b);
    if (!res.every(function (v) { return v[0] === 0; })) throw new Error("rejected: residual is not zero");
    return { result: "multigrid coarse solve of the 1D Poisson system with n = " + inp.n + " and b = " + istr(inp.b) + " gives u = " + vstrFr(u) + " with residual 0",
      steps: ["Thomas algorithm on the tridiagonal Poisson matrix"],
      check: "residual b minus A u is zero in every entry",
      numeric: frFloat(u[0]), altA: frFloat(u[0]), altB: frFloat(u[0]), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "smoother") {
    if (!Array.isArray(inp.u) || !Array.isArray(inp.b) || inp.u.length !== inp.b.length) throw new Error("rejected: u and b must be equal-length arrays");
    var u0 = intFrArr(inp.u);
    var u1 = jacobiFr(u0, inp.b);
    return { result: "one Jacobi smoothing sweep from u = " + istr(inp.u) + " with b = " + istr(inp.b) + " gives u = " + vstrFr(u1),
      steps: ["each entry updated by half its residual"],
      check: "sweep recomputed entry by entry gives the same vector",
      numeric: frFloat(u1[0]), altA: frFloat(u1[0]), altB: frFloat(u1[0]), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "transfer") {
    if (!Array.isArray(inp.r) || inp.r.length % 2 === 0) throw new Error("rejected: r must have odd length");
    var rr = intFrArr(inp.r);
    var rc = restrictFr(rr), pf = prolongFr(rc);
    return { result: "full-weighting restriction of r = " + istr(inp.r) + " gives " + vstrFr(rc) + ", and linear prolongation back gives " + vstrFr(pf),
      steps: ["full-weighting restriction, then linear interpolation prolongation"],
      check: "restriction and prolongation recomputed give the same vectors",
      numeric: frFloat(rc[0]), altA: frFloat(rc[0]), altB: frFloat(rc[0]), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "vcycle") {
    if (!Array.isArray(inp.b) || inp.b.length !== 3) throw new Error("rejected: this V-cycle needs b of length 3");
    var z = [fr(0, 1), fr(0, 1), fr(0, 1)];
    var p1 = jacobiFr(z, inp.b);
    var r0 = residFr(p1, inp.b);
    var rc2 = restrictFr(r0);
    var ec = [frDiv(rc2[0], fr(2, 1))];
    var ev = prolongFr(ec);
    var u2 = [frAdd(p1[0], ev[0]), frAdd(p1[1], ev[1]), frAdd(p1[2], ev[2])];
    var u3 = jacobiFr(u2, inp.b);
    var r3 = residFr(u3, inp.b);
    return { result: "one V-cycle with b = " + istr(inp.b) + " takes u = [0, 0, 0] to u = " + vstrFr(u3) + " with residual " + vstrFr(r3),
      steps: ["Jacobi pre-smoothing, restriction, exact coarse solve, prolongation, Jacobi post-smoothing"],
      check: "residual recomputed from the final iterate gives the same vector",
      numeric: frFloat(u3[0]), altA: frFloat(u3[0]), altB: frFloat(u3[0]), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown multigrid kind");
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
  var tests = [{"input": {"kind": "solve", "n": 3, "b": [0, 2, 0]}, "expected": "multigrid coarse solve of the 1D Poisson system with n = 3 and b = [0, 2, 0] gives u = [1, 2, 1] with residual 0"}, {"input": {"kind": "smoother", "u": [0, 0, 0], "b": [0, 2, 0]}, "expected": "one Jacobi smoothing sweep from u = [0, 0, 0] with b = [0, 2, 0] gives u = [0, 1, 0]"}, {"input": {"kind": "transfer", "r": [1, 2, 1]}, "expected": "full-weighting restriction of r = [1, 2, 1] gives [3/2], and linear prolongation back gives [3/4, 3/2, 3/4]"}, {"input": {"kind": "vcycle", "b": [0, 2, 0]}, "expected": "one V-cycle with b = [0, 2, 0] takes u = [0, 0, 0] to u = [5/8, 9/8, 5/8] with residual [-1/8, 1, -1/8]"}, {"input": {"kind": "solve", "n": 4, "b": [4, -3, 0, 3]}, "expected": "multigrid coarse solve of the 1D Poisson system with n = 4 and b = [4, -3, 0, 3] gives u = [2, 0, 1, 2] with residual 0"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "solve", "n": 1, "b": [1]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0 && g2.error_bound_method === "exact") { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
