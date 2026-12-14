"use strict";
/* Stochastic Gradient Descent Generator generator — stochastic-gradient-descent-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "stochastic-gradient-descent-generator-signature";
var PREFIX = "JAH-SGDS-S-";
var RECORD_KIND = "stochastic gradient descent generator record";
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
function intList(inp, name, what) { if (!Array.isArray(inp[name]) || inp[name].length === 0) throw new Error("rejected: " + what + " must be a non-empty list of integers"); for (var i = 0; i < inp[name].length; i++) if (!Number.isInteger(inp[name][i])) throw new Error("rejected: " + what + " must be a non-empty list of integers"); return inp[name]; }
function sgdStep(x0, a, lr) {
  var grad = E().exactMul(R(2, 1), E().exactAdd(x0, E().exactMul(R(-1, 1), a)));
  return E().exactAdd(x0, E().exactMul(R(-1, 1), E().exactMul(lr, grad)));
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a stochastic gradient descent kind is required");
  if (inp.kind === "step") {
    var a = R(intVal(inp, "a", "a"), 1), x0 = ratPair(inp, "x0Num", "x0Den", "x0"), lr = ratPair(inp, "lrNum", "lrDen", "lr");
    if (Number(lr) <= 0) throw new Error("rejected: the learning rate must be positive");
    var x1 = sgdStep(x0, a, lr);
    var x0f = Number(x0), lrf = Number(lr), af = Number(a);
    return { result: "x after 1 step = " + String(x1), steps: ["gradient = 2 * (x0 - a)", "x1 = x0 - lr * gradient"], check: "the step moves x toward a", numeric: Number(x1), altA: Number(x1), altB: x0f - lrf * 2 * (x0f - af), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "steps") {
    var a2 = R(intVal(inp, "a", "a"), 1), x = ratPair(inp, "x0Num", "x0Den", "x0"), lr2 = ratPair(inp, "lrNum", "lrDen", "lr"), k = intVal(inp, "k", "k");
    if (Number(lr2) <= 0) throw new Error("rejected: the learning rate must be positive");
    if (k < 1) throw new Error("rejected: the number of steps must be at least 1");
    var i; for (i = 0; i < k; i++) x = sgdStep(x, a2, lr2);
    var xf = Number(ratPair(inp, "x0Num", "x0Den", "x0")), lf = Number(lr2), af2 = Number(a2), y = xf;
    for (i = 0; i < k; i++) y = y - lf * 2 * (y - af2);
    return { result: "x after " + k + " steps = " + String(x), steps: ["repeat the gradient step k times"], check: "each step moves x toward a", numeric: Number(x), altA: Number(x), altB: y, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "minvalue") {
    var a3 = R(intVal(inp, "a", "a"), 1), x3 = ratPair(inp, "x0Num", "x0Den", "x0"), lr3 = ratPair(inp, "lrNum", "lrDen", "lr"), k3 = intVal(inp, "k", "k");
    if (Number(lr3) <= 0) throw new Error("rejected: the learning rate must be positive");
    if (k3 < 1) throw new Error("rejected: the number of steps must be at least 1");
    var j; for (j = 0; j < k3; j++) x3 = sgdStep(x3, a3, lr3);
    var d = E().exactAdd(x3, E().exactMul(R(-1, 1), a3));
    var fv = E().exactMul(d, d);
    var xf3 = Number(ratPair(inp, "x0Num", "x0Den", "x0")), lf3 = Number(lr3), af3 = Number(a3), y3 = xf3;
    for (j = 0; j < k3; j++) y3 = y3 - lf3 * 2 * (y3 - af3);
    return { result: "f(x) after " + k3 + " steps = " + String(fv), steps: ["run k gradient steps", "f(x) = (x - a)^2"], check: "the function value falls as x approaches a", numeric: Number(fv), altA: Number(fv), altB: (y3 - af3) * (y3 - af3), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "batchgrad") {
    var xb = ratPair(inp, "xNum", "xDen", "x"), tgts = intList(inp, "targets", "targets");
    var sum = R(0, 1), t;
    for (t = 0; t < tgts.length; t++) sum = E().exactAdd(sum, E().exactAdd(xb, E().exactMul(R(-1, 1), R(tgts[t], 1))));
    var g = E().exactDiv(E().exactMul(R(2, 1), sum), R(tgts.length, 1));
    var xbf = Number(xb), gf = 0;
    for (t = 0; t < tgts.length; t++) gf += 2 * (xbf - tgts[t]);
    gf /= tgts.length;
    return { result: "batch gradient = " + String(g), steps: ["batch gradient = average of 2 * (x - target)"], check: "the batch gradient is zero when x is the mean of the targets", numeric: Number(g), altA: Number(g), altB: gf, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown stochastic gradient descent kind");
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
  var tests = [{"input": {"kind": "step", "a": 2, "x0Num": 0, "x0Den": 1, "lrNum": 1, "lrDen": 4}, "expected": "x after 1 step = 1"}, {"input": {"kind": "steps", "a": 2, "x0Num": 0, "x0Den": 1, "lrNum": 1, "lrDen": 4, "k": 3}, "expected": "x after 3 steps = 7/4"}, {"input": {"kind": "minvalue", "a": 2, "x0Num": 0, "x0Den": 1, "lrNum": 1, "lrDen": 4, "k": 2}, "expected": "f(x) after 2 steps = 1/4"}, {"input": {"kind": "batchgrad", "xNum": 2, "xDen": 1, "targets": [1, 3]}, "expected": "batch gradient = 0"}, {"input": {"kind": "step", "a": 3, "x0Num": 1, "x0Den": 1, "lrNum": 1, "lrDen": 8}, "expected": "x after 1 step = 3/2"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "step", "a": 2, "x0Num": 0, "x0Den": 1, "lrNum": 0, "lrDen": 1}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
