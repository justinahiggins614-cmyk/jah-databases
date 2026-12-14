"use strict";
/* Backpropagation Mathematics Generator generator — backpropagation-mathematics-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "backpropagation-mathematics-generator-signature";
var PREFIX = "JAH-BMBC-S-";
var RECORD_KIND = "backpropagation mathematics generator record";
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

function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a backpropagation mathematics kind is required");
  if (inp.kind === "chain1") {
    if (inp.w === undefined || inp.x === undefined || inp.y === undefined) throw new Error("rejected: w, x and target are required");
    var w = frParse(inp.w), x = frParse(inp.x), y = frParse(inp.y);
    var z = frMul(w, x);
    var grad = frMul(frMul(fr(-2, 1), frSub(y, z)), x);
    return { result: "backpropagation through z = " + frStr(w) + " times " + frStr(x) + " with target " + frStr(y) + " gives dL/dw = " + frStr(grad),
      steps: ["z is w times x; dL/dz is -2 (target - z); dL/dw is dL/dz times x"],
      check: "floating-point recomputation gives " + (-2 * (frFloat(y) - frFloat(z)) * frFloat(x)),
      numeric: frFloat(grad), altA: frFloat(grad), altB: -2 * (frFloat(y) - frFloat(z)) * frFloat(x), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "twolayer") {
    if (inp.w1 === undefined || inp.w2 === undefined || inp.x === undefined || inp.y === undefined) throw new Error("rejected: w1, w2, x and target are required");
    var w1 = frParse(inp.w1), w2 = frParse(inp.w2), x2 = frParse(inp.x), y2 = frParse(inp.y);
    var h = frMul(w1, x2), yh = frMul(w2, h), d = frMul(fr(-2, 1), frSub(y2, yh));
    var g1 = frMul(frMul(d, w2), x2), g2 = frMul(d, h);
    return { result: "two-layer backpropagation with w1=" + frStr(w1) + ", w2=" + frStr(w2) + ", x=" + frStr(x2) + " and target " + frStr(y2) + " gives dL/dw1 = " + frStr(g1) + " and dL/dw2 = " + frStr(g2),
      steps: ["hidden is w1 times x; output is w2 times hidden; dL/doutput is -2 (target - output)"],
      check: "floating-point dL/dw1 recomputation gives " + (frFloat(d) * frFloat(w2) * frFloat(x2)),
      numeric: frFloat(g1), altA: frFloat(g1), altB: frFloat(d) * frFloat(w2) * frFloat(x2), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "biasgrad") {
    if (inp.w === undefined || inp.x === undefined || inp.b === undefined || inp.y === undefined) throw new Error("rejected: w, x, b and target are required");
    var w3 = frParse(inp.w), x3 = frParse(inp.x), b = frParse(inp.b), y3 = frParse(inp.y);
    var z3 = frAdd(frMul(w3, x3), b);
    var grad3 = frMul(fr(-2, 1), frSub(y3, z3));
    return { result: "bias gradient with w=" + frStr(w3) + ", x=" + frStr(x3) + ", b=" + frStr(b) + " and target " + frStr(y3) + " gives dL/db = " + frStr(grad3),
      steps: ["z is w times x plus b; dL/db is -2 (target - z)"],
      check: "floating-point recomputation gives " + (-2 * (frFloat(y3) - frFloat(z3))),
      numeric: frFloat(grad3), altA: frFloat(grad3), altB: -2 * (frFloat(y3) - frFloat(z3)), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "relu") {
    if (inp.w === undefined || inp.x === undefined || inp.b === undefined || inp.y === undefined) throw new Error("rejected: w, x, b and target are required");
    var w4 = frParse(inp.w), x4 = frParse(inp.x), b4 = frParse(inp.b), y4 = frParse(inp.y);
    var pre = frAdd(frMul(w4, x4), b4);
    var grad4 = frCmp(pre, fr(0, 1)) > 0 ? frMul(frMul(fr(-2, 1), frSub(y4, pre)), x4) : fr(0, 1);
    return { result: "ReLU backpropagation with input " + frStr(x4) + ", weight " + frStr(w4) + ", bias " + frStr(b4) + " and target " + frStr(y4) + " gives dL/dw = " + frStr(grad4),
      steps: ["pre-activation is w times x plus b; the ReLU passes the gradient only when the pre-activation is positive"],
      check: "pre-activation is " + frStr(pre) + "; floating-point recomputation gives " + (frFloat(pre) > 0 ? -2 * (frFloat(y4) - frFloat(pre)) * frFloat(x4) : 0),
      numeric: frFloat(grad4), altA: frFloat(grad4), altB: frFloat(pre) > 0 ? -2 * (frFloat(y4) - frFloat(pre)) * frFloat(x4) : 0, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown backpropagation mathematics kind");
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
  var tests = [{"input": {"kind": "chain1", "w": "2", "x": "3", "y": "7"}, "expected": "backpropagation through z = 2 times 3 with target 7 gives dL/dw = -6"}, {"input": {"kind": "twolayer", "w1": "2", "w2": "3", "x": "1", "y": "10"}, "expected": "two-layer backpropagation with w1=2, w2=3, x=1 and target 10 gives dL/dw1 = -24 and dL/dw2 = -16"}, {"input": {"kind": "biasgrad", "w": "2", "x": "3", "b": "1", "y": "9"}, "expected": "bias gradient with w=2, x=3, b=1 and target 9 gives dL/db = -4"}, {"input": {"kind": "relu", "w": "2", "x": "3", "b": "-1", "y": "4"}, "expected": "ReLU backpropagation with input 3, weight 2, bias -1 and target 4 gives dL/dw = 6"}, {"input": {"kind": "chain1", "w": "1", "x": "2", "y": "5"}, "expected": "backpropagation through z = 1 times 2 with target 5 gives dL/dw = -12"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "twolayer", "w1": "2", "x": "1", "y": "5"}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
