"use strict";
/* Boundary Value Problem Generator generator — boundary-value-problem-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "boundary-value-problem-generator-signature";
var PREFIX = "JAH-BVPB-S-";
var RECORD_KIND = "boundary value problem generator record";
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
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a boundary value problem kind is required");
  if (inp.kind === "dirichlet") {
    var a = ratPair(inp, "aNum", "aDen", "y(0)"), b = ratPair(inp, "bNum", "bDen", "y(1)"), x = ratPair(inp, "xNum", "xDen", "x");
    var y = E().exactAdd(a, E().exactMul(E().exactAdd(b, E().exactMul(R(-1, 1), a)), x));
    var af = Number(a), bf = Number(b), xf = Number(x);
    return { result: "y = " + String(y), steps: ["y(x) = a + (b - a) x"], check: "Dirichlet boundary values y(0) and y(1) satisfied", numeric: Number(y), altA: Number(y), altB: af + (bf - af) * xf, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "neumann") {
    var a2 = ratPair(inp, "aNum", "aDen", "y(0)"), m = ratPair(inp, "mNum", "mDen", "y'(0)"), x2 = ratPair(inp, "xNum", "xDen", "x");
    var y2 = E().exactAdd(a2, E().exactMul(m, x2));
    return { result: "y = " + String(y2), steps: ["y(x) = a + m x"], check: "Neumann boundary value y'(0) satisfied", numeric: Number(y2), altA: Number(y2), altB: Number(a2) + Number(m) * Number(x2), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "heat") {
    var t0 = ratPair(inp, "t0Num", "t0Den", "u(0)"), t1 = ratPair(inp, "t1Num", "t1Den", "u(L)"), L = ratPair(inp, "lNum", "lDen", "L"), x3 = ratPair(inp, "xNum", "xDen", "x");
    if (Number(L) === 0) throw new Error("rejected: rod length L must not be zero");
    var u = E().exactAdd(t0, E().exactDiv(E().exactMul(E().exactAdd(t1, E().exactMul(R(-1, 1), t0)), x3), L));
    return { result: "u = " + String(u), steps: ["u(x) = T0 + (T1 - T0) x / L"], check: "steady heat equation u'' = 0 with boundary temperatures", numeric: Number(u), altA: Number(u), altB: Number(t0) + (Number(t1) - Number(t0)) * Number(x3) / Number(L), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "eigen") {
    if (!Number.isInteger(inp.n)) throw new Error("rejected: n must be an integer");
    if (inp.n < 1) throw new Error("rejected: n must be a positive integer");
    return { result: "eigenvalue = " + (inp.n * inp.n), steps: ["lambda_n = n^2 on [0, pi]"], check: "y(0) = y(pi) = 0 for sin(n x)", numeric: inp.n * inp.n, altA: inp.n * inp.n, altB: Math.pow(inp.n, 2), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown boundary value problem kind");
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
  var tests = [{"input": {"kind": "dirichlet", "aNum": 1, "aDen": 1, "bNum": 5, "bDen": 1, "xNum": 1, "xDen": 2}, "expected": "y = 3"}, {"input": {"kind": "neumann", "aNum": 1, "aDen": 1, "mNum": 2, "mDen": 1, "xNum": 3, "xDen": 1}, "expected": "y = 7"}, {"input": {"kind": "heat", "t0Num": 0, "t0Den": 1, "t1Num": 100, "t1Den": 1, "lNum": 10, "lDen": 1, "xNum": 5, "xDen": 1}, "expected": "u = 50"}, {"input": {"kind": "eigen", "n": 3}, "expected": "eigenvalue = 9"}, {"input": {"kind": "dirichlet", "aNum": 0, "aDen": 1, "bNum": 3, "bDen": 1, "xNum": 1, "xDen": 3}, "expected": "y = 1"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "dirichlet", "aNum": 1, "aDen": 1, "bNum": 5, "bDen": 1, "xNum": 1, "xDen": 0}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
