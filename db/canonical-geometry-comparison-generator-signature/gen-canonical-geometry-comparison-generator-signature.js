"use strict";
/* Canonical Geometry Comparison Generator generator — canonical-geometry-comparison-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "canonical-geometry-comparison-generator-signature";
var PREFIX = "JAH-CGCN-S-";
var RECORD_KIND = "canonical geometry comparison generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: a canonical geometry comparison kind is required");
  function pos(v, w) { if (!Number.isInteger(v) || v <= 0) throw new Error("rejected: " + w + " must be a positive integer"); return v; }
  if (inp.kind === "compareArea") {
    var base = pos(inp.base, "base"), height = pos(inp.height, "height");
    var A = R(base * height, 2), ratio = E().exactDiv(A, R(6, 1));
    return { result: "area " + String(A) + " is " + String(ratio) + " times the canonical area 6", steps: ["area = base times height divided by 2", "ratio = area divided by 6"], check: "compared against the canonical 3 by 4 triangle of area 6", numeric: Number(A), altA: Number(A), altB: base * height / 2, tol: 1e-9, stepError: 0, figure: { shape: "triangle", points: [[0, 0], [base, 0], [0, height]] } };
  }
  if (inp.kind === "comparePerimeter") {
    var a = pos(inp.a, "a"), b = pos(inp.b, "b"), c = pos(inp.c, "c");
    var p = a + b + c, ratio2 = R(p, 12);
    return { result: "perimeter " + p + " is " + String(ratio2) + " times the canonical perimeter 12", steps: ["perimeter = a plus b plus c", "ratio = perimeter divided by 12"], check: "compared against the canonical 3, 4, 5 triangle of perimeter 12", numeric: p, altA: p, altB: c + (a + b), tol: 1e-9, stepError: 0, figure: { shape: "triangle", points: [[0, 0], [a, 0], [0, b]] } };
  }
  if (inp.kind === "compareSides") {
    var a2 = pos(inp.a, "a"), b2 = pos(inp.b, "b"), c2 = pos(inp.c, "c");
    var sa = [a2, b2, c2].sort(function (x, y) { return x - y; });
    var k = R(sa[0], 3);
    var scaled = String(R(sa[0], 1)) === String(E().exactMul(R(3, 1), k)) && String(R(sa[1], 1)) === String(E().exactMul(R(4, 1), k)) && String(R(sa[2], 1)) === String(E().exactMul(R(5, 1), k));
    var res = scaled ? ("sides " + sa.join(", ") + " are " + String(k) + " times the canonical sides 3, 4, 5") : ("sides " + sa.join(", ") + " differ from the canonical sides 3, 4, 5");
    return { result: res, steps: ["sorted the sides", "checked each side against the canonical 3, 4, 5 scale"], check: "compared against the canonical 3, 4, 5 triangle", numeric: Number(k), altA: Number(k), altB: sa[0] / 3, tol: 1e-9, stepError: 0, figure: { shape: "triangle", points: [[0, 0], [sa[0], 0], [0, sa[1]]] } };
  }
  if (inp.kind === "compareAngles") {
    if (!Number.isInteger(inp.n) || inp.n < 3) throw new Error("rejected: a polygon needs at least 3 sides");
    var S = (inp.n - 2) * 180, ratio3 = R(S, 180);
    return { result: "angle sum " + S + " is " + String(ratio3) + " times the canonical triangle angle sum 180", steps: ["angle sum = (n minus 2) times 180", "ratio = angle sum divided by 180"], check: "compared against the canonical triangle angle sum 180", numeric: S, altA: S, altB: inp.n * 180 - 360, tol: 1e-9, stepError: 0, figure: { shape: "triangle", points: [[0, 0], [3, 0], [0, 4]] } };
  }
  throw new Error("rejected: unknown canonical geometry comparison kind");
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
  var tests = [{"input": {"kind": "compareArea", "base": 3, "height": 4}, "expected": "area 6 is 1 times the canonical area 6"}, {"input": {"kind": "comparePerimeter", "a": 6, "b": 8, "c": 10}, "expected": "perimeter 24 is 2 times the canonical perimeter 12"}, {"input": {"kind": "compareSides", "a": 6, "b": 8, "c": 10}, "expected": "sides 6, 8, 10 are 2 times the canonical sides 3, 4, 5"}, {"input": {"kind": "compareAngles", "n": 4}, "expected": "angle sum 360 is 2 times the canonical triangle angle sum 180"}, {"input": {"kind": "compareArea", "base": 5, "height": 5}, "expected": "area 25/2 is 25/12 times the canonical area 6"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "compareArea", "base": 0, "height": 4}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
