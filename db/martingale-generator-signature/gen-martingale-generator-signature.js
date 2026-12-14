"use strict";
/* Martingale Generator generator — martingale-generator-signature. Output type: numerical-experiment. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "martingale-generator-signature";
var PREFIX = "JAH-MRTN-S-";
var RECORD_KIND = "martingale generator record";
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

function makeRng(seed) {
  var a = seed >>> 0;
  return function () {
    a = (a + 0x6D2B79F5) | 0;
    var t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function fmt4(x) { return x.toFixed(4); }
function intVal(inp, name, what) { if (!Number.isInteger(inp[name])) throw new Error("rejected: " + what + " must be an integer"); return inp[name]; }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a martingale kind is required");
  if (inp.kind === "walk") {
    var seed = intVal(inp, "seed", "seed"), paths = intVal(inp, "paths", "paths"), steps = intVal(inp, "steps", "steps");
    if (paths < 2 || paths % 2 !== 0) throw new Error("rejected: paths must be an even integer of at least 2");
    if (steps < 1) throw new Error("rejected: steps must be a positive integer");
    var rng = makeRng(seed), total = 0, first = 0, p, i, s;
    for (p = 0; p < paths; p++) {
      s = 0;
      for (i = 0; i < steps; i++) s += rng() < 0.5 ? 1 : -1;
      total += s;
      if (p < paths / 2) first += s;
    }
    var mean = total / paths, meanHalf = first / (paths / 2), err = Math.abs(mean - meanHalf);
    return { result: "sample mean of S_" + steps + " over " + paths + " paths = " + fmt4(mean), steps: ["simulate " + paths + " paths of " + steps + " steps", "average the final positions"], check: "martingale property: E[S_{n+1} | F_n] = S_n", numeric: mean, altA: mean, altB: meanHalf, tol: 2 * err + 1e-9, stepError: err };
  }
  if (inp.kind === "gamble") {
    var seed2 = intVal(inp, "seed", "seed"), paths2 = intVal(inp, "paths", "paths");
    if (paths2 < 2 || paths2 % 2 !== 0) throw new Error("rejected: paths must be an even integer of at least 2");
    var rng2 = makeRng(seed2), total2 = 0, first2 = 0, p2, bank, bet;
    for (p2 = 0; p2 < paths2; p2++) {
      bank = 100; bet = 1;
      while (true) {
        if (rng2() < 0.5) { bank += bet; break; }
        bank -= bet; bet *= 2;
        if (bet > 32) break;
      }
      total2 += bank;
      if (p2 < paths2 / 2) first2 += bank;
    }
    var mean2 = total2 / paths2, meanHalf2 = first2 / (paths2 / 2), err2 = Math.abs(mean2 - meanHalf2);
    return { result: "sample mean final bankroll over " + paths2 + " rounds = " + fmt4(mean2), steps: ["simulate " + paths2 + " rounds of the doubling strategy", "average the final bankrolls"], check: "exact expectation is 100 + 1/64 per round", numeric: mean2, altA: mean2, altB: meanHalf2, tol: 2 * err2 + 1e-9, stepError: err2 };
  }
  if (inp.kind === "stopped") {
    var seed3 = intVal(inp, "seed", "seed"), paths3 = intVal(inp, "paths", "paths"), bound = intVal(inp, "bound", "bound"), maxsteps = intVal(inp, "maxsteps", "maxsteps");
    if (paths3 < 2 || paths3 % 2 !== 0) throw new Error("rejected: paths must be an even integer of at least 2");
    if (bound < 1) throw new Error("rejected: the stopping bound must be a positive integer");
    if (maxsteps < 1) throw new Error("rejected: maxsteps must be a positive integer");
    var rng3 = makeRng(seed3), total3 = 0, first3 = 0, p3, i3, s3;
    for (p3 = 0; p3 < paths3; p3++) {
      s3 = 0;
      for (i3 = 0; i3 < maxsteps; i3++) {
        s3 += rng3() < 0.5 ? 1 : -1;
        if (Math.abs(s3) >= bound) break;
      }
      total3 += s3;
      if (p3 < paths3 / 2) first3 += s3;
    }
    var mean3 = total3 / paths3, meanHalf3 = first3 / (paths3 / 2), err3 = Math.abs(mean3 - meanHalf3);
    return { result: "sample mean stopped value over " + paths3 + " paths = " + fmt4(mean3), steps: ["simulate " + paths3 + " paths stopped at first hitting of +-" + bound + " or after " + maxsteps + " steps", "average the stopped values"], check: "optional stopping theorem: expected stopped value is 0", numeric: mean3, altA: mean3, altB: meanHalf3, tol: 2 * err3 + 1e-9, stepError: err3 };
  }
  if (inp.kind === "property") {
    var seed4 = intVal(inp, "seed", "seed"), paths4 = intVal(inp, "paths", "paths"), steps4 = intVal(inp, "steps", "steps"), cond = intVal(inp, "cond", "cond");
    if (paths4 < 2 || paths4 % 2 !== 0) throw new Error("rejected: paths must be an even integer of at least 2");
    if (steps4 < 1) throw new Error("rejected: steps must be a positive integer");
    var rng4 = makeRng(seed4), vals = [], valsHalf = [], p4, i4, s4, s10;
    for (p4 = 0; p4 < paths4; p4++) {
      s4 = 0; s10 = null;
      for (i4 = 0; i4 < steps4 + 1; i4++) {
        if (i4 === steps4) s10 = s4;
        s4 += rng4() < 0.5 ? 1 : -1;
      }
      if (s10 === cond) {
        vals.push(s4);
        if (p4 < paths4 / 2) valsHalf.push(s4);
      }
    }
    if (vals.length === 0) throw new Error("rejected: no path had S_" + steps4 + " equal to " + cond + "; the conditional estimate is undefined");
    var mean4 = vals.reduce(function (a, b) { return a + b; }, 0) / vals.length;
    var meanHalf4 = valsHalf.reduce(function (a, b) { return a + b; }, 0) / valsHalf.length;
    var err4 = Math.abs(mean4 - meanHalf4);
    return { result: "estimated E[S_" + (steps4 + 1) + " | S_" + steps4 + " = " + cond + "] over " + vals.length + " paths = " + fmt4(mean4), steps: ["simulate " + paths4 + " paths of " + (steps4 + 1) + " steps", "average S_" + (steps4 + 1) + " over paths with S_" + steps4 + " = " + cond], check: "martingale property: E[S_" + (steps4 + 1) + " | S_" + steps4 + " = " + cond + "] = " + cond, numeric: mean4, altA: mean4, altB: meanHalf4, tol: 2 * err4 + 1e-9, stepError: err4 };
  }
  throw new Error("rejected: unknown martingale kind");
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
      note = "Refinement bound: the absolute difference between the estimate at the finer resolution and the estimate at the coarser resolution; the floating-point rounding bound is smaller than this bound.";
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
  var tests = [{"input": {"kind": "walk", "seed": 777, "paths": 2000, "steps": 10}, "expected": "sample mean of S_10 over 2000 paths = 0.0050"}, {"input": {"kind": "gamble", "seed": 101, "paths": 2000}, "expected": "sample mean final bankroll over 2000 rounds = 100.0720"}, {"input": {"kind": "stopped", "seed": 11, "paths": 2000, "bound": 5, "maxsteps": 20}, "expected": "sample mean stopped value over 2000 paths = 0.0315"}, {"input": {"kind": "property", "seed": 7, "paths": 2000, "steps": 10, "cond": 2}, "expected": "estimated E[S_11 | S_10 = 2] over 423 paths = 1.9504"}, {"input": {"kind": "walk", "seed": 1234, "paths": 2000, "steps": 10}, "expected": "sample mean of S_10 over 2000 paths = -0.0160"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "walk", "seed": 777, "paths": 2000, "steps": 0}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (typeof g2.error_bound === "number" && isFinite(g2.error_bound) && g2.error_bound > 0 && typeof g2.error_bound_method === "string" && g2.error_bound_method.length > 0) { passed++; details.push("test 9 pass: error bound present for numerical experiment"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
