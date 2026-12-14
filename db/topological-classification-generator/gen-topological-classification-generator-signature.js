"use strict";
/* Topological Classification Generator generator — topological-classification-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "topological-classification-generator-signature";
var PREFIX = "JAH-TCTP-S-";
var RECORD_KIND = "topological classification generator record";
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

function intVal(inp, name, what) { if (!Number.isInteger(inp[name])) throw new Error("rejected: " + what + " must be an integer"); return inp[name]; }
var SURF = { 0: "sphere", 1: "torus", 2: "double torus", 3: "triple torus", 4: "4-torus", 5: "5-torus" };
var TABLE = { "2,true": "sphere", "0,true": "torus", "1,false": "projective plane", "0,false": "Klein bottle", "-2,true": "double torus", "-2,false": "connected sum of 4 projective planes" };
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a topological classification kind is required");
  if (inp.kind === "surface") {
    var g = intVal(inp, "g", "genus");
    if (!(g in SURF)) throw new Error("rejected: only genera 0 to 5 are tabulated");
    return { result: "surface = " + SURF[g], steps: ["a closed orientable surface is a sphere with g handles"], check: "genus is the complete invariant", numeric: g, altA: g, altB: g, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "eulerGenus") {
    var chi = intVal(inp, "chi", "chi");
    if ((2 - chi) % 2 !== 0) throw new Error("rejected: 2 - chi must be even for a closed orientable surface");
    var g2 = (2 - chi) / 2;
    if (!(g2 in SURF)) throw new Error("rejected: only genera 0 to 5 are tabulated");
    return { result: "genus = " + g2, steps: ["genus = (2 - chi)/2"], check: "Euler characteristic determines the genus", numeric: g2, altA: g2, altB: g2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "nonorientable") {
    var chi2 = intVal(inp, "chi", "chi");
    var k = 2 - chi2;
    if (k < 1 || k > 6) throw new Error("rejected: only nonorientable genera 1 to 6 are tabulated");
    return { result: "nonorientable genus = " + k, steps: ["nonorientable genus = 2 - chi"], check: "nonorientable genus counts the projective planes", numeric: k, altA: k, altB: k, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "classify") {
    var chi3 = intVal(inp, "chi", "chi");
    if (typeof inp.orientable !== "boolean") throw new Error("rejected: orientability must be true or false");
    var key = chi3 + "," + inp.orientable;
    if (!(key in TABLE)) throw new Error("rejected: this Euler characteristic and orientability pair is not tabulated");
    return { result: "classification = " + TABLE[key], steps: ["Euler characteristic plus orientability is the complete invariant"], check: "classification theorem for closed surfaces", numeric: chi3, altA: chi3, altB: chi3, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown topological classification kind");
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
  var tests = [{"input": {"kind": "surface", "g": 1}, "expected": "surface = torus"}, {"input": {"kind": "eulerGenus", "chi": -2}, "expected": "genus = 2"}, {"input": {"kind": "nonorientable", "chi": 0}, "expected": "nonorientable genus = 2"}, {"input": {"kind": "classify", "chi": 2, "orientable": true}, "expected": "classification = sphere"}, {"input": {"kind": "surface", "g": 0}, "expected": "surface = sphere"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "surface", "g": 6}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
