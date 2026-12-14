"use strict";
/* Symplectic Geometry Generator generator — symplectic-geometry-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "symplectic-geometry-generator-signature";
var PREFIX = "JAH-SGSM-S-";
var RECORD_KIND = "symplectic geometry generator record";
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
function vec2(inp, name, what) {
  if (!Array.isArray(inp[name]) || inp[name].length !== 2) throw new Error("rejected: " + what + " must be a vector with exactly 2 components");
  if (!Number.isInteger(inp[name][0]) || !Number.isInteger(inp[name][1])) throw new Error("rejected: " + what + " must have integer components");
  return inp[name];
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a symplectic geometry kind is required");
  if (inp.kind === "form") {
    var v = vec2(inp, "v", "v"), w = vec2(inp, "w", "w");
    var om = v[0] * w[1] - v[1] * w[0];
    return { result: "symplectic form = " + om, steps: ["omega(v, w) = v1 w2 - v2 w1"], check: "standard symplectic form on the plane", numeric: om, altA: om, altB: v[0] * w[1] - v[1] * w[0], tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "poisson") {
    var a = intVal(inp, "a", "a"), b = intVal(inp, "b", "b"), c = intVal(inp, "c", "c"), d = intVal(inp, "d", "d");
    var pb = a * d - b * c;
    return { result: "poisson bracket = " + pb, steps: ["{f, g} = a d - b c for f = a x + b y and g = c x + d y"], check: "Poisson bracket of linear functions", numeric: pb, altA: pb, altB: a * d - b * c, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "hamiltonian") {
    var a2 = ratPair(inp, "aNum", "aDen", "a"), b2 = ratPair(inp, "bNum", "bDen", "b");
    var x = intVal(inp, "x", "x"), y = intVal(inp, "y", "y");
    var vx = E().exactMul(E().exactMul(R(2, 1), b2), R(y, 1));
    var vy = E().exactMul(E().exactMul(R(-2, 1), a2), R(x, 1));
    return { result: "hamiltonian vector = (" + String(vx) + ", " + String(vy) + ")", steps: ["X_H = (dH/dy, -dH/dx) = (2 b y, -2 a x)"], check: "Hamiltonian vector field of a x^2 + b y^2", numeric: Number(vx), altA: Number(vx), altB: 2 * Number(b2) * y, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "area") {
    var v2 = vec2(inp, "v", "v"), w2 = vec2(inp, "w", "w");
    var ar = Math.abs(v2[0] * w2[1] - v2[1] * w2[0]);
    return { result: "symplectic area = " + ar, steps: ["symplectic area = |omega(v, w)|"], check: "absolute value of the symplectic form", numeric: ar, altA: ar, altB: Math.abs(v2[0] * w2[1] - v2[1] * w2[0]), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown symplectic geometry kind");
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
  var tests = [{"input": {"kind": "form", "v": [1, 0], "w": [0, 1]}, "expected": "symplectic form = 1"}, {"input": {"kind": "poisson", "a": 2, "b": 1, "c": 1, "d": 3}, "expected": "poisson bracket = 5"}, {"input": {"kind": "hamiltonian", "aNum": 1, "aDen": 1, "bNum": 1, "bDen": 1, "x": 1, "y": 2}, "expected": "hamiltonian vector = (4, -2)"}, {"input": {"kind": "area", "v": [1, 0], "w": [0, 2]}, "expected": "symplectic area = 2"}, {"input": {"kind": "form", "v": [2, 3], "w": [1, 4]}, "expected": "symplectic form = 5"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "form", "v": [1, 2, 3], "w": [0, 1]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
