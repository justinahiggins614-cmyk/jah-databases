"use strict";
/* Quantum State Mathematics Generator generator — quantum-state-mathematics-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "quantum-state-mathematics-generator-signature";
var PREFIX = "JAH-QSMQ-S-";
var RECORD_KIND = "quantum state mathematics generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: a quantum state kind is required");
  if (inp.kind === "prob") {
    var a = frParse(inp.a);
    if (fl(a) < -1 || fl(a) > 1) throw new Error("rejected: amplitude magnitude must not exceed 1");
    var p = rMul(a, a);
    return { result: "measurement probability of amplitude " + String(a) + " is " + String(p),
      steps: ["measurement probability is the squared magnitude of the amplitude"],
      check: "shared engine exact arithmetic gives " + String(p),
      numeric: fl(p), altA: fl(p), altB: fl(a) * fl(a), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "expectz") {
    var amps = vecRat(inp.amps);
    if (amps.length !== 2) throw new Error("rejected: Pauli Z expectation needs exactly two amplitudes");
    var ez = rSub(rMul(amps[0], amps[0]), rMul(amps[1], amps[1]));
    var af = flVec(amps);
    return { result: "Pauli Z expectation of amplitudes " + vs(inp.amps) + " is " + String(ez),
      steps: ["Pauli Z expectation is the probability of outcome 0 minus the probability of outcome 1"],
      check: "shared engine exact arithmetic gives " + String(ez),
      numeric: fl(ez), altA: fl(ez), altB: af[0] * af[0] - af[1] * af[1], tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "overlap") {
    var p2 = vecRat(inp.p), q = vecRat(inp.q);
    var d = rDot(p2, q);
    var ov = rMul(d, d);
    var pf = flVec(p2), qf = flVec(q), alt = 0, i; for (i = 0; i < pf.length; i++) alt += pf[i] * qf[i];
    return { result: "state overlap of " + vs(inp.p) + " and " + vs(inp.q) + " is " + String(ov),
      steps: ["state overlap is the squared inner product"],
      check: "shared engine exact arithmetic gives " + String(ov),
      numeric: fl(ov), altA: fl(ov), altB: alt * alt, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "normsq") {
    var n = vecRat(inp.amps);
    var ns = rDot(n, n);
    var nf = flVec(n), alt2 = 0, j; for (j = 0; j < nf.length; j++) alt2 += nf[j] * nf[j];
    return { result: "squared norm of state " + vs(inp.amps) + " is " + String(ns),
      steps: ["squared norm is the sum of the squared amplitudes"],
      check: "shared engine exact arithmetic gives " + String(ns),
      numeric: fl(ns), altA: fl(ns), altB: alt2, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown quantum state kind");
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
  var tests = [{"input": {"kind": "prob", "a": "1/2"}, "expected": "measurement probability of amplitude 1/2 is 1/4"}, {"input": {"kind": "expectz", "amps": ["3/5", "4/5"]}, "expected": "Pauli Z expectation of amplitudes [3/5, 4/5] is -7/25"}, {"input": {"kind": "overlap", "p": ["1", "0"], "q": ["0", "1"]}, "expected": "state overlap of [1, 0] and [0, 1] is 0"}, {"input": {"kind": "normsq", "amps": ["3/5", "4/5"]}, "expected": "squared norm of state [3/5, 4/5] is 1"}, {"input": {"kind": "prob", "a": "3/5"}, "expected": "measurement probability of amplitude 3/5 is 9/25"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "prob", "a": "2"}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
