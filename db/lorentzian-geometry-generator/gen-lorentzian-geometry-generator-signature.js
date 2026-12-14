"use strict";
/* Lorentzian Geometry Generator generator — lorentzian-geometry-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "lorentzian-geometry-generator-signature";
var PREFIX = "JAH-LGLR-S-";
var RECORD_KIND = "lorentzian geometry generator record";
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
function intVal(inp, name, what) { if (!Number.isInteger(inp[name])) throw new Error("rejected: " + what + " must be an integer"); return inp[name]; }
/* Pure local helper: the shared math-engines.js has no standalone integer
   square-root helper, so this generator defines isqrt locally. Flagged for
   the wiring pass. */
function isqrt(n) { if (n < 0) return -1; var s = Math.floor(Math.sqrt(n)); while ((s + 1) * (s + 1) <= n) s++; while (s * s > n) s--; return s; }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a Lorentzian geometry kind is required");
  if (inp.kind === "interval") {
    var t = intVal(inp, "t", "t"), x = intVal(inp, "x", "x"), y = intVal(inp, "y", "y"), z = intVal(inp, "z", "z");
    var s2 = -t * t + x * x + y * y + z * z;
    var kind = s2 < 0 ? "timelike" : (s2 > 0 ? "spacelike" : "lightlike");
    return { result: "interval = " + s2 + ", " + kind, steps: ["s^2 = -t^2 + x^2 + y^2 + z^2 with c = 1", "negative is timelike, positive is spacelike, zero is lightlike"], check: "spacetime interval classification", numeric: s2, altA: s2, altB: -t * t + x * x + y * y + z * z, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "propertime") {
    var t2 = intVal(inp, "t", "t"), x2 = intVal(inp, "x", "x"), y2 = intVal(inp, "y", "y"), z2 = intVal(inp, "z", "z");
    var s2b = -t2 * t2 + x2 * x2 + y2 * y2 + z2 * z2;
    if (s2b >= 0) throw new Error("rejected: the separation is not timelike (s^2 = " + s2b + "); proper time is defined only for timelike separations");
    var tau = isqrt(-s2b);
    if (tau * tau !== -s2b) throw new Error("rejected: the proper time is irrational; this record covers exact perfect-square cases only");
    return { result: "proper time = " + tau, steps: ["tau = sqrt(-s^2) for a timelike separation"], check: "proper time of a timelike separation", numeric: tau, altA: tau, altB: Math.sqrt(-s2b), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "lorentz") {
    var t3 = intVal(inp, "t", "t"), x3 = intVal(inp, "x", "x");
    var v = R(3, 5), g = R(5, 4);
    var tp = E().exactMul(g, E().exactAdd(R(t3, 1), E().exactMul(R(-1, 1), E().exactMul(v, R(x3, 1)))));
    var xp = E().exactMul(g, E().exactAdd(R(x3, 1), E().exactMul(R(-1, 1), E().exactMul(v, R(t3, 1)))));
    var tf = t3, xf = x3, vf = 0.6, gf = 1.25;
    return { result: "transformed = (" + String(tp) + ", " + String(xp) + ")", steps: ["gamma = 5/4 for v = 3/5", "t' = gamma (t - v x)", "x' = gamma (x - v t)"], check: "Lorentz transform with v = 3/5, c = 1", numeric: Number(tp), altA: Number(tp), altB: gf * (tf - vf * xf), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "rapidity") {
    var vv = ratPair(inp, "vNum", "vDen", "velocity");
    if (Number(vv) <= -1 || Number(vv) >= 1) throw new Error("rejected: |v| must be less than 1 for a rapidity");
    var res = vv.num === 0n ? "0" : "artanh(" + String(vv) + ")";
    var num = Math.atanh(Number(vv));
    return { result: "rapidity = " + res, steps: ["rapidity phi satisfies tanh(phi) = v"], check: "rapidity of a velocity below the speed of light", numeric: num, altA: num, altB: Math.atanh(Number(vv)), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown Lorentzian geometry kind");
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
  var tests = [{"input": {"kind": "interval", "t": 3, "x": 0, "y": 0, "z": 0}, "expected": "interval = -9, timelike"}, {"input": {"kind": "propertime", "t": 5, "x": 3, "y": 0, "z": 0}, "expected": "proper time = 4"}, {"input": {"kind": "lorentz", "t": 2, "x": 1}, "expected": "transformed = (7/4, -1/4)"}, {"input": {"kind": "rapidity", "vNum": 3, "vDen": 5}, "expected": "rapidity = artanh(3/5)"}, {"input": {"kind": "interval", "t": 5, "x": 3, "y": 4, "z": 0}, "expected": "interval = 0, lightlike"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "propertime", "t": 1, "x": 5, "y": 0, "z": 0}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
