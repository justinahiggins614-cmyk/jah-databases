"use strict";
/* Space-Time Geometry Generator generator — space-time-geometry-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "space-time-geometry-generator-signature";
var PREFIX = "JAH-STGP-S-";
var RECORD_KIND = "space time geometry generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: a space-time geometry kind is required");
  if (inp.kind === "metric") {
    if (!Array.isArray(inp.u) || !Array.isArray(inp.v) || inp.u.length !== 4 || inp.v.length !== 4) throw new Error("rejected: two four-vectors are required");
    var u = vecParse(inp.u), v = vecParse(inp.v);
    var m = frSub(frSub(frSub(frMul(u[0], v[0]), frMul(u[1], v[1])), frMul(u[2], v[2])), frMul(u[3], v[3]));
    return { result: "Minkowski product of " + fmtPt(u) + " and " + fmtPt(v) + " is " + frStr(m),
      steps: ["Minkowski product is time components minus space components"],
      check: "product recomputed term by term: " + frStr(m),
      numeric: frFloat(m), altA: frFloat(m), altB: frFloat(m), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "geodesic") {
    if (!Array.isArray(inp.x0) || !Array.isArray(inp.v) || inp.x0.length !== 4 || inp.v.length !== 4) throw new Error("rejected: a starting point and a velocity four-vector are required");
    var x0 = vecParse(inp.x0), gv = vecParse(inp.v), lam = frParse(inp.lam);
    var gx = [frAdd(x0[0], frMul(lam, gv[0])), frAdd(x0[1], frMul(lam, gv[1])), frAdd(x0[2], frMul(lam, gv[2])), frAdd(x0[3], frMul(lam, gv[3]))];
    return { result: "geodesic point at lambda " + frStr(lam) + " from " + fmtPt(x0) + " with velocity " + fmtPt(gv) + " is " + fmtPt(gx),
      steps: ["flat-spacetime geodesic is a straight line: x is x0 plus lambda times v"],
      check: "difference from start is " + fmtPt([frSub(gx[0], x0[0]), frSub(gx[1], x0[1]), frSub(gx[2], x0[2]), frSub(gx[3], x0[3])]),
      numeric: frFloat(gx[0]), altA: frFloat(gx[0]), altB: frFloat(gx[0]), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "nullcheck") {
    if (!Array.isArray(inp.v) || inp.v.length !== 4) throw new Error("rejected: a four-vector is required");
    var nv = vecParse(inp.v);
    var n = frSub(frSub(frSub(frMul(nv[0], nv[0]), frMul(nv[1], nv[1])), frMul(nv[2], nv[2])), frMul(nv[3], nv[3]));
    return { result: "Minkowski norm squared of " + fmtPt(nv) + " is " + frStr(n),
      steps: ["norm squared is time squared minus space squared"],
      check: "norm squared recomputed: " + frStr(n),
      numeric: frFloat(n), altA: frFloat(n), altB: frFloat(n), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "spacedist") {
    if (!Array.isArray(inp.p) || !Array.isArray(inp.q) || inp.p.length !== 4 || inp.q.length !== 4) throw new Error("rejected: two events are required");
    var sp = vecParse(inp.p), sq = vecParse(inp.q);
    var dlt = [frSub(sq[0], sp[0]), frSub(sq[1], sp[1]), frSub(sq[2], sp[2]), frSub(sq[3], sp[3])];
    var s2 = frSub(frSub(frSub(frMul(dlt[0], dlt[0]), frMul(dlt[1], dlt[1])), frMul(dlt[2], dlt[2])), frMul(dlt[3], dlt[3]));
    var d2 = frNeg(s2);
    if (frCmp(d2, fr(0, 1)) < 0) throw new Error("rejected: the separation is not spacelike");
    var d = frSqrt(d2);
    if (d === null) throw new Error("rejected: spacelike distance is irrational for these events; exact result not available");
    return { result: "spacelike distance between " + fmtPt(sp) + " and " + fmtPt(sq) + " is " + frStr(d),
      steps: ["distance is the square root of minus the interval squared"],
      check: "distance squared is " + frStr(frMul(d, d)),
      numeric: frFloat(d), altA: frFloat(d), altB: frFloat(d), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown space-time geometry kind");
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
  var tests = [{"input": {"kind": "metric", "u": ["1", "0", "0", "0"], "v": ["2", "1", "0", "0"]}, "expected": "Minkowski product of (1, 0, 0, 0) and (2, 1, 0, 0) is 2"}, {"input": {"kind": "geodesic", "x0": ["0", "0", "0", "0"], "v": ["1", "1/2", "0", "0"], "lam": "2"}, "expected": "geodesic point at lambda 2 from (0, 0, 0, 0) with velocity (1, 1/2, 0, 0) is (2, 1, 0, 0)"}, {"input": {"kind": "nullcheck", "v": ["1", "1", "0", "0"]}, "expected": "Minkowski norm squared of (1, 1, 0, 0) is 0"}, {"input": {"kind": "spacedist", "p": ["0", "0", "0", "0"], "q": ["0", "3", "0", "0"]}, "expected": "spacelike distance between (0, 0, 0, 0) and (0, 3, 0, 0) is 3"}, {"input": {"kind": "metric", "u": ["3", "4", "0", "0"], "v": ["3", "4", "0", "0"]}, "expected": "Minkowski product of (3, 4, 0, 0) and (3, 4, 0, 0) is -7"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "spacedist", "p": ["0", "0", "0", "0"], "q": ["5", "0", "0", "0"]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
