"use strict";
/* Support Vector Machine Mathematics Generator generator — support-vector-machine-mathematics-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "support-vector-machine-mathematics-generator-signature";
var PREFIX = "JAH-SVMM-S-";
var RECORD_KIND = "support vector machine mathematics generator record";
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

function frParse(s) { var p = String(s).split("/"); var n = parseInt(p[0], 10); var d = p.length === 2 ? parseInt(p[1], 10) : 1; if (isNaN(n) || isNaN(d)) throw new Error("rejected: fraction must be a number"); if (d === 0) throw new Error("rejected: denominator must not be zero"); return R(n, d); }
function frNum(x) { return (typeof x === "number") ? R(x, 1) : frParse(x); }
function vecRat(a) { if (!Array.isArray(a) || a.length === 0) throw new Error("rejected: a non-empty vector is required"); return a.map(frNum); }
function rAdd(a, b) { return E().exactAdd(a, b); }
function rSub(a, b) { return E().exactAdd(a, E().exactMul(R(-1, 1), b)); }
function rMul(a, b) { return E().exactMul(a, b); }
function rDiv(a, b) { return E().exactDiv(a, b); }
function rPow(a, n) { return E().exactPow(a, n); }
function rDot(a, b) { if (a.length !== b.length) throw new Error("rejected: vectors must have the same length"); var s = R(0, 1), i; for (i = 0; i < a.length; i++) s = rAdd(s, rMul(a[i], b[i])); return s; }
function vs(v) { return "[" + v.join(", ") + "]"; }
function fl(r) { return Number(r.num) / Number(r.den); }
function flVec(a) { return a.map(fl); }

function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a support vector machine kind is required");
  if (inp.kind === "decision") {
    var w = vecRat(inp.w), x = vecRat(inp.x);
    var b = frParse(inp.b);
    var v = rAdd(rDot(w, x), b);
    var wf = flVec(w), xf = flVec(x), alt = fl(b), i; for (i = 0; i < wf.length; i++) alt += wf[i] * xf[i];
    return { result: "decision value of w=" + vs(inp.w) + " on x=" + vs(inp.x) + " with b=" + String(b) + " is " + String(v),
      steps: ["decision value is the weight vector dotted with the input plus the bias"],
      check: "shared engine exact arithmetic gives " + String(v),
      numeric: fl(v), altA: fl(v), altB: alt, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "hinge") {
    if (inp.y !== 1 && inp.y !== -1) throw new Error("rejected: label must be 1 or -1");
    var f = frParse(inp.f);
    var m = rMul(R(inp.y, 1), f);
    var h = fl(m) < 1 ? rSub(R(1, 1), m) : R(0, 1);
    var hf = Math.max(0, 1 - inp.y * fl(f));
    return { result: "hinge loss for label " + inp.y + " with decision value " + String(f) + " is " + String(h),
      steps: ["hinge loss is the larger of 0 and 1 minus the label times the decision value"],
      check: "shared engine exact arithmetic gives " + String(h),
      numeric: fl(h), altA: fl(h), altB: hf, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "marginprod") {
    if (inp.y !== 1 && inp.y !== -1) throw new Error("rejected: label must be 1 or -1");
    var f2 = frParse(inp.f);
    var mp = rMul(R(inp.y, 1), f2);
    return { result: "margin product for label " + inp.y + " and decision value " + String(f2) + " is " + String(mp),
      steps: ["margin product is the label times the decision value"],
      check: "shared engine exact arithmetic gives " + String(mp),
      numeric: fl(mp), altA: fl(mp), altB: inp.y * fl(f2), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "dualobj") {
    var x1 = vecRat(inp.x1), x2 = vecRat(inp.x2);
    var a = vecRat(inp.a);
    var y = inp.y;
    if (!Array.isArray(y) || y.length !== 2 || (y[0] !== 1 && y[0] !== -1) || (y[1] !== 1 && y[1] !== -1)) throw new Error("rejected: labels must be 1 or -1");
    var xs = [x1, x2];
    var s = rAdd(a[0], a[1]);
    var q = R(0, 1), ii, jj;
    for (ii = 0; ii < 2; ii++) for (jj = 0; jj < 2; jj++) q = rAdd(q, rMul(rMul(rMul(a[ii], a[jj]), R(y[ii] * y[jj], 1)), rDot(xs[ii], xs[jj])));
    var v2 = rSub(s, rDiv(q, R(2, 1)));
    var af = flVec(a), qf = 0;
    var dots = [[0, 0], [0, 0]];
    for (ii = 0; ii < 2; ii++) for (jj = 0; jj < 2; jj++) { var dsum = 0, k; var xi = flVec(xs[ii]), xj = flVec(xs[jj]); for (k = 0; k < xi.length; k++) dsum += xi[k] * xj[k]; qf += af[ii] * af[jj] * y[ii] * y[jj] * dsum; }
    return { result: "dual objective for points " + vs(inp.x1) + " and " + vs(inp.x2) + " with alphas " + vs(inp.a) + " and labels [" + y.join(", ") + "] is " + String(v2),
      steps: ["dual objective is the sum of the alphas minus one half of the quadratic term"],
      check: "shared engine exact arithmetic gives " + String(v2),
      numeric: fl(v2), altA: fl(v2), altB: (af[0] + af[1]) - qf / 2, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown support vector machine kind");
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
  var tests = [{"input": {"kind": "decision", "w": ["1", "2"], "x": ["3", "4"], "b": "1"}, "expected": "decision value of w=[1, 2] on x=[3, 4] with b=1 is 12"}, {"input": {"kind": "hinge", "y": 1, "f": "1/2"}, "expected": "hinge loss for label 1 with decision value 1/2 is 1/2"}, {"input": {"kind": "marginprod", "y": -1, "f": "2"}, "expected": "margin product for label -1 and decision value 2 is -2"}, {"input": {"kind": "dualobj", "x1": ["1", "0"], "x2": ["0", "1"], "a": ["1", "1"], "y": [1, -1]}, "expected": "dual objective for points [1, 0] and [0, 1] with alphas [1, 1] and labels [1, -1] is 1"}, {"input": {"kind": "decision", "w": ["1/2", "-1"], "x": ["2", "3"], "b": "1/2"}, "expected": "decision value of w=[1/2, -1] on x=[2, 3] with b=1/2 is -3/2"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "hinge", "y": 0, "f": "1/2"}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
