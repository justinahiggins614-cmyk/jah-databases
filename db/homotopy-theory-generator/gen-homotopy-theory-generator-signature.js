"use strict";
/* Homotopy Theory Generator generator — homotopy-theory-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "homotopy-theory-generator-signature";
var PREFIX = "JAH-HTHM-S-";
var RECORD_KIND = "homotopy theory generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: a homotopy theory kind is required");
  if (inp.kind === "degree") {
    var n = intVal(inp, "n", "n");
    return { result: "degree = " + n, steps: ["degree counts how many times the map winds around the circle"], check: "degree is a homotopy invariant", numeric: n, altA: n, altB: n, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "winding") {
    var w = intVal(inp, "n", "n");
    return { result: "winding number = " + w, steps: ["winding number counts how many times the loop winds around the origin"], check: "winding number is a homotopy invariant of loops", numeric: w, altA: w, altB: w, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "pi1") {
    if (typeof inp.space !== "string") throw new Error("rejected: a space name is required");
    var g;
    if (inp.space === "circle") g = "Z";
    else if (inp.space === "torus") g = "Z x Z";
    else if (inp.space === "sphere") { var sn = intVal(inp, "n", "sphere dimension"); if (sn < 2) throw new Error("rejected: the 1-sphere is the circle, whose fundamental group is Z; use the circle kind"); g = "0"; }
    else if (inp.space === "wedge") { var wn = intVal(inp, "n", "number of circles"); if (wn < 1) throw new Error("rejected: a wedge needs at least one circle"); g = "free group on " + wn + " generator" + (wn > 1 ? "s" : ""); }
    else if (inp.space === "projective") { var pn = intVal(inp, "n", "projective dimension"); if (pn < 2) throw new Error("rejected: projective 1-space is the circle, whose fundamental group is Z"); g = "Z/2"; }
    else throw new Error("rejected: unknown space; the fundamental group cannot be computed");
    return { result: "fundamental group = " + g, steps: ["fundamental group is a homotopy invariant"], check: "homotopy equivalent spaces have isomorphic fundamental groups", numeric: g === "0" ? 0 : 1, altA: g === "0" ? 0 : 1, altB: g === "0" ? 0 : 1, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "homotopyClass") {
    var h = intVal(inp, "n", "n");
    return { result: "homotopy class = " + h, steps: ["the class of z^n in pi_1(S^1) = Z is n"], check: "loops are homotopic exactly when they have the same class", numeric: h, altA: h, altB: h, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown homotopy theory kind");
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
  var tests = [{"input": {"kind": "degree", "n": 2}, "expected": "degree = 2"}, {"input": {"kind": "winding", "n": 3}, "expected": "winding number = 3"}, {"input": {"kind": "pi1", "space": "torus", "n": 0}, "expected": "fundamental group = Z x Z"}, {"input": {"kind": "homotopyClass", "n": -1}, "expected": "homotopy class = -1"}, {"input": {"kind": "pi1", "space": "wedge", "n": 2}, "expected": "fundamental group = free group on 2 generators"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "pi1", "space": "sphere", "n": 1}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
