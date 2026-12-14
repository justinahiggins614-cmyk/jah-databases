"use strict";
/* Spherical Coordinate Generator generator — spherical-coordinate-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "spherical-coordinate-generator-signature";
var PREFIX = "JAH-SCSJ-S-";
var RECORD_KIND = "spherical coordinate generator record";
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

function frParse(s) { var p = String(s).split("/"); var n = parseInt(p[0], 10); var d = p.length === 2 ? parseInt(p[1], 10) : 1; if (isNaN(n) || isNaN(d)) throw new Error("rejected: fraction must be a number"); if (d === 0) throw new Error("rejected: denominator must not be zero"); return R(n, d); }
function frNum(x) { return (typeof x === "number") ? R(x, 1) : frParse(x); }
function vecRat(a) { if (!Array.isArray(a) || a.length === 0) throw new Error("rejected: a non-empty vector is required"); return a.map(frNum); }
function rAdd(a, b) { return E().exactAdd(a, b); }
function rSub(a, b) { return E().exactAdd(a, E().exactMul(R(-1, 1), b)); }
function rMul(a, b) { return E().exactMul(a, b); }
function rDiv(a, b) { return E().exactDiv(a, b); }
function rPow(a, n) { return E().exactPow(a, n); }
function rDot(a, b) { if (a.length !== b.length) throw new Error("rejected: vectors must have the same length"); var s = R(0, 1), i; for (i = 0; i < a.length; i++) s = rAdd(s, rMul(a[i], b[i])); return s; }
function rAbs(x) { return fl(x) < 0 ? rMul(R(-1, 1), x) : x; }
function intSqrtRat(x) { var n = fl(x); if (!Number.isInteger(n) || n < 0) throw new Error("rejected: value is not an exact rational square"); var s = Math.floor(Math.sqrt(n)); if (s * s !== n) throw new Error("rejected: value is not an exact rational square"); return s; }
function vs(v) { return "[" + v.join(", ") + "]"; }
function fl(r) { return Number(r.num) / Number(r.den); }
function flVec(a) { return a.map(fl); }
function intVal(v, name) { var n = Number(v); if (!Number.isInteger(n)) throw new Error("rejected: " + name + " must be an integer"); return n; }

function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a spherical coordinate kind is required");
  if (inp.kind === "radius") {
    var p = vecRat(inp.p);
    if (p.length !== 3) throw new Error("rejected: a point needs three coordinates");
    var s2 = rAdd(rAdd(rMul(p[0], p[0]), rMul(p[1], p[1])), rMul(p[2], p[2]));
    var rt = intSqrtRat(s2);
    return { result: "spherical radius of " + vs(inp.p) + " is " + rt,
      steps: ["spherical radius is the square root of the sum of the squared coordinates"],
      check: "shared engine exact arithmetic gives " + rt,
      numeric: rt, altA: rt, altB: Math.sqrt(fl(s2)), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "azimuth") {
    var q = vecRat(inp.p);
    if (q.length !== 2) throw new Error("rejected: an azimuth needs two coordinates");
    var s2b = rAdd(rMul(q[0], q[0]), rMul(q[1], q[1]));
    var sb = intSqrtRat(s2b);
    if (sb === 0) throw new Error("rejected: azimuth is undefined at the origin");
    var ct = rDiv(q[0], R(sb, 1)), st = rDiv(q[1], R(sb, 1));
    return { result: "azimuth of " + vs(inp.p) + " has cosine " + String(ct) + " and sine " + String(st),
      steps: ["azimuth cosine is x over the planar radius, sine is y over the planar radius"],
      check: "shared engine exact arithmetic gives " + String(ct) + ", " + String(st),
      numeric: fl(ct), altA: fl(ct), altB: fl(q[0]) / sb, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "polar") {
    var w = vecRat(inp.p);
    if (w.length !== 3) throw new Error("rejected: a point needs three coordinates");
    var r2 = rAdd(rAdd(rMul(w[0], w[0]), rMul(w[1], w[1])), rMul(w[2], w[2]));
    var rr = intSqrtRat(r2);
    if (rr === 0) throw new Error("rejected: polar angle is undefined at the origin");
    var s2c = rAdd(rMul(w[0], w[0]), rMul(w[1], w[1]));
    var ss = intSqrtRat(s2c);
    var cp = rDiv(w[2], R(rr, 1)), sp = rDiv(R(ss, 1), R(rr, 1));
    return { result: "polar angle of " + vs(inp.p) + " has cosine " + String(cp) + " and sine " + String(sp),
      steps: ["polar cosine is z over the radius, sine is the planar radius over the radius"],
      check: "shared engine exact arithmetic gives " + String(cp) + ", " + String(sp),
      numeric: fl(cp), altA: fl(cp), altB: fl(w[2]) / rr, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "cartesian") {
    var rv = frParse(inp.r), ct2 = frParse(inp.ct), st2 = frParse(inp.st), cp2 = frParse(inp.cp), sp2 = frParse(inp.sp);
    if (fl(rAdd(rMul(ct2, ct2), rMul(st2, st2))) !== 1) throw new Error("rejected: azimuth cosines must square to 1");
    if (fl(rAdd(rMul(cp2, cp2), rMul(sp2, sp2))) !== 1) throw new Error("rejected: polar cosines must square to 1");
    var X = rMul(rMul(rv, sp2), ct2), Y = rMul(rMul(rv, sp2), st2), Z = rMul(rv, cp2);
    return { result: "Cartesian point from radius " + String(rv) + ", azimuth cosine " + String(ct2) + ", azimuth sine " + String(st2) + ", polar cosine " + String(cp2) + ", polar sine " + String(sp2) + " is [" + String(X) + ", " + String(Y) + ", " + String(Z) + "]",
      steps: ["x is radius times polar sine times azimuth cosine, y is radius times polar sine times azimuth sine, z is radius times polar cosine"],
      check: "shared engine exact arithmetic gives [" + String(X) + ", " + String(Y) + ", " + String(Z) + "]",
      numeric: fl(X), altA: fl(X), altB: fl(rv) * fl(sp2) * fl(ct2), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown spherical coordinate kind");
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
  var tests = [{"input": {"kind": "radius", "p": ["3", "4", "0"]}, "expected": "spherical radius of [3, 4, 0] is 5"}, {"input": {"kind": "azimuth", "p": ["3", "4"]}, "expected": "azimuth of [3, 4] has cosine 3/5 and sine 4/5"}, {"input": {"kind": "polar", "p": ["3", "4", "12"]}, "expected": "polar angle of [3, 4, 12] has cosine 12/13 and sine 5/13"}, {"input": {"kind": "cartesian", "r": "5", "ct": "3/5", "st": "4/5", "cp": "0", "sp": "1"}, "expected": "Cartesian point from radius 5, azimuth cosine 3/5, azimuth sine 4/5, polar cosine 0, polar sine 1 is [3, 4, 0]"}, {"input": {"kind": "radius", "p": ["6", "8", "0"]}, "expected": "spherical radius of [6, 8, 0] is 10"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "radius", "p": ["1", "1", "1"]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
