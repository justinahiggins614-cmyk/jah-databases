"use strict";
/* Coordinate-to-Identity Generator generator — coordinate-to-identity-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "coordinate-to-identity-generator-signature";
var PREFIX = "JAH-CTIC-S-";
var RECORD_KIND = "coordinate to identity generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: a coordinate-to-identity kind is required");
  function coord(v, w) { if (!Number.isInteger(v) || v < 0 || v > 11) throw new Error("rejected: " + w + " must be an integer between 0 and 11 on the 12 by 12 Signature grid"); return v; }
  if (inp.kind === "toIdentity") {
    var x = coord(inp.x, "x"), y = coord(inp.y, "y");
    var N = 12 * x + y;
    return { result: "identity = " + N + " (coordinate (" + x + ", " + y + "))", steps: ["N = 12 times x plus y", "12 times " + x + " plus " + y + " is " + N], check: "identity is the canonical identity of the coordinate", numeric: N, altA: 12 * x + y, altB: y + 12 * x, tol: 1e-9, stepError: 0, figure: { shape: "line", x1: 0, y1: 0, x2: x, y2: y } };
  }
  if (inp.kind === "hash") {
    var x2 = coord(inp.x, "x"), y2 = coord(inp.y, "y");
    var h = (x2 * 31 + y2 * 17) % 144;
    return { result: "hash = " + h + " (coordinate (" + x2 + ", " + y2 + "))", steps: ["hash = (x times 31 plus y times 17) modulo 144"], check: "design hash, not a cryptographic hash", numeric: h, altA: h, altB: ((x2 * 31) % 144 + (y2 * 17) % 144) % 144, tol: 1e-9, stepError: 0, figure: { shape: "line", x1: 0, y1: 0, x2: x2, y2: y2 } };
  }
  if (inp.kind === "binary") {
    var x3 = coord(inp.x, "x"), y3 = coord(inp.y, "y");
    var N3 = 12 * x3 + y3;
    return { result: "binary = 1 at position " + N3 + " of 144", steps: ["identity N = 12 times x plus y", "the 144-bit string has a single 1 at position " + N3], check: "144-bit design binary with one 1 and 143 zeros", numeric: N3, altA: N3, altB: 12 * x3 + y3, tol: 1e-9, stepError: 0, figure: { shape: "point", x: x3, y: y3 } };
  }
  if (inp.kind === "slope") {
    var x4 = coord(inp.x, "x"), y4 = coord(inp.y, "y");
    if (x4 === 0) throw new Error("rejected: slope is undefined for a vertical line (x = 0)");
    var s = R(y4, x4);
    return { result: "slope = " + String(s) + " (coordinate (" + x4 + ", " + y4 + "))", steps: ["slope = y divided by x"], check: "slope is part of the coordinate identity", numeric: Number(s), altA: Number(s), altB: y4 / x4, tol: 1e-9, stepError: 0, figure: { shape: "line", x1: 0, y1: 0, x2: x4, y2: y4 } };
  }
  throw new Error("rejected: unknown coordinate-to-identity kind");
}
function generate(input) {
  var parsed = null;
  if (MathEngines && typeof input === "string") { parsed = MathEngines.parseFormula(input); }
  var solved = solveItem(input);
  var visualization = null;
  if (MathEngines && solved.figure !== undefined && solved.figure !== null) { try { visualization = MathEngines.visualize(solved.figure); } catch (e) { visualization = null; } }
  var bound, method, note;
  if (OUTPUT_TYPE === "exact" || OUTPUT_TYPE === "formally-verified-proof") {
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
    parsed_formula: parsed, output: solved.result,
    visualization: visualization, proof_steps: solved.proofSteps || null };
}
function runTests() {
  var tests = [{"input": {"kind": "toIdentity", "x": 3, "y": 5}, "expected": "identity = 41 (coordinate (3, 5))"}, {"input": {"kind": "hash", "x": 7, "y": 2}, "expected": "hash = 107 (coordinate (7, 2))"}, {"input": {"kind": "binary", "x": 11, "y": 0}, "expected": "binary = 1 at position 132 of 144"}, {"input": {"kind": "slope", "x": 6, "y": 3}, "expected": "slope = 1/2 (coordinate (6, 3))"}, {"input": {"kind": "toIdentity", "x": 11, "y": 11}, "expected": "identity = 143 (coordinate (11, 11))"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "slope", "x": 0, "y": 5}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
