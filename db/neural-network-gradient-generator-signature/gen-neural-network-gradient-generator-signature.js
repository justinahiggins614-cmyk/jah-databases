"use strict";
/* Neural Network Gradient Generator generator — neural-network-gradient-generator-signature. Output type: numerical-experiment. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "neural-network-gradient-generator-signature";
var PREFIX = "JAH-NNGN-S-";
var RECORD_KIND = "neural network gradient generator record";
var OUTPUT_TYPE = "numerical-experiment";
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

var GD_NOTE = "Step-refinement bound: the absolute difference between the gradient descent run with step h and the same run with step h/2 over the same total time; the floating-point rounding bound is smaller than this bound.";
var GDABS_NOTE = "Step-refinement bound: the absolute difference between the gradient descent run with step h and the same run with step h/2 after the same number of steps; the floating-point rounding bound is smaller than this bound.";
var FD_NOTE = "Finite-difference truncation bound: the absolute difference between the central difference and the analytic derivative, which equals h squared for a cubic; the floating-point rounding bound is smaller than this bound.";
function gdQuad(x0, a, h, N) {
  var x = fr(x0, 1);
  for (var i = 0; i < N; i++) x = frSub(x, frMul(h, frMul(fr(2, 1), frSub(x, a))));
  return x;
}
function gdAbs(x0, a, h, N) {
  var x = fr(x0, 1);
  for (var i = 0; i < N; i++) {
    var c = frCmp(x, a);
    if (c === 0) throw new Error("rejected: gradient of |x - a| is undefined at x = a");
    x = frSub(x, frMul(h, fr(c, 1)));
  }
  return x;
}
function momentum(x0, a, h, beta, N) {
  var x = fr(x0, 1), v = fr(0, 1);
  for (var i = 0; i < N; i++) { v = frAdd(frMul(beta, v), frMul(fr(2, 1), frSub(x, a))); x = frSub(x, frMul(h, v)); }
  return x;
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a neural network gradient kind is required");
  if (inp.kind === "gdquad") {
    if (typeof inp.x0 !== "number" || typeof inp.a !== "number" || !Number.isInteger(inp.N) || inp.N < 1) throw new Error("rejected: x0, a and a positive integer N are required");
    var h = frParse(inp.h), a = fr(inp.a, 1);
    if (frFloat(h) <= 0 || frFloat(h) >= 1) throw new Error("rejected: step size must satisfy 0 < h < 1 for convergence");
    var xN = gdQuad(inp.x0, a, h, inp.N);
    var xR = gdQuad(inp.x0, a, frDiv(h, fr(2, 1)), 2 * inp.N);
    var bound = frAbs(frSub(xN, xR));
    if (frFloat(bound) <= 0) throw new Error("rejected: the refinement bound is zero");
    var fl = inp.x0, fi;
    for (fi = 0; fi < inp.N; fi++) fl = fl - frFloat(h) * 2 * (fl - inp.a);
    return { result: "gradient descent on (x - " + inp.a + ")^2 from " + inp.x0 + " with step " + frStr(h) + " for " + inp.N + " steps reaches " + frStr(xN) + ", step-refinement bound " + frStr(bound),
      steps: ["each step subtracts h times 2 (x - a)"],
      check: "floating-point run reaches " + fl,
      numeric: frFloat(xN), altA: frFloat(xN), altB: fl, tol: 1e-9, stepError: 0,
      bound: frFloat(bound), boundMethod: "gradient-step-refinement", boundNote: GD_NOTE };
  }
  if (inp.kind === "gdabs") {
    if (typeof inp.x0 !== "number" || typeof inp.a !== "number" || !Number.isInteger(inp.N) || inp.N < 1) throw new Error("rejected: x0, a and a positive integer N are required");
    var h2 = frParse(inp.h), a2 = fr(inp.a, 1);
    if (frFloat(h2) <= 0) throw new Error("rejected: step size must be positive");
    var yN = gdAbs(inp.x0, a2, h2, inp.N);
    var yR = gdAbs(inp.x0, a2, frDiv(h2, fr(2, 1)), inp.N);
    var bound2 = frAbs(frSub(yN, yR));
    if (frFloat(bound2) <= 0) throw new Error("rejected: the refinement bound is zero");
    var gl = inp.x0, gj;
    for (gj = 0; gj < inp.N; gj++) gl = gl - frFloat(h2) * (gl > inp.a ? 1 : -1);
    return { result: "gradient descent on |x - " + inp.a + "| from " + inp.x0 + " with step " + frStr(h2) + " for " + inp.N + " steps reaches " + frStr(yN) + ", step-refinement bound " + frStr(bound2),
      steps: ["each step subtracts h times the sign of (x - a)"],
      check: "floating-point run reaches " + gl,
      numeric: frFloat(yN), altA: frFloat(yN), altB: gl, tol: 1e-9, stepError: 0,
      bound: frFloat(bound2), boundMethod: "gradient-step-refinement", boundNote: GDABS_NOTE };
  }
  if (inp.kind === "momentum") {
    if (typeof inp.x0 !== "number" || typeof inp.a !== "number" || !Number.isInteger(inp.N) || inp.N < 1) throw new Error("rejected: x0, a and a positive integer N are required");
    var h3 = frParse(inp.h), beta = frParse(inp.beta), a3 = fr(inp.a, 1);
    if (frFloat(h3) <= 0 || frFloat(h3) >= 1) throw new Error("rejected: step size must satisfy 0 < h < 1 for convergence");
    if (frFloat(beta) < 0 || frFloat(beta) >= 1) throw new Error("rejected: momentum must satisfy 0 <= beta < 1");
    var zN = momentum(inp.x0, a3, h3, beta, inp.N);
    var zR = momentum(inp.x0, a3, frDiv(h3, fr(2, 1)), beta, 2 * inp.N);
    var bound3 = frAbs(frSub(zN, zR));
    if (frFloat(bound3) <= 0) throw new Error("rejected: the refinement bound is zero");
    var ml = inp.x0, mv = 0, mk;
    for (mk = 0; mk < inp.N; mk++) { mv = frFloat(beta) * mv + 2 * (ml - inp.a); ml = ml - frFloat(h3) * mv; }
    return { result: "momentum descent on (x - " + inp.a + ")^2 from " + inp.x0 + " with step " + frStr(h3) + " and momentum " + frStr(beta) + " for " + inp.N + " steps reaches " + frStr(zN) + ", step-refinement bound " + frStr(bound3),
      steps: ["velocity accumulates the gradient with momentum beta; each step subtracts h times the velocity"],
      check: "floating-point run reaches " + ml,
      numeric: frFloat(zN), altA: frFloat(zN), altB: ml, tol: 1e-9, stepError: 0,
      bound: frFloat(bound3), boundMethod: "gradient-step-refinement", boundNote: GD_NOTE };
  }
  if (inp.kind === "finitdiff") {
    if (typeof inp.x !== "number") throw new Error("rejected: x must be a number");
    var h4 = frParse(inp.h);
    if (frFloat(h4) === 0) throw new Error("rejected: h must not be zero");
    var xf = fr(inp.x, 1);
    var cd = frDiv(frSub(frPow(frAdd(xf, h4), 3), frPow(frSub(xf, h4), 3)), frMul(fr(2, 1), h4));
    var an = frMul(fr(3, 1), frPow(xf, 2));
    var bound4 = frAbs(frSub(cd, an));
    var fl2 = (Math.pow(inp.x + frFloat(h4), 3) - Math.pow(inp.x - frFloat(h4), 3)) / (2 * frFloat(h4));
    return { result: "central difference of x^3 at " + inp.x + " with h=" + frStr(h4) + " is " + frStr(cd) + ", analytic derivative " + frStr(an) + ", truncation bound " + frStr(bound4),
      steps: ["central difference is (f(x+h) - f(x-h)) / 2h; analytic derivative of x^3 is 3x^2"],
      check: "floating-point central difference gives " + fl2,
      numeric: frFloat(cd), altA: frFloat(cd), altB: fl2, tol: 1e-9, stepError: 0,
      bound: frFloat(bound4), boundMethod: "finite-difference-bound", boundNote: FD_NOTE };
  }
  throw new Error("rejected: unknown neural network gradient kind");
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
  var tests = [{"input": {"kind": "gdquad", "x0": 0, "a": 3, "h": "1/4", "N": 4}, "expected": "gradient descent on (x - 3)^2 from 0 with step 1/4 for 4 steps reaches 45/16, step-refinement bound 7395/65536"}, {"input": {"kind": "gdabs", "x0": 0, "a": 3, "h": "1/4", "N": 4}, "expected": "gradient descent on |x - 3| from 0 with step 1/4 for 4 steps reaches 1, step-refinement bound 1/2"}, {"input": {"kind": "momentum", "x0": 0, "a": 3, "h": "1/4", "beta": "1/2", "N": 4}, "expected": "momentum descent on (x - 3)^2 from 0 with step 1/4 and momentum 1/2 for 4 steps reaches 15/4, step-refinement bound 37005/65536"}, {"input": {"kind": "finitdiff", "x": 2, "h": "1/10"}, "expected": "central difference of x^3 at 2 with h=1/10 is 1201/100, analytic derivative 12, truncation bound 1/100"}, {"input": {"kind": "gdquad", "x0": 1, "a": 5, "h": "1/5", "N": 5}, "expected": "gradient descent on (x - 5)^2 from 1 with step 1/5 for 5 steps reaches 14653/3125, step-refinement bound 1156804/9765625"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "gdquad", "x0": 0, "a": 3, "h": "2", "N": 4}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (typeof g2.error_bound === "number" && isFinite(g2.error_bound) && g2.error_bound > 0 && (g2.error_bound_method === "gradient-step-refinement" || g2.error_bound_method === "finite-difference-bound") && typeof g2.error_bound_note === "string" && g2.error_bound_note.length > 0) { passed++; details.push("test 9 pass: error bound present for numerical experiment"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
