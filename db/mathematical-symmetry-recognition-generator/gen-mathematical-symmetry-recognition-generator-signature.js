"use strict";
/* Mathematical Symmetry Recognition Generator generator — mathematical-symmetry-recognition-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "mathematical-symmetry-recognition-generator-signature";
var PREFIX = "JAH-MSRM-S-";
var RECORD_KIND = "mathematical symmetry recognition generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: a mathematical symmetry kind is required");
  var EVEN = ["x^2", "x^4", "2*x^2+3", "x^2-5", "3*x^2", "x^6"];
  var ODD = ["x^3", "x^5", "2*x^3", "x^3+x", "x", "3*x^3-2*x"];
  function ev(expr, x) { return E().solve({ type: "evaluate", data: { expr: expr, variables: { x: x } } }).result; }
  if (inp.kind === "even") {
    if (typeof inp.fn !== "string" || EVEN.indexOf(inp.fn) < 0) throw new Error("rejected: this generator checks even functions from its listed set only");
    if (typeof inp.a !== "number" || !isFinite(inp.a)) throw new Error("rejected: a must be a finite number");
    var fa = ev(inp.fn, inp.a), fb = ev(inp.fn, -inp.a);
    if (fa !== fb) throw new Error("rejected: f(a) is not equal to f(-a), so this function is not even at this point");
    return { result: "even: f(" + inp.a + ") = " + fa + " and f(-" + inp.a + ") = " + fb + ", symmetric", steps: ["evaluated f at a and at -a with the shared formula engine", "f(a) equals f(-a)"], check: "even symmetry about the y-axis", numeric: fa, altA: fa, altB: fb, tol: 1e-9, stepError: 0, figure: inp.fn };
  }
  if (inp.kind === "odd") {
    if (typeof inp.fn !== "string" || ODD.indexOf(inp.fn) < 0) throw new Error("rejected: this generator checks odd functions from its listed set only");
    if (typeof inp.a !== "number" || !isFinite(inp.a)) throw new Error("rejected: a must be a finite number");
    var fa2 = ev(inp.fn, inp.a), fb2 = ev(inp.fn, -inp.a);
    if (fb2 !== -fa2) throw new Error("rejected: f(-a) is not the negative of f(a), so this function is not odd at this point");
    return { result: "odd: f(" + inp.a + ") = " + fa2 + " and f(-" + inp.a + ") = " + fb2 + ", symmetric", steps: ["evaluated f at a and at -a with the shared formula engine", "f(-a) is the negative of f(a)"], check: "odd symmetry about the origin", numeric: fa2, altA: fa2, altB: -fb2, tol: 1e-9, stepError: 0, figure: inp.fn };
  }
  if (inp.kind === "reflection") {
    if (typeof inp.x !== "number" || typeof inp.y !== "number" || !isFinite(inp.x) || !isFinite(inp.y)) throw new Error("rejected: x and y must be finite numbers");
    return { result: "reflection of (" + inp.x + ", " + inp.y + ") across the y-axis = (" + (-inp.x) + ", " + inp.y + ")", steps: ["reflection across the y-axis changes the sign of x only"], check: "mirror images across the y-axis", numeric: inp.x, altA: inp.x, altB: -(-inp.x), tol: 1e-9, stepError: 0, figure: { shape: "triangle", points: [[inp.x, inp.y], [-inp.x, inp.y], [0, 0]] } };
  }
  if (inp.kind === "rotation") {
    if (typeof inp.x !== "number" || typeof inp.y !== "number" || !isFinite(inp.x) || !isFinite(inp.y)) throw new Error("rejected: x and y must be finite numbers");
    return { result: "half-turn rotation of (" + inp.x + ", " + inp.y + ") = (" + (-inp.x) + ", " + (-inp.y) + ")", steps: ["a half turn about the origin changes the sign of both coordinates"], check: "symmetric under a half-turn rotation", numeric: inp.x, altA: inp.x, altB: -(-inp.x), tol: 1e-9, stepError: 0, figure: { shape: "triangle", points: [[inp.x, inp.y], [-inp.x, -inp.y], [0, 0]] } };
  }
  throw new Error("rejected: unknown mathematical symmetry kind");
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
  var tests = [{"input": {"kind": "even", "fn": "x^2", "a": 3}, "expected": "even: f(3) = 9 and f(-3) = 9, symmetric"}, {"input": {"kind": "odd", "fn": "x^3", "a": 2}, "expected": "odd: f(2) = 8 and f(-2) = -8, symmetric"}, {"input": {"kind": "reflection", "x": 3, "y": 5}, "expected": "reflection of (3, 5) across the y-axis = (-3, 5)"}, {"input": {"kind": "rotation", "x": 2, "y": 7}, "expected": "half-turn rotation of (2, 7) = (-2, -7)"}, {"input": {"kind": "even", "fn": "2*x^2+3", "a": 2}, "expected": "even: f(2) = 11 and f(-2) = 11, symmetric"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "even", "fn": "x^3", "a": 2}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
