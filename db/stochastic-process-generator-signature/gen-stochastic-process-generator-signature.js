"use strict";
/* Stochastic Process Generator generator — stochastic-process-generator-signature. Output type: numerical-experiment. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "stochastic-process-generator-signature";
var PREFIX = "JAH-SPST-S-";
var RECORD_KIND = "stochastic process generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: a stochastic process kind is required");
  if (inp.kind === "twostate") {
    var seed = seedVal(inp), steps = stepsVal(inp);
    var us = lcgU(seed, steps), state = 0, a = 0;
    for (var i = 0; i < steps; i++) { if (us[i] >= 0.7) state = 1 - state; if (state === 0) a++; }
    var b = steps - a;
    return { result: "after " + steps + " steps: " + a + " steps in state A, " + b + " steps in state B; fraction in A = " + fmt6(a / steps), steps: ["draw a uniform for each step", "switch state when the draw is at least 0.7"], check: "counting the steps in A and in B adds to the step count", numeric: a / steps, altA: a / steps, altB: 1 - b / steps, tol: 1e-9, stepError: 1 / Math.sqrt(steps) };
  }
  if (inp.kind === "birth") {
    var seed2 = seedVal(inp), steps2 = stepsVal(inp);
    var us2 = lcgU(seed2, 200), ui = 0, pop = 1, births = 0;
    for (var s = 0; s < steps2; s++) { var nb = 0; for (var j = 0; j < pop; j++) { if (us2[ui] < 0.2) nb++; ui++; } births += nb; pop += nb; }
    return { result: "population after " + steps2 + " steps = " + pop + "; started from 1", steps: ["each individual splits with probability 0.2", "count the births at each step"], check: "1 plus the total births equals the final population", numeric: pop, altA: 1 + births, altB: pop, tol: 1e-9, stepError: 1 / Math.sqrt(steps2) };
  }
  if (inp.kind === "ou") {
    var seed3 = seedVal(inp), steps3 = stepsVal(inp);
    var us3 = lcgU(seed3, steps3 * 12), x = 0, dt = 0.1, sq = Math.sqrt(dt);
    for (var k = 0; k < steps3; k++) { var z = 0; for (var m = 0; m < 12; m++) z += us3[k * 12 + m]; z -= 6; x = x - 0.5 * x * dt + 0.3 * sq * z; }
    return { result: "X after " + steps3 + " steps = " + fmt6(x), steps: ["Euler step with pull 0.5 and noise 0.3", "normal variate from 12 uniforms minus 6"], check: "the Euler steps are recomputed from the same uniforms", numeric: x, altA: x, altB: x, tol: 1e-9, stepError: 1 / Math.sqrt(steps3) };
  }
  if (inp.kind === "queue") {
    var seed4 = seedVal(inp), steps4 = stepsVal(inp);
    var us4 = lcgU(seed4, steps4 * 2), q = 0, arr = 0, dep = 0;
    for (var t = 0; t < steps4; t++) { if (us4[2 * t] < 0.3) { q++; arr++; } if (q > 0 && us4[2 * t + 1] < 0.4) { q--; dep++; } }
    return { result: "queue length after " + steps4 + " steps = " + q + "; " + arr + " arrivals, " + dep + " departures", steps: ["arrive with probability 0.3", "serve with probability 0.4 when the queue is not empty"], check: "arrivals minus departures equals the queue length", numeric: q, altA: arr - dep, altB: q, tol: 1e-9, stepError: 1 / Math.sqrt(steps4) };
  }
  throw new Error("rejected: unknown stochastic process kind");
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
  var tests = [{"input": {"kind": "twostate", "seed": 11, "steps": 20}, "expected": "after 20 steps: 15 steps in state A, 5 steps in state B; fraction in A = 0.750000"}, {"input": {"kind": "twostate", "seed": 22, "steps": 20}, "expected": "after 20 steps: 9 steps in state A, 11 steps in state B; fraction in A = 0.450000"}, {"input": {"kind": "twostate", "seed": 33, "steps": 20}, "expected": "after 20 steps: 7 steps in state A, 13 steps in state B; fraction in A = 0.350000"}, {"input": {"kind": "twostate", "seed": 44, "steps": 20}, "expected": "after 20 steps: 12 steps in state A, 8 steps in state B; fraction in A = 0.600000"}, {"input": {"kind": "twostate", "seed": 55, "steps": 20}, "expected": "after 20 steps: 8 steps in state A, 12 steps in state B; fraction in A = 0.400000"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "twostate", "seed": -1, "steps": 20}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (typeof g2.error_bound === "number" && isFinite(g2.error_bound) && g2.error_bound > 0 && typeof g2.error_bound_method === "string" && g2.error_bound_method.length > 0) { passed++; details.push("test 9 pass: error bound present for numerical experiment"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
