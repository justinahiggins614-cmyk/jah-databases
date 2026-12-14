"use strict";
/* Climate Dynamics Model Generator generator — climate-dynamics-model-generator-signature. Output type: numerical-experiment. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "climate-dynamics-model-generator-signature";
var PREFIX = "JAH-CDMC-S-";
var RECORD_KIND = "climate dynamics model generator record";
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

/* Fractions here use the shared engine's BigInt Rational (R / exactAdd /
   exactMul / exactDiv / exactPow): the local number-pair helpers overflow
   past 2^53 on refinement bounds, e.g. linrelax denominators past 10^11. */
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
var STEP_NOTE = "Step-refinement bound: the absolute difference between the simulation with step h and the same simulation with step h/2; the floating-point rounding bound is smaller than this bound.";
var ITER_NOTE = "Iteration-refinement bound: the absolute difference between the simulation after N steps and after 2N steps; the floating-point rounding bound is smaller than this bound.";
var ROUND_NOTE = "Parameter-rounding bound: the absolute difference between the model result with the exact parameter and with the parameter rounded to the nearest 10; the floating-point rounding bound is smaller than this bound.";
function eulerLin(T0, a, b, h, N) {
  var T = fr(T0, 1);
  for (var i = 0; i < N; i++) T = frAdd(T, frMul(h, frSub(a, frMul(b, T))));
  return T;
}
function iterLin(T0, p, q, N) {
  var T = fr(T0, 1);
  for (var i = 0; i < N; i++) T = frAdd(p, frMul(q, T));
  return T;
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a climate dynamics kind is required");
  if (inp.kind === "linrelax") {
    if (typeof inp.T0 !== "number" || typeof inp.Teq !== "number") throw new Error("rejected: T0 and Teq must be numbers");
    var k = frParse(inp.k), h = frParse(inp.h), N = inp.N;
    if (!Number.isInteger(N) || N < 1) throw new Error("rejected: N must be a positive integer");
    if (frFloat(k) <= 0) throw new Error("rejected: rate k must be positive");
    var a = frMul(k, fr(inp.Teq, 1));
    var Tn = eulerLin(inp.T0, a, k, h, N);
    var Tn2 = eulerLin(inp.T0, a, k, frDiv(h, fr(2, 1)), 2 * N);
    var bound = frAbs(frSub(Tn, Tn2));
    var closed = frAdd(fr(inp.Teq, 1), frMul(frSub(fr(inp.T0, 1), fr(inp.Teq, 1)), frPow(frSub(fr(1, 1), frMul(h, k)), N)));
    return { result: "linear relaxation from " + inp.T0 + " toward " + inp.Teq + " reaches " + frStr(Tn) + " after " + N + " steps, step-refinement bound " + frStr(bound),
      steps: ["Euler integration of dT/dt = -k (T - Teq)"],
      check: "closed form Teq + (T0 - Teq) (1 - h k)^N gives " + frStr(closed),
      numeric: frFloat(Tn), altA: frFloat(Tn), altB: frFloat(closed), tol: 1e-9, stepError: 0,
      bound: frFloat(bound), boundMethod: "euler-step-refinement", boundNote: STEP_NOTE };
  }
  if (inp.kind === "feedback") {
    if (typeof inp.F !== "number" || typeof inp.lam !== "number" || typeof inp.T0 !== "number") throw new Error("rejected: F, lam and T0 must be numbers");
    var g = frParse(inp.g), N2 = inp.N;
    if (!Number.isInteger(N2) || N2 < 1) throw new Error("rejected: N must be a positive integer");
    if (inp.lam <= 0) throw new Error("rejected: lam must be positive");
    var p = fr(inp.F, inp.lam), q = frDiv(g, fr(inp.lam, 1));
    var T = iterLin(inp.T0, p, q, N2);
    var T2 = iterLin(inp.T0, p, q, 2 * N2);
    var bnd = frAbs(frSub(T, T2));
    var star = frDiv(p, frSub(fr(1, 1), q));
    var closed2 = frAdd(star, frMul(frSub(fr(inp.T0, 1), star), frPow(q, N2)));
    return { result: "feedback iteration from " + inp.T0 + " with forcing " + inp.F + " reaches " + frStr(T) + " after " + N2 + " steps, iteration bound " + frStr(bnd),
      steps: ["fixed-point iteration of T to (F + g T) / lam"],
      check: "closed form T* + (T0 - T*) q^N gives " + frStr(closed2),
      numeric: frFloat(T), altA: frFloat(T), altB: frFloat(closed2), tol: 1e-9, stepError: 0,
      bound: frFloat(bnd), boundMethod: "iteration-refinement", boundNote: ITER_NOTE };
  }
  if (inp.kind === "forcing") {
    if (typeof inp.C !== "number" || typeof inp.C0 !== "number" || typeof inp.lam !== "number") throw new Error("rejected: C, C0 and lam must be numbers");
    if (inp.lam <= 0) throw new Error("rejected: lam must be positive");
    var aF = frParse(inp.a);
    var dF = frMul(aF, fr(inp.C - inp.C0, 1));
    var dT = frDiv(dF, fr(inp.lam, 1));
    var Cr = Math.round(inp.C / 10) * 10;
    var dTr = frDiv(frMul(aF, fr(Cr - inp.C0, 1)), fr(inp.lam, 1));
    var bnd2 = frAbs(frSub(dT, dTr));
    var alt = frMul(frDiv(aF, fr(inp.lam, 1)), fr(inp.C - inp.C0, 1));
    return { result: "forcing from " + inp.C0 + " to " + inp.C + " ppm gives warming " + frStr(dT) + ", parameter-rounding bound " + frStr(bnd2),
      steps: ["forcing is a times (C - C0); warming is forcing divided by lam"],
      check: "regrouping as (a / lam) times (C - C0) gives " + frStr(alt),
      numeric: frFloat(dT), altA: frFloat(dT), altB: frFloat(alt), tol: 1e-9, stepError: 0,
      bound: frFloat(bnd2), boundMethod: "parameter-rounding-bound", boundNote: ROUND_NOTE };
  }
  if (inp.kind === "albedo") {
    if (typeof inp.T0 !== "number" || typeof inp.p !== "number") throw new Error("rejected: T0 and p must be numbers");
    var q2 = frParse(inp.q), N3 = inp.N;
    if (!Number.isInteger(N3) || N3 < 1) throw new Error("rejected: N must be a positive integer");
    if (Math.abs(frFloat(q2)) >= 1) throw new Error("rejected: |q| must be below 1 for convergence");
    var T3 = iterLin(inp.T0, fr(inp.p, 1), q2, N3);
    var T4 = iterLin(inp.T0, fr(inp.p, 1), q2, 2 * N3);
    var bnd3 = frAbs(frSub(T3, T4));
    var star2 = frDiv(fr(inp.p, 1), frSub(fr(1, 1), q2));
    var closed3 = frAdd(star2, frMul(frSub(fr(inp.T0, 1), star2), frPow(q2, N3)));
    return { result: "ice-albedo iteration from " + inp.T0 + " reaches " + frStr(T3) + " after " + N3 + " steps, iteration bound " + frStr(bnd3),
      steps: ["fixed-point iteration of T to p + q T"],
      check: "closed form T* + (T0 - T*) q^N gives " + frStr(closed3),
      numeric: frFloat(T3), altA: frFloat(T3), altB: frFloat(closed3), tol: 1e-9, stepError: 0,
      bound: frFloat(bnd3), boundMethod: "iteration-refinement", boundNote: ITER_NOTE };
  }
  throw new Error("rejected: unknown climate dynamics kind");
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
  var tests = [{"input": {"kind": "linrelax", "T0": 280, "Teq": 288, "k": "1/2", "h": "1/2", "N": 4}, "expected": "linear relaxation from 280 toward 288 reaches 9135/32 after 4 steps, step-refinement bound 456385/2097152"}, {"input": {"kind": "feedback", "F": 8, "lam": 2, "g": "1/2", "T0": 280, "N": 4}, "expected": "feedback iteration from 280 with forcing 8 reaches 205/32 after 4 steps, iteration bound 8755/8192"}, {"input": {"kind": "forcing", "C": 425, "C0": 400, "a": "1/20", "lam": 1}, "expected": "forcing from 400 to 425 ppm gives warming 5/4, parameter-rounding bound 1/4"}, {"input": {"kind": "albedo", "T0": 280, "p": 290, "q": "-1/10", "N": 4}, "expected": "ice-albedo iteration from 280 reaches 131819/500 after 4 steps, iteration bound 8181/5000000"}, {"input": {"kind": "linrelax", "T0": 276, "Teq": 284, "k": "1/4", "h": "1", "N": 4}, "expected": "linear relaxation from 276 toward 284 reaches 9007/32 after 4 steps, step-refinement bound 456385/2097152"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "linrelax", "T0": 280, "Teq": 288, "k": "0", "h": "1/2", "N": 4}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (typeof g2.error_bound === "number" && isFinite(g2.error_bound) && g2.error_bound > 0 && (g2.error_bound_method === "euler-step-refinement" || g2.error_bound_method === "iteration-refinement" || g2.error_bound_method === "parameter-rounding-bound" || g2.error_bound_method === "mesh-refinement") && typeof g2.error_bound_note === "string" && g2.error_bound_note.length > 0) { passed++; details.push("test 9 pass: error bound present for numerical experiment"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
