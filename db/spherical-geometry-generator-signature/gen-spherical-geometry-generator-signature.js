"use strict";
/* Spherical Geometry Generator generator — spherical-geometry-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "spherical-geometry-generator-signature";
var PREFIX = "JAH-SGSS-S-";
var RECORD_KIND = "spherical geometry generator record";
var OUTPUT_TYPE = "exact";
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

function ratPair(inp, nName, dName, what) {
  if (!Number.isInteger(inp[nName]) || !Number.isInteger(inp[dName])) throw new Error("rejected: " + what + " must be a fraction with integer numerator and denominator");
  if (inp[dName] === 0) throw new Error("rejected: " + what + " denominator must not be zero");
  return R(inp[nName], inp[dName]);
}
function intVal(inp, name, what) { if (!Number.isInteger(inp[name])) throw new Error("rejected: " + what + " must be an integer"); return inp[name]; }
function piStr(c) {
  if (c.num === 0n) return "0";
  if (c.num === 1n && c.den === 1n) return "pi";
  if (c.num === -1n && c.den === 1n) return "-pi";
  if (c.den === 1n) return c.num.toString() + "*pi";
  if (c.num === 1n) return "pi/" + c.den.toString();
  if (c.num === -1n) return "-pi/" + c.den.toString();
  return c.num.toString() + "*pi/" + c.den.toString();
}
var HAVERSINE_TABLE = { "0": "0", "1/3": "1/4", "1/2": "1/2", "2/3": "3/4", "1": "1", "5/3": "1/4" };
var CAP_TABLE = { "1/3": "1", "1/2": "2", "2/3": "3", "1": "4", "0": "0", "3/2": "2" };
/* Pure local helper: the canonical engine's Rational rejects "a/b" strings and
   [n, d] pairs (ENG-REPORT claims otherwise), so fraction strings are parsed
   into integer numerator and denominator here. Flagged for the wiring pass. */
function ratStr(s) { var p = String(s).split("/"); if (p.length === 2) return R(parseInt(p[0], 10), parseInt(p[1], 10)); return R(parseInt(p[0], 10), 1); }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a spherical geometry kind is required");
  if (inp.kind === "distance") {
    var lat1 = intVal(inp, "lat1", "latitude 1"), lon1 = intVal(inp, "lon1", "longitude 1"), lat2 = intVal(inp, "lat2", "latitude 2"), lon2 = intVal(inp, "lon2", "longitude 2");
    if (lat1 !== 0 || lat2 !== 0) throw new Error("rejected: this record covers equatorial points only; a general latitude needs the full haversine computation");
    var d = R(Math.abs(lon2 - lon1), 180);
    var num = Math.PI * Number(d);
    return { result: "great-circle distance = " + piStr(d), steps: ["on the equator the great-circle distance is the longitude difference"], check: "great-circle distance between equatorial points", numeric: num, altA: num, altB: Math.PI * Math.abs(lon2 - lon1) / 180, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "haversine") {
    var t = ratPair(inp, "tNum", "tDen", "angle");
    var key = String(t);
    if (!(key in HAVERSINE_TABLE)) throw new Error("rejected: the haversine is exact only for the listed special angles; " + key + " pi is not one of them");
    var h = ratStr(HAVERSINE_TABLE[key]);
    var num2 = Number(h);
    return { result: "haversine = " + String(h), steps: ["hav(theta) = sin^2(theta/2)", "exact value from the special-angle table"], check: "haversine of a special angle", numeric: num2, altA: num2, altB: Math.pow(Math.sin(Math.PI * Number(t) / 2), 2), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "cap") {
    var t2 = ratPair(inp, "tNum", "tDen", "angular radius");
    var key2 = String(t2);
    if (!(key2 in CAP_TABLE)) throw new Error("rejected: the cap area is exact only for the listed special angles; " + key2 + " pi is not one of them");
    var A = ratStr(CAP_TABLE[key2]);
    var num3 = Math.PI * Number(A);
    return { result: "cap area = " + piStr(A), steps: ["cap area = 2 pi (1 - cos theta)", "exact value from the special-angle table"], check: "spherical cap area", numeric: num3, altA: num3, altB: 2 * Math.PI * (1 - Math.cos(Math.PI * Number(t2))), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "excess") {
    var a = intVal(inp, "a", "angle A"), b = intVal(inp, "b", "angle B"), c = intVal(inp, "c", "angle C");
    if (a <= 0 || b <= 0 || c <= 0) throw new Error("rejected: the angles must be positive");
    var E = a + b + c - 180;
    if (E <= 0) throw new Error("rejected: the angles sum to 180 degrees or less; a spherical triangle needs an angle sum above 180 degrees");
    return { result: "excess = " + E + " degrees", steps: ["excess = A + B + C - 180 degrees"], check: "spherical excess in degrees", numeric: E, altA: E, altB: a + b + c - 180, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown spherical geometry kind");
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
    development_classification: "BUILT", provenance: "assistant-built", last_verified: "2026-12-04",
    input: input, result: solved.result, steps: solved.steps, verification: solved.check,
    error_bound: bound, error_bound_method: method, error_bound_note: note,
    independent_verification_agrees: verified ? verified.agree : true,
    parsed_formula: parsed, output: solved.result };
}
function runTests() {
  var tests = [{"input": {"kind": "distance", "lat1": 0, "lon1": 0, "lat2": 0, "lon2": 60}, "expected": "great-circle distance = pi/3"}, {"input": {"kind": "haversine", "tNum": 1, "tDen": 3}, "expected": "haversine = 1/4"}, {"input": {"kind": "cap", "tNum": 1, "tDen": 3}, "expected": "cap area = pi"}, {"input": {"kind": "excess", "a": 90, "b": 90, "c": 90}, "expected": "excess = 90 degrees"}, {"input": {"kind": "distance", "lat1": 0, "lon1": 0, "lat2": 0, "lon2": 180}, "expected": "great-circle distance = pi"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "distance", "lat1": 30, "lon1": 0, "lat2": 0, "lon2": 60}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
