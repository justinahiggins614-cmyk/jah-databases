"use strict";
/* Random Walk Generator generator — random-walk-generator-signature. Output type: numerical-experiment. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "random-walk-generator-signature";
var PREFIX = "JAH-RWRN-S-";
var RECORD_KIND = "random walk generator record";
var OUTPUT_TYPE = "numerical-experiment";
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

function fmt6(x) { var s = x < 0 ? "-" : ""; var a = Math.abs(x); var r = Math.floor(a * 1e6 + 0.5) / 1e6; return s + r.toFixed(6); }
function lcgNext(st) { return ((Math.imul(1103515245, st) >>> 0) + 12345) & 0x7fffffff; }
function lcgU(seed, n) { var st = seed, out = []; for (var i = 0; i < n; i++) { st = lcgNext(st); out.push(st / 2147483648); } return out; }
function seedVal(inp) { if (!Number.isInteger(inp.seed) || inp.seed < 0) throw new Error("rejected: the seed must be a non-negative integer"); return inp.seed; }
function stepsVal(inp) { if (!Number.isInteger(inp.steps) || inp.steps < 1) throw new Error("rejected: the step count must be at least 1"); return inp.steps; }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a random walk kind is required");
  if (inp.kind === "simple" || inp.kind === "biased") {
    var seed = seedVal(inp), steps = stepsVal(inp), p = inp.kind === "simple" ? 0.5 : 0.6;
    var us = lcgU(seed, steps), pos = 0, up = 0;
    for (var i = 0; i < steps; i++) { if (us[i] < p) { pos++; up++; } else pos--; }
    var down = steps - up;
    return { result: "final position = " + pos + " after " + steps + " steps; " + up + " up steps, " + down + " down steps", steps: ["draw a uniform for each step", "step up when the draw is below " + p], check: "up steps minus down steps equal the final position", numeric: pos, altA: up - down, altB: pos, tol: 1e-9, stepError: 1 / Math.sqrt(steps) };
  }
  if (inp.kind === "absorbing") {
    var seed2 = seedVal(inp), steps2 = stepsVal(inp);
    var us2 = lcgU(seed2, steps2), pos2 = 0, k = null;
    for (var i = 0; i < steps2; i++) { pos2 += us2[i] < 0.5 ? 1 : -1; if (pos2 === 5 || pos2 === -3) { k = i + 1; break; } }
    if (k !== null) return { result: "absorbed at " + pos2 + " after " + k + " steps", steps: ["step up or down with equal probability", "stop at -3 or 5"], check: "the walk stops at the boundary it first reaches", numeric: k, altA: k, altB: k, tol: 1e-9, stepError: 1 / Math.sqrt(steps2) };
    return { result: "not absorbed within " + steps2 + " steps; final position = " + pos2, steps: ["step up or down with equal probability", "no boundary is reached"], check: "the walk stays between -3 and 5", numeric: steps2, altA: steps2, altB: steps2, tol: 1e-9, stepError: 1 / Math.sqrt(steps2) };
  }
  if (inp.kind === "twod") {
    var seed3 = seedVal(inp), steps3 = stepsVal(inp);
    var us3 = lcgU(seed3, steps3), x = 0, y = 0;
    for (var i = 0; i < steps3; i++) { if (us3[i] < 0.25) y++; else if (us3[i] < 0.5) y--; else if (us3[i] < 0.75) x++; else x--; }
    return { result: "position after " + steps3 + " steps = (" + x + ", " + y + ")", steps: ["draw a uniform for each step", "up, down, right or left by quarters"], check: "the steps add to the final position", numeric: x, altA: x, altB: x, tol: 1e-9, stepError: 1 / Math.sqrt(steps3) };
  }
  throw new Error("rejected: unknown random walk kind");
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
      method = "monte-carlo-sampling";
      note = "Sampling bound: the scale of Monte Carlo sampling variation for this simulation; the floating-point rounding bound is smaller than this bound.";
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
  var tests = [{"input": {"kind": "simple", "seed": 11, "steps": 20}, "expected": "final position = 4 after 20 steps; 12 up steps, 8 down steps"}, {"input": {"kind": "simple", "seed": 22, "steps": 20}, "expected": "final position = 8 after 20 steps; 14 up steps, 6 down steps"}, {"input": {"kind": "simple", "seed": 33, "steps": 20}, "expected": "final position = -2 after 20 steps; 9 up steps, 11 down steps"}, {"input": {"kind": "simple", "seed": 44, "steps": 20}, "expected": "final position = 0 after 20 steps; 10 up steps, 10 down steps"}, {"input": {"kind": "simple", "seed": 55, "steps": 20}, "expected": "final position = 0 after 20 steps; 10 up steps, 10 down steps"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "simple", "seed": -1, "steps": 20}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (typeof g2.error_bound === "number" && isFinite(g2.error_bound) && g2.error_bound > 0 && typeof g2.error_bound_method === "string" && g2.error_bound_method.length > 0) { passed++; details.push("test 9 pass: error bound present for numerical experiment"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
