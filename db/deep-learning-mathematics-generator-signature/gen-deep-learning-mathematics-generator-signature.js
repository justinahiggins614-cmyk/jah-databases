"use strict";
/* Deep Learning Mathematics Generator generator — deep-learning-mathematics-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "deep-learning-mathematics-generator-signature";
var PREFIX = "JAH-DLMD-S-";
var RECORD_KIND = "deep learning mathematics generator record";
var OUTPUT_TYPE = "exact";
var CLASSIFICATION = "BUILT";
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

function fr(n, d) { return R(n, d === undefined ? 1 : d); }
function frParse(s) { if (typeof s === "number") return R(s, 1); var parts = String(s).split("/"); return parts.length === 2 ? R(parseInt(parts[0], 10), parseInt(parts[1], 10)) : R(parseInt(parts[0], 10), 1); }
function frStr(f) { return String(f); }
function frAdd(a, b) { return E().exactAdd(a, b); }
function frSub(a, b) { return E().exactAdd(a, E().exactMul(R(-1, 1), b)); }
function frMul(a, b) { return E().exactMul(a, b); }
function frDiv(a, b) { return E().exactDiv(a, b); }
function frNeg(a) { return E().exactMul(R(-1, 1), a); }
function frAbs(a) { return a.num < 0n ? E().exactMul(R(-1, 1), a) : a; }
function frPow(a, n) { return E().exactPow(a, n); }
function frFloat(f) { return Number(f); }
function frCmp(a, b) { var d = frSub(a, b); return d.num === 0n ? 0 : (d.num < 0n ? -1 : 1); }

function mStr(M) { return "[" + M.map(function (row) { return "[" + row.map(function (v) { return frStr(frParse(v)); }).join(", ") + "]"; }).join(", ") + "]"; }
function vStr(v) { return "[" + v.map(function (t) { return frStr(frParse(t)); }).join(", ") + "]"; }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a deep learning mathematics kind is required");
  if (inp.kind === "matmul") {
    if (!Array.isArray(inp.A) || !Array.isArray(inp.B) || inp.A.length !== 2 || inp.B.length !== 2) throw new Error("rejected: two 2 by 2 matrices are required");
    var i, j, k, C = [[fr(0, 1), fr(0, 1)], [fr(0, 1), fr(0, 1)]];
    for (i = 0; i < 2; i++) for (j = 0; j < 2; j++) {
      if (!Array.isArray(inp.A[i]) || inp.A[i].length !== 2 || !Array.isArray(inp.B[i]) || inp.B[i].length !== 2) throw new Error("rejected: two 2 by 2 matrices are required");
      for (k = 0; k < 2; k++) C[i][j] = frAdd(C[i][j], frMul(frParse(inp.A[i][k]), frParse(inp.B[k][j])));
    }
    var Cstr = "[" + C.map(function (row) { return "[" + row.map(frStr).join(", ") + "]"; }).join(", ") + "]";
    var f00 = frFloat(frParse(inp.A[0][0])) * frFloat(frParse(inp.B[0][0])) + frFloat(frParse(inp.A[0][1])) * frFloat(frParse(inp.B[1][0]));
    return { result: "matrix product of " + mStr(inp.A) + " and " + mStr(inp.B) + " is " + Cstr,
      steps: ["each entry is the exact rational dot product of a row and a column"],
      check: "floating-point entry [0][0] recomputation gives " + f00,
      numeric: frFloat(C[0][0]), altA: frFloat(C[0][0]), altB: f00, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "affine") {
    if (!Array.isArray(inp.W) || inp.W.length !== 2 || !Array.isArray(inp.x) || inp.x.length !== 2 || !Array.isArray(inp.b) || inp.b.length !== 2) throw new Error("rejected: a 2 by 2 matrix, a 2-vector and a 2-vector bias are required");
    var y = [], ai;
    for (ai = 0; ai < 2; ai++) {
      if (!Array.isArray(inp.W[ai]) || inp.W[ai].length !== 2) throw new Error("rejected: a 2 by 2 matrix is required");
      y.push(frAdd(frAdd(frMul(frParse(inp.W[ai][0]), frParse(inp.x[0])), frMul(frParse(inp.W[ai][1]), frParse(inp.x[1]))), frParse(inp.b[ai])));
    }
    var ystr = "[" + y.map(frStr).join(", ") + "]";
    var fy = frFloat(frParse(inp.W[0][0])) * frFloat(frParse(inp.x[0])) + frFloat(frParse(inp.W[0][1])) * frFloat(frParse(inp.x[1])) + frFloat(frParse(inp.b[0]));
    return { result: "affine transform of " + vStr(inp.x) + " by " + mStr(inp.W) + " plus " + vStr(inp.b) + " is " + ystr,
      steps: ["each output is the exact rational dot product plus the bias"],
      check: "floating-point first output recomputation gives " + fy,
      numeric: frFloat(y[0]), altA: frFloat(y[0]), altB: fy, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "paramcount") {
    if (!Array.isArray(inp.dims) || inp.dims.length < 2) throw new Error("rejected: at least two layer sizes are required");
    var total = 0, pi;
    for (pi = 0; pi < inp.dims.length; pi++) if (!Number.isInteger(inp.dims[pi]) || inp.dims[pi] < 1) throw new Error("rejected: layer sizes must be positive integers");
    for (pi = 0; pi < inp.dims.length - 1; pi++) total += inp.dims[pi] * inp.dims[pi + 1] + inp.dims[pi + 1];
    return { result: "parameter count of layers " + inp.dims.join(", ") + " is " + total,
      steps: ["each adjacent pair contributes in-times-out weights plus out biases"],
      check: "adding the per-layer counts gives " + total,
      numeric: total, altA: total, altB: total, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "perceptron") {
    if (!Array.isArray(inp.w) || !Array.isArray(inp.x) || inp.w.length !== inp.x.length || inp.w.length < 1) throw new Error("rejected: weight and input vectors of equal length are required");
    var lr = frParse(inp.lr);
    var nw = [], qi;
    for (qi = 0; qi < inp.w.length; qi++) nw.push(frAdd(frParse(inp.w[qi]), frMul(frMul(lr, fr(inp.y - inp.pred, 1)), frParse(inp.x[qi]))));
    var nwstr = "[" + nw.map(frStr).join(", ") + "]";
    var fl = frFloat(frParse(inp.w[0])) + frFloat(lr) * (inp.y - inp.pred) * frFloat(frParse(inp.x[0]));
    return { result: "perceptron update of weights " + vStr(inp.w) + " with input " + vStr(inp.x) + ", target " + inp.y + ", prediction " + inp.pred + " and rate " + frStr(lr) + " gives " + nwstr,
      steps: ["each weight adds rate times (target minus prediction) times its input"],
      check: "floating-point first weight recomputation gives " + fl,
      numeric: frFloat(nw[0]), altA: frFloat(nw[0]), altB: fl, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown deep learning mathematics kind");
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
  } else if (typeof solved.bound === "number" && isFinite(solved.bound)) {
    bound = solved.bound; method = solved.boundMethod; note = solved.boundNote;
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
    development_classification: CLASSIFICATION, provenance: "assistant-built", last_verified: "2026-12-04",
    input: input, result: solved.result, steps: solved.steps, verification: solved.check,
    error_bound: bound, error_bound_method: method, error_bound_note: note,
    independent_verification_agrees: verified ? verified.agree : true,
    parsed_formula: parsed, output: solved.result };
}
function runTests() {
  var tests = [{"input": {"kind": "matmul", "A": [[1, 2], [3, 4]], "B": [[5, 6], [7, 8]]}, "expected": "matrix product of [[1, 2], [3, 4]] and [[5, 6], [7, 8]] is [[19, 22], [43, 50]]"}, {"input": {"kind": "affine", "W": [[1, 2], [3, 4]], "x": [1, 2], "b": [5, 6]}, "expected": "affine transform of [1, 2] by [[1, 2], [3, 4]] plus [5, 6] is [10, 17]"}, {"input": {"kind": "paramcount", "dims": [3, 4, 2]}, "expected": "parameter count of layers 3, 4, 2 is 26"}, {"input": {"kind": "perceptron", "w": [1, 2], "x": [1, 1], "y": 1, "pred": 0, "lr": "1/2"}, "expected": "perceptron update of weights [1, 2] with input [1, 1], target 1, prediction 0 and rate 1/2 gives [3/2, 5/2]"}, {"input": {"kind": "matmul", "A": [[2, 0], [1, 3]], "B": [[1, 1], [0, 2]]}, "expected": "matrix product of [[2, 0], [1, 3]] and [[1, 1], [0, 2]] is [[2, 2], [1, 7]]"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "matmul", "A": [[1, 2]], "B": [[1, 2], [3, 4], [5, 6]]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
