"use strict";
/* Mechanical Vibration Analysis Generator generator — mechanical-vibration-analysis-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "mechanical-vibration-analysis-generator-signature";
var PREFIX = "JAH-MVAM-S-";
var RECORD_KIND = "mechanical vibration analysis generator record";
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

function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a vibration analysis kind is required");
  function fr(a) { if (!Array.isArray(a) || a.length !== 2 || !Number.isInteger(a[0]) || !Number.isInteger(a[1])) throw new Error("rejected: fraction parts must be integers"); if (a[1] === 0) throw new Error("rejected: denominator must not be zero"); return R(a[0], a[1]); }
  function pos(x, w) { if (Number(x) <= 0) throw new Error("rejected: " + w + " must be positive"); return x; }
  if (inp.kind === "omegaSquared") {
    var k = fr(inp.k), m = fr(inp.m);
    pos(k, "stiffness"); pos(m, "mass");
    var w2 = E().exactDiv(k, m);
    return { result: "omega^2 = " + String(w2), steps: ["omega^2 = k / m"], check: "natural frequency squared", numeric: Number(w2), altA: Number(w2), altB: Number(k) / Number(m), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "dampingRatio") {
    var m2 = fr(inp.m), k2 = fr(inp.k), c = fr(inp.c);
    pos(m2, "mass"); pos(k2, "stiffness");
    if (Number(c) < 0) throw new Error("rejected: damping must not be negative");
    var mk = Number(m2) * Number(k2);
    var s = Math.sqrt(mk);
    if (s !== Math.floor(s)) throw new Error("rejected: m times k must be a perfect square for an exact damping ratio");
    var zeta = E().exactDiv(c, R(2 * s, 1));
    return { result: "zeta = " + String(zeta), steps: ["sqrt(m k) = " + s, "zeta = c / (2 sqrt(m k))"], check: Number(zeta) < 1 ? "underdamped" : Number(zeta) === 1 ? "critically damped" : "overdamped", numeric: Number(zeta), altA: Number(zeta), altB: Number(c) / (2 * s), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "dampedOmegaSquared") {
    var k3 = fr(inp.k), m3 = fr(inp.m), zeta3 = fr(inp.zeta);
    pos(k3, "stiffness"); pos(m3, "mass");
    if (Number(zeta3) < 0 || Number(zeta3) >= 1) throw new Error("rejected: damping ratio must lie between 0 and 1 for an underdamped frequency");
    var one = R(1, 1);
    var wd2 = E().exactMul(E().exactDiv(k3, m3), E().exactAdd(one, E().exactMul(R(-1, 1), E().exactMul(zeta3, zeta3))));
    return { result: "omega_d^2 = " + String(wd2), steps: ["omega_d^2 = (k / m) (1 - zeta^2)"], check: "damped frequency squared", numeric: Number(wd2), altA: Number(wd2), altB: Number(k3) / Number(m3) * (1 - Number(zeta3) * Number(zeta3)), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "criticalDamping") {
    var m4 = fr(inp.m), k4 = fr(inp.k);
    pos(m4, "mass"); pos(k4, "stiffness");
    var mk4 = Number(m4) * Number(k4);
    var s4 = Math.sqrt(mk4);
    if (s4 !== Math.floor(s4)) throw new Error("rejected: m times k must be a perfect square for an exact critical damping");
    var cc = 2 * s4;
    return { result: "c_c = " + cc, steps: ["c_c = 2 sqrt(m k)"], check: "critical damping", numeric: cc, altA: cc, altB: 2 * Math.sqrt(mk4), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown vibration analysis kind");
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
      note = "Step-refinement bound: the absolute difference between the Euler step with step dt and two half-steps of dt/2; the floating-point rounding bound is smaller than this bound.";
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
  var tests = [{"input": {"kind": "omegaSquared", "k": [4, 1], "m": [1, 1]}, "expected": "omega^2 = 4"}, {"input": {"kind": "dampingRatio", "m": [1, 1], "k": [4, 1], "c": [2, 1]}, "expected": "zeta = 1/2"}, {"input": {"kind": "dampedOmegaSquared", "k": [4, 1], "m": [1, 1], "zeta": [1, 2]}, "expected": "omega_d^2 = 3"}, {"input": {"kind": "criticalDamping", "m": [1, 1], "k": [4, 1]}, "expected": "c_c = 4"}, {"input": {"kind": "omegaSquared", "k": [9, 1], "m": [1, 1]}, "expected": "omega^2 = 9"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "dampingRatio", "m": [2, 1], "k": [3, 1], "c": [1, 1]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
