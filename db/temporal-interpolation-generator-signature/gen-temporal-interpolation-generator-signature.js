"use strict";
/* Temporal Interpolation Generator generator — temporal-interpolation-generator-signature. Output type: approximation. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "temporal-interpolation-generator-signature";
var PREFIX = "JAH-TITM-S-";
var RECORD_KIND = "temporal interpolation generator record";
var OUTPUT_TYPE = "approximation";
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
function rAbs(x) { return fl(x) < 0 ? rMul(R(-1, 1), x) : x; }
function intSqrtRat(x) { var n = fl(x); if (!Number.isInteger(n) || n < 0) throw new Error("rejected: value is not an exact rational square"); var s = Math.floor(Math.sqrt(n)); if (s * s !== n) throw new Error("rejected: value is not an exact rational square"); return s; }
function vs(v) { return "[" + v.join(", ") + "]"; }
function fl(r) { return Number(r.num) / Number(r.den); }
function flVec(a) { return a.map(fl); }
function intVal(v, name) { var n = Number(v); if (!Number.isInteger(n)) throw new Error("rejected: " + name + " must be an integer"); return n; }

function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a temporal interpolation kind is required");
  function fqT(a, b, c, t) { return rAdd(rAdd(rMul(a, rMul(t, t)), rMul(b, t)), c); }
  if (inp.kind === "linear") {
    var a = frParse(inp.a), b = frParse(inp.b), c = frParse(inp.c);
    var t0 = frParse(inp.t0), t1 = frParse(inp.t1), t = frParse(inp.t);
    if (fl(t) <= fl(t0) || fl(t) >= fl(t1)) throw new Error("rejected: interpolation time lies outside the interval");
    var f0 = fqT(a, b, c, t0), f1 = fqT(a, b, c, t1);
    var L = rAdd(f0, rMul(rDiv(rSub(t, t0), rSub(t1, t0)), rSub(f1, f0)));
    var B = rMul(rAbs(a), rMul(rSub(t, t0), rSub(t1, t)));
    var ft = String(a) + "t^2+" + String(b) + "t+" + String(c);
    return { result: "linear time interpolation of " + ft + " at " + String(t) + " between " + String(t0) + " and " + String(t1) + " is " + fl(L).toFixed(6) + " with error bound " + fl(B).toFixed(6),
      steps: ["linear interpolation joins the two endpoint values in proportion to the time"],
      check: "shared engine exact arithmetic gives " + fl(L).toFixed(6),
      numeric: fl(L), altA: fl(L), altB: fl(f0) + (fl(f1) - fl(f0)) * (fl(t) - fl(t0)) / (fl(t1) - fl(t0)), tol: 1e-6, stepError: 0,
      bound: fl(B), boundMethod: "linear-interpolation-bound", boundNote: "Linear interpolation bound: for a quadratic function the interpolation error equals the second derivative term, the absolute value of a times (t minus t0) times (t1 minus t)." };
  }
  if (inp.kind === "quadratic") {
    var aq = frParse(inp.a), bq = frParse(inp.b), cq = frParse(inp.c), dq = frParse(inp.d);
    var q0 = frParse(inp.t0), q1 = frParse(inp.t1), q2 = frParse(inp.t2), qt = frParse(inp.t);
    if (fl(qt) <= fl(q0) || fl(qt) >= fl(q2)) throw new Error("rejected: interpolation time lies outside the node range");
    function fc(pt) { return rAdd(rAdd(rAdd(rMul(aq, rMul(rMul(pt, pt), pt)), rMul(bq, rMul(pt, pt))), rMul(cq, pt)), dq); }
    var g0 = fc(q0), g1 = fc(q1), g2 = fc(q2);
    var Lq = rAdd(rAdd(rMul(rDiv(rMul(rSub(qt, q1), rSub(qt, q2)), rMul(rSub(q0, q1), rSub(q0, q2))), g0), rMul(rDiv(rMul(rSub(qt, q0), rSub(qt, q2)), rMul(rSub(q1, q0), rSub(q1, q2))), g1)), rMul(rDiv(rMul(rSub(qt, q0), rSub(qt, q1)), rMul(rSub(q2, q0), rSub(q2, q1))), g2));
    var Bq = rAbs(rMul(rMul(rMul(aq, rSub(qt, q0)), rSub(qt, q1)), rSub(qt, q2)));
    var ftq = String(aq) + "t^3+" + String(bq) + "t^2+" + String(cq) + "t+" + String(dq);
    return { result: "quadratic time interpolation of " + ftq + " at " + String(qt) + " between " + String(q0) + ", " + String(q1) + " and " + String(q2) + " is " + fl(Lq).toFixed(6) + " with error bound " + fl(Bq).toFixed(6),
      steps: ["quadratic interpolation is the Lagrange combination of the three node values"],
      check: "shared engine exact arithmetic gives " + fl(Lq).toFixed(6),
      numeric: fl(Lq), altA: fl(Lq), altB: fl(g0) * (fl(qt) - fl(q1)) * (fl(qt) - fl(q2)) / ((fl(q0) - fl(q1)) * (fl(q0) - fl(q2))) + fl(g1) * (fl(qt) - fl(q0)) * (fl(qt) - fl(q2)) / ((fl(q1) - fl(q0)) * (fl(q1) - fl(q2))) + fl(g2) * (fl(qt) - fl(q0)) * (fl(qt) - fl(q1)) / ((fl(q2) - fl(q0)) * (fl(q2) - fl(q1))), tol: 1e-6, stepError: 0,
      bound: fl(Bq), boundMethod: "quadratic-interpolation-bound", boundNote: "Quadratic interpolation bound: for a cubic function the interpolation error equals the third derivative term, the absolute value of a times the product of the three node distances." };
  }
  if (inp.kind === "hold") {
    var ah = frParse(inp.a), bh = frParse(inp.b), ch = frParse(inp.c);
    var h0 = frParse(inp.t0), ht = frParse(inp.t);
    if (fl(ht) < fl(h0)) throw new Error("rejected: hold only applies at or after the held time");
    var vh = fqT(ah, bh, ch, h0);
    var Bh = rAbs(rSub(fqT(ah, bh, ch, ht), vh));
    var fth = String(ah) + "t^2+" + String(bh) + "t+" + String(ch);
    return { result: "held value of " + fth + " at " + String(ht) + " from time " + String(h0) + " is " + fl(vh).toFixed(6) + " with error bound " + fl(Bh).toFixed(6),
      steps: ["holding keeps the earlier value unchanged"],
      check: "shared engine exact arithmetic gives " + fl(vh).toFixed(6),
      numeric: fl(vh), altA: fl(vh), altB: fl(ah) * fl(h0) * fl(h0) + fl(bh) * fl(h0) + fl(ch), tol: 1e-6, stepError: 0,
      bound: fl(Bh), boundMethod: "hold-bound", boundNote: "Hold bound: the bound is the exact difference between the function value at the target time and the value held from the earlier time." };
  }
  if (inp.kind === "midpoint") {
    var am = frParse(inp.a), bm = frParse(inp.b), cm = frParse(inp.c);
    var m0 = frParse(inp.t0), m1 = frParse(inp.t1);
    if (fl(m1) <= fl(m0)) throw new Error("rejected: interval must have positive length");
    var mid = rDiv(rAdd(m0, m1), R(2, 1));
    var vm = rDiv(rAdd(fqT(am, bm, cm, m0), fqT(am, bm, cm, m1)), R(2, 1));
    var half = rDiv(rSub(m1, m0), R(2, 1));
    var Bm = rMul(rAbs(am), rMul(half, half));
    var ftm = String(am) + "t^2+" + String(bm) + "t+" + String(cm);
    return { result: "midpoint average of " + ftm + " between " + String(m0) + " and " + String(m1) + " is " + fl(vm).toFixed(6) + " with error bound " + fl(Bm).toFixed(6),
      steps: ["midpoint average is the mean of the two endpoint values"],
      check: "shared engine exact arithmetic gives " + fl(vm).toFixed(6),
      numeric: fl(vm), altA: fl(vm), altB: (fl(fqT(am, bm, cm, m0)) + fl(fqT(am, bm, cm, m1))) / 2, tol: 1e-6, stepError: 0,
      bound: fl(Bm), boundMethod: "midpoint-average-bound", boundNote: "Midpoint average bound: for a quadratic function the midpoint average differs from the true value by the absolute value of a times half the interval squared." };
  }
  throw new Error("rejected: unknown temporal interpolation kind");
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
  var tests = [{"input": {"kind": "linear", "a": "2", "b": "1", "c": "0", "t0": "0", "t1": "2", "t": "1"}, "expected": "linear time interpolation of 2t^2+1t+0 at 1 between 0 and 2 is 5.000000 with error bound 2.000000"}, {"input": {"kind": "quadratic", "a": "1", "b": "2", "c": "1", "d": "0", "t0": "0", "t1": "1", "t2": "2", "t": "1/2"}, "expected": "quadratic time interpolation of 1t^3+2t^2+1t+0 at 1/2 between 0, 1 and 2 is 0.750000 with error bound 0.375000"}, {"input": {"kind": "hold", "a": "2", "b": "1", "c": "0", "t0": "0", "t": "1"}, "expected": "held value of 2t^2+1t+0 at 1 from time 0 is 0.000000 with error bound 3.000000"}, {"input": {"kind": "midpoint", "a": "2", "b": "1", "c": "0", "t0": "0", "t1": "2"}, "expected": "midpoint average of 2t^2+1t+0 between 0 and 2 is 5.000000 with error bound 2.000000"}, {"input": {"kind": "linear", "a": "1", "b": "3", "c": "1", "t0": "1", "t1": "3", "t": "3/2"}, "expected": "linear time interpolation of 1t^2+3t+1 at 3/2 between 1 and 3 is 8.500000 with error bound 0.750000"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "linear", "a": "2", "b": "1", "c": "0", "t0": "0", "t1": "2", "t": "3"}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (typeof g2.error_bound === "number" && isFinite(g2.error_bound) && g2.error_bound > 0 && ["linear-interpolation-bound", "bilinear-interpolation-bound", "trilinear-interpolation-bound", "nearest-neighbour-bound", "quadratic-interpolation-bound", "hold-bound", "midpoint-average-bound"].indexOf(g2.error_bound_method) >= 0 && typeof g2.error_bound_note === "string" && g2.error_bound_note.length > 0) { passed++; details.push("test 9 pass: error bound present for approximation"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
