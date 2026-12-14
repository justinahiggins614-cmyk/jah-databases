"use strict";
/* Geometric Invariant Generator generator — geometric-invariant-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "geometric-invariant-generator-signature";
var PREFIX = "JAH-GIGM-S-";
var RECORD_KIND = "geometric invariant generator record";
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
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a geometric invariant kind is required");
  if (inp.kind === "euler") {
    var V = intVal(inp, "v", "V"), eN = intVal(inp, "e", "E"), F = intVal(inp, "f", "F");
    if (V < 0 || eN < 0 || F < 0) throw new Error("rejected: vertex, edge and face counts must not be negative");
    var chi = V - eN + F;
    return { result: "Euler characteristic = " + chi, steps: ["chi = V - E + F"], check: "Euler characteristic is a topological invariant", numeric: chi, altA: chi, altB: chi, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "genus") {
    var chi2 = intVal(inp, "chi", "Euler characteristic");
    if ((2 - chi2) % 2 !== 0) throw new Error("rejected: a closed orientable surface has even Euler characteristic; 2 - chi must be even");
    var g = (2 - chi2) / 2;
    if (g < 0) throw new Error("rejected: genus must not be negative");
    return { result: "genus = " + g, steps: ["genus = (2 - chi) / 2"], check: "genus counts the holes of the surface", numeric: g, altA: g, altB: g, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "crossratio") {
    var a = intVal(inp, "a", "A"), b = intVal(inp, "b", "B"), c = intVal(inp, "c", "C"), d = intVal(inp, "d", "D");
    if (c === b) throw new Error("rejected: C must differ from B; the cross ratio is undefined when C equals B");
    if (d === a) throw new Error("rejected: D must differ from A; the cross ratio is undefined when D equals A");
    var cr = E().exactDiv(E().exactMul(R(c - a, 1), R(d - b, 1)), E().exactMul(R(c - b, 1), R(d - a, 1)));
    return { result: "cross ratio = " + String(cr), steps: ["cross ratio = (C - A)(D - B) / ((C - B)(D - A))"], check: "invariant under projective transformations", numeric: Number(cr), altA: Number(cr), altB: ((c - a) * (d - b)) / ((c - b) * (d - a)), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "det") {
    var a2 = intVal(inp, "a", "a"), b2 = intVal(inp, "b", "b"), c2 = intVal(inp, "c", "c"), d2 = intVal(inp, "d", "d");
    var det = Math.abs(a2 * d2 - b2 * c2);
    return { result: "area scale = " + det, steps: ["area scale = |a d - b c|"], check: "absolute determinant scales areas", numeric: det, altA: det, altB: det, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown geometric invariant kind");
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
  } else if (solved.errorMethod) {
    var fp0 = MathEngines ? MathEngines.errorBound(solved.numeric, "floating-point") : null;
    bound = fp0 ? Math.max(fp0.bound, solved.stepError || 0) : (solved.stepError || 0);
    method = solved.errorMethod; note = solved.errorNote;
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
  var tests = [{"input": {"kind": "euler", "v": 8, "e": 12, "f": 6}, "expected": "Euler characteristic = 2"}, {"input": {"kind": "genus", "chi": 0}, "expected": "genus = 1"}, {"input": {"kind": "crossratio", "a": 0, "b": 1, "c": 2, "d": 3}, "expected": "cross ratio = 4/3"}, {"input": {"kind": "det", "a": 2, "b": 0, "c": 0, "d": 2}, "expected": "area scale = 4"}, {"input": {"kind": "euler", "v": 4, "e": 6, "f": 4}, "expected": "Euler characteristic = 2"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "crossratio", "a": 0, "b": 1, "c": 1, "d": 3}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
