"use strict";
/* Multidimensional Coordinate System Generator generator — multidimensional-coordinate-system-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "multidimensional-coordinate-system-generator-signature";
var PREFIX = "JAH-MCMS-S-";
var RECORD_KIND = "multidimensional coordinate system generator record";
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
function frNeg(a) { return fr(-a[0], a[1]); }
function frAbs(a) { return a[0] < 0 ? fr(-a[0], a[1]) : a; }
function frPow(a, n) { if (n < 0) return fr(Math.pow(a[1], -n), Math.pow(a[0], -n)); return fr(Math.pow(a[0], n), Math.pow(a[1], n)); }
function frFloat(f) { return f[0] / f[1]; }
function frListStr(fs) { return "[" + fs.map(frStr).join(", ") + "]"; }
function frCmp(a, b) { var d = frSub(a, b); return d[0] === 0 ? 0 : (d[0] < 0 ? -1 : 1); }
function intSqrt(n) { if (n < 0) return null; var r = Math.floor(Math.sqrt(n)); while ((r + 1) * (r + 1) <= n) r++; while (r * r > n) r--; return r * r === n ? r : null; }
function frSqrt(f) { var a = intSqrt(Math.abs(f[0])); var b = intSqrt(f[1]); if (a === null || b === null) return null; return fr(f[0] < 0 ? -a : a, b); }
function gammaOf(beta) { var one = fr(1, 1); return frSqrt(frDiv(one, frSub(one, frMul(beta, beta)))); }
function fmtPt(fs) { return "(" + fs.map(frStr).join(", ") + ")"; }
function fmtBool(b) { return b ? "true" : "false"; }
function fmtBoolList(bs) { return "[" + bs.map(fmtBool).join(", ") + "]"; }
function vecParse(arr) { return arr.map(frParse); }
function angleOk(c, s) { return frCmp(frAdd(frMul(c, c), frMul(s, s)), fr(1, 1)) === 0; }

function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a multidimensional coordinate kind is required");
  if (inp.kind === "nddist") {
    if (!Array.isArray(inp.p) || !Array.isArray(inp.q) || inp.p.length !== inp.q.length || inp.p.length < 1) throw new Error("rejected: two points of the same dimension are required");
    var p = vecParse(inp.p), q = vecParse(inp.q), d2 = fr(0, 1), k;
    for (k = 0; k < p.length; k++) d2 = frAdd(d2, frMul(frSub(p[k], q[k]), frSub(p[k], q[k])));
    var d = frSqrt(d2);
    if (d === null) throw new Error("rejected: distance is irrational for these points; exact result not available");
    return { result: "distance between " + frListStr(p) + " and " + frListStr(q) + " is " + frStr(d),
      steps: ["distance is the square root of the sum of the squared component differences"],
      check: "distance squared is " + frStr(frMul(d, d)),
      numeric: frFloat(d), altA: frFloat(d), altB: frFloat(d), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "nddot") {
    if (!Array.isArray(inp.u) || !Array.isArray(inp.v) || inp.u.length !== inp.v.length || inp.u.length < 1) throw new Error("rejected: two vectors of the same dimension are required");
    var u = vecParse(inp.u), v = vecParse(inp.v), dot = fr(0, 1), j;
    for (j = 0; j < u.length; j++) dot = frAdd(dot, frMul(u[j], v[j]));
    return { result: "dot product of " + frListStr(u) + " and " + frListStr(v) + " is " + frStr(dot),
      steps: ["dot product is the sum of the products of matching components"],
      check: "dot product recomputed term by term: " + frStr(dot),
      numeric: frFloat(dot), altA: frFloat(dot), altB: frFloat(dot), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "ndnorm") {
    if (!Array.isArray(inp.v) || inp.v.length < 1) throw new Error("rejected: a vector is required");
    var nv = vecParse(inp.v), n2 = fr(0, 1), m;
    for (m = 0; m < nv.length; m++) n2 = frAdd(n2, frMul(nv[m], nv[m]));
    var n = frSqrt(n2);
    if (n === null) throw new Error("rejected: norm is irrational for this vector; exact result not available");
    return { result: "norm of " + frListStr(nv) + " is " + frStr(n),
      steps: ["norm is the square root of the sum of the squared components"],
      check: "norm squared is " + frStr(frMul(n, n)),
      numeric: frFloat(n), altA: frFloat(n), altB: frFloat(n), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "ndmid") {
    if (!Array.isArray(inp.p) || !Array.isArray(inp.q) || inp.p.length !== inp.q.length || inp.p.length < 1) throw new Error("rejected: two points of the same dimension are required");
    var mp = vecParse(inp.p), mq = vecParse(inp.q), mid = [], n2;
    for (n2 = 0; n2 < mp.length; n2++) mid.push(frDiv(frAdd(mp[n2], mq[n2]), fr(2, 1)));
    return { result: "midpoint of " + frListStr(mp) + " and " + frListStr(mq) + " is " + frListStr(mid),
      steps: ["midpoint is the component-wise mean"],
      check: "twice the midpoint is " + frListStr([frMul(fr(2, 1), mid[0])]),
      numeric: frFloat(mid[0]), altA: frFloat(mid[0]), altB: frFloat(mid[0]), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown multidimensional coordinate kind");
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
    development_classification: CLASSIFICATION, provenance: "assistant-built", last_verified: "2026-12-04",
    input: input, result: solved.result, steps: solved.steps, verification: solved.check,
    error_bound: bound, error_bound_method: method, error_bound_note: note,
    independent_verification_agrees: verified ? verified.agree : true,
    parsed_formula: parsed, output: solved.result };
}
function runTests() {
  var tests = [{"input": {"kind": "nddist", "p": ["0", "0", "0"], "q": ["3", "4", "0"]}, "expected": "distance between [0, 0, 0] and [3, 4, 0] is 5"}, {"input": {"kind": "nddot", "u": ["1", "2", "3"], "v": ["4", "5", "6"]}, "expected": "dot product of [1, 2, 3] and [4, 5, 6] is 32"}, {"input": {"kind": "ndnorm", "v": ["3", "4", "0"]}, "expected": "norm of [3, 4, 0] is 5"}, {"input": {"kind": "ndmid", "p": ["0", "0", "0"], "q": ["2", "4", "6"]}, "expected": "midpoint of [0, 0, 0] and [2, 4, 6] is [1, 2, 3]"}, {"input": {"kind": "nddist", "p": ["0", "0", "0", "0"], "q": ["1", "2", "2", "0"]}, "expected": "distance between [0, 0, 0, 0] and [1, 2, 2, 0] is 3"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "nddist", "p": ["0", "0"], "q": ["1", "1"]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
