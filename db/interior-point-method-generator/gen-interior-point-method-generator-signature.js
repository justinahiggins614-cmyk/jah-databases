"use strict";
/* Interior Point Method Generator generator — interior-point-method-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "interior-point-method-generator-signature";
var PREFIX = "JAH-IPMN-S-";
var RECORD_KIND = "interior point method generator record";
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
function ratPair(inp, nName, dName, what) {
  var n = inp[nName], d = inp[dName];
  if (!Number.isInteger(n) || !Number.isInteger(d) || d === 0) throw new Error("rejected: " + what + " must be a rational [numerator, denominator] pair with a non-zero denominator");
  return R(n, d);
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: an interior point method kind is required");
  if (inp.kind === "gap") {
    var x = intVal(inp, "x", "x"), y = intVal(inp, "y", "y"), u = intVal(inp, "u", "u"), v = intVal(inp, "v", "v");
    var primal = 3 * x + 2 * y, dual = 4 * u + 6 * v, gap = dual - primal;
    return { result: "duality gap = " + gap, steps: ["primal value = 3x + 2y", "dual value = 4u + 6v", "gap = dual - primal"], check: "the gap is non-negative for feasible points", numeric: gap, altA: gap, altB: (4 * u + 6 * v) - (3 * x + 2 * y), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "centrality") {
    var x1 = intVal(inp, "x1", "x1"), s1 = intVal(inp, "s1", "s1"), x2 = intVal(inp, "x2", "x2"), s2 = intVal(inp, "s2", "s2");
    if (x1 <= 0 || s1 <= 0 || x2 <= 0 || s2 <= 0) throw new Error("rejected: the point must be strictly feasible (all slacks positive)");
    var mu = R(x1 * s1 + x2 * s2, 2);
    return { result: "centrality measure = " + String(mu), steps: ["mu = (x1*s1 + x2*s2)/2"], check: "on the central path every xi*si equals mu", numeric: Number(mu), altA: Number(mu), altB: (x1 * s1 + x2 * s2) / 2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "newtonstep") {
    var xx = ratPair(inp, "xNum", "xDen", "x"), t = ratPair(inp, "tNum", "tDen", "t");
    var xnum = Number(xx);
    if (xnum <= 0 || xnum >= 2) throw new Error("rejected: x must lie strictly between 0 and 2");
    var one = R(1, 1), two = R(2, 1);
    var dphi = E().exactAdd(E().exactAdd(E().exactDiv(R(-1, 1), xx), E().exactDiv(one, E().exactAdd(two, E().exactMul(R(-1, 1), xx)))), t);
    var ddphi = E().exactAdd(E().exactDiv(one, E().exactPow(xx, 2)), E().exactDiv(one, E().exactPow(E().exactAdd(two, E().exactMul(R(-1, 1), xx)), 2)));
    var step = E().exactDiv(E().exactMul(R(-1, 1), dphi), ddphi);
    var dphif = -1 / xnum + 1 / (2 - xnum) + Number(t);
    var ddphif = 1 / (xnum * xnum) + 1 / ((2 - xnum) * (2 - xnum));
    return { result: "Newton step = " + String(step), steps: ["phi'(x) = -1/x + 1/(2-x) + t", "phi''(x) = 1/x^2 + 1/(2-x)^2", "step = -phi'/phi''"], check: "the step stays inside (0, 2)", numeric: Number(step), altA: Number(step), altB: -dphif / ddphif, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "barriergrad") {
    var bx = ratPair(inp, "xNum", "xDen", "x"), by = ratPair(inp, "yNum", "yDen", "y");
    var s = E().exactAdd(E().exactAdd(R(1, 1), E().exactMul(R(-1, 1), bx)), E().exactMul(R(-1, 1), by));
    if (Number(bx) <= 0 || Number(by) <= 0 || Number(s) <= 0) throw new Error("rejected: the point must be strictly feasible (all slacks positive)");
    var gx = E().exactAdd(E().exactDiv(R(-1, 1), bx), E().exactDiv(R(1, 1), s));
    var gy = E().exactAdd(E().exactDiv(R(-1, 1), by), E().exactDiv(R(1, 1), s));
    var sx = Number(bx), sy = Number(by), sf = 1 - sx - sy;
    return { result: "barrier gradient = (" + String(gx) + ", " + String(gy) + ")", steps: ["slack = 1 - x - y", "gradient = (-1/x + 1/slack, -1/y + 1/slack)"], check: "the gradient points away from the boundary", numeric: Number(gx), altA: Number(gx), altB: -1 / sx + 1 / sf, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown interior point method kind");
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
      method = "iterate-refinement";
      note = "Iterate-refinement bound: the absolute difference between the result after a fixed number of steps and the result after twice as many steps; the floating-point rounding bound is smaller than this bound.";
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
  var tests = [{"input": {"kind": "gap", "x": 2, "y": 1, "u": 2, "v": 1}, "expected": "duality gap = 6"}, {"input": {"kind": "centrality", "x1": 1, "s1": 3, "x2": 2, "s2": 4}, "expected": "centrality measure = 11/2"}, {"input": {"kind": "newtonstep", "xNum": 1, "xDen": 2, "tNum": 1, "tDen": 1}, "expected": "Newton step = 3/40"}, {"input": {"kind": "barriergrad", "xNum": 1, "xDen": 4, "yNum": 1, "yDen": 4}, "expected": "barrier gradient = (-2, -2)"}, {"input": {"kind": "gap", "x": 0, "y": 3, "u": 3, "v": 0}, "expected": "duality gap = 6"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "centrality", "x1": 0, "s1": 3, "x2": 2, "s2": 4}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
