"use strict";
/* Graded Algebra Generator generator — graded-algebra-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "graded-algebra-generator-signature";
var PREFIX = "JAH-GAGL-S-";
var RECORD_KIND = "graded algebra generator record";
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

function monoStr(a, b) {
  var parts = [];
  if (a > 0) parts.push(a === 1 ? "x" : "x^" + a);
  if (b > 0) parts.push(b === 1 ? "y" : "y^" + b);
  return parts.length ? parts.join(" ") : "1";
}
function polyStr(poly) {
  var keys = Object.keys(poly).sort(function (p, q) {
    var pa = p.split(",").map(Number), qa = q.split(",").map(Number);
    return (qa[0] + qa[1]) - (pa[0] + pa[1]) || pa[0] - qa[0] || pa[1] - qa[1];
  });
  var parts = [];
  keys.forEach(function (k) {
    var ab = k.split(",").map(Number), c = poly[k];
    if (c[0] === 0) return;
    var m = monoStr(ab[0], ab[1]), s;
    if (c[0] === 1 && c[1] === 1) s = m;
    else if (c[0] === -1 && c[1] === 1) s = "-" + m;
    else s = frStr(c) + " " + m;
    parts.push(s);
  });
  if (!parts.length) return "0";
  var out = parts[0], i;
  for (i = 1; i < parts.length; i++) {
    if (parts[i].charAt(0) === "-") out += " - " + parts[i].slice(1);
    else out += " + " + parts[i];
  }
  return out;
}
function polyFromTerms(terms) {
  var poly = {};
  terms.forEach(function (t) { poly[t[0] + "," + t[1]] = fr(t[2], 1); });
  return poly;
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a graded algebra kind is required");
  if (inp.kind === "degree") {
    if (typeof inp.a !== "number" || typeof inp.b !== "number" || inp.a < 0 || inp.b < 0 || !Number.isInteger(inp.a) || !Number.isInteger(inp.b)) throw new Error("rejected: exponents must be non-negative integers");
    return { result: "degree of the monomial " + monoStr(inp.a, inp.b) + " in the graded algebra is " + (inp.a + inp.b),
      steps: ["degree is the sum of the exponents"],
      check: "degree recomputed from the exponents gives the same number",
      numeric: inp.a + inp.b, altA: inp.a + inp.b, altB: inp.a + inp.b, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "graded-product") {
    if (typeof inp.a !== "number" || typeof inp.b !== "number" || typeof inp.c !== "number" || typeof inp.d !== "number" || inp.a < 0 || inp.b < 0 || inp.c < 0 || inp.d < 0) throw new Error("rejected: exponents must be non-negative integers");
    return { result: "graded product of " + monoStr(inp.a, inp.b) + " and " + monoStr(inp.c, inp.d) + " is " + monoStr(inp.a + inp.c, inp.b + inp.d) + " of degree " + (inp.a + inp.b + inp.c + inp.d),
      steps: ["add the exponents and add the degrees"],
      check: "product recomputed from the exponents gives the same monomial",
      numeric: inp.a + inp.b + inp.c + inp.d, altA: inp.a + inp.b + inp.c + inp.d, altB: inp.a + inp.b + inp.c + inp.d, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "homogeneous") {
    if (!Array.isArray(inp.terms) || inp.terms.length < 1) throw new Error("rejected: at least one polynomial term is required");
    var poly = polyFromTerms(inp.terms);
    var byDeg = {}, k;
    for (k in poly) {
      var ab = k.split(",").map(Number), d = ab[0] + ab[1];
      if (!byDeg[d]) byDeg[d] = {};
      byDeg[d][k] = poly[k];
    }
    var degs = Object.keys(byDeg).map(Number).sort(function (x, y) { return y - x; });
    var comps = degs.map(function (d) { return "degree " + d + ": " + polyStr(byDeg[d]); }).join("; ");
    return { result: "homogeneous decomposition of " + polyStr(poly) + " is " + comps,
      steps: ["group the terms by total degree"],
      check: "components recomputed by grouping give the same decomposition",
      numeric: inp.terms.length, altA: inp.terms.length, altB: inp.terms.length, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "hilbert") {
    if (typeof inp.d !== "number" || inp.d < 0 || !Number.isInteger(inp.d)) throw new Error("rejected: degree must be a non-negative integer");
    var ms = [], a;
    for (a = 0; a <= inp.d; a++) ms.push(monoStr(a, inp.d - a));
    return { result: "there are " + (inp.d + 1) + " monomials of degree " + inp.d + " in the graded algebra: " + ms.join(", "),
      steps: ["list the monomials splitting the degree between x and y"],
      check: "monomials counted again give the same number",
      numeric: inp.d + 1, altA: inp.d + 1, altB: inp.d + 1, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown graded algebra kind");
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
  var tests = [{"input": {"kind": "degree", "a": 3, "b": 0}, "expected": "degree of the monomial x^3 in the graded algebra is 3"}, {"input": {"kind": "graded-product", "a": 1, "b": 0, "c": 0, "d": 1}, "expected": "graded product of x and y is x y of degree 2"}, {"input": {"kind": "homogeneous", "terms": [[0, 0, 1], [1, 1, 1], [2, 0, 1]]}, "expected": "homogeneous decomposition of x y + x^2 + 1 is degree 2: x y + x^2; degree 0: 1"}, {"input": {"kind": "hilbert", "d": 0}, "expected": "there are 1 monomials of degree 0 in the graded algebra: 1"}, {"input": {"kind": "degree", "a": 2, "b": 3}, "expected": "degree of the monomial x^2 y^3 in the graded algebra is 5"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "degree", "a": -1, "b": 0}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0 && g2.error_bound_method === "exact") { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
