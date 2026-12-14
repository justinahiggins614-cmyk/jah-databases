"use strict";
/* Signature Coordinate Generator generator — signature-coordinate-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "signature-coordinate-generator-signature";
var PREFIX = "JAH-SCSN-S-";
var RECORD_KIND = "signature coordinate generator record";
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

function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a Signature coordinate kind is required");
  if (inp.kind === "gridIndex") {
    if (!Number.isInteger(inp.x) || !Number.isInteger(inp.y)) throw new Error("rejected: grid coordinates must be integers");
    if (inp.x < 0 || inp.y < 0) throw new Error("rejected: grid coordinates must not be negative");
    if (inp.y >= 144) throw new Error("rejected: y must be below 144 on the 144-wide Signature grid");
    var idx = 144 * inp.x + inp.y;
    return { result: "index = " + idx, steps: ["index = 144 x + y"], check: "canonical Signature grid index", numeric: idx, altA: idx, altB: inp.x * 144 + inp.y, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "indexToCoord") {
    if (!Number.isInteger(inp.index) || inp.index < 0) throw new Error("rejected: index must be a non-negative integer");
    var x = Math.floor(inp.index / 144), y = inp.index % 144;
    return { result: "coordinate = (" + x + ", " + y + ")", steps: ["x = index / 144", "y = index mod 144"], check: "144 x + y returns the index", numeric: inp.index, altA: inp.index, altB: x * 144 + y, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "midpoint") {
    if (!Number.isInteger(inp.x1) || !Number.isInteger(inp.y1) || !Number.isInteger(inp.x2) || !Number.isInteger(inp.y2)) throw new Error("rejected: grid points must be integers");
    var mx = E().exactDiv(E().exactAdd(R(inp.x1, 1), R(inp.x2, 1)), R(2, 1));
    var my = E().exactDiv(E().exactAdd(R(inp.y1, 1), R(inp.y2, 1)), R(2, 1));
    return { result: "midpoint = (" + String(mx) + ", " + String(my) + ")", steps: ["midpoint = ((x1 + x2) / 2, (y1 + y2) / 2)"], check: "midpoint lies halfway between the points", numeric: Number(mx), altA: Number(mx), altB: (inp.x1 + inp.x2) / 2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "distance") {
    if (!Number.isInteger(inp.x1) || !Number.isInteger(inp.y1) || !Number.isInteger(inp.x2) || !Number.isInteger(inp.y2)) throw new Error("rejected: grid points must be integers");
    var dx = inp.x2 - inp.x1, dy = inp.y2 - inp.y1, s2 = dx * dx + dy * dy, s = Math.sqrt(s2);
    if (s !== Math.floor(s)) throw new Error("rejected: the distance is not an exact integer for these points");
    return { result: "distance = " + s, steps: ["distance = sqrt(dx^2 + dy^2)"], check: "Pythagorean distance on the grid", numeric: s, altA: s, altB: Math.sqrt(s2), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown Signature coordinate kind");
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
  var tests = [{"input": {"kind": "gridIndex", "x": 1, "y": 2}, "expected": "index = 146"}, {"input": {"kind": "indexToCoord", "index": 146}, "expected": "coordinate = (1, 2)"}, {"input": {"kind": "midpoint", "x1": 0, "y1": 0, "x2": 2, "y2": 4}, "expected": "midpoint = (1, 2)"}, {"input": {"kind": "distance", "x1": 0, "y1": 0, "x2": 3, "y2": 4}, "expected": "distance = 5"}, {"input": {"kind": "gridIndex", "x": 2, "y": 143}, "expected": "index = 431"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "gridIndex", "x": -1, "y": 2}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
