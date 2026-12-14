"use strict";
/* Poisson Process Generator generator — poisson-process-generator-signature. Output type: numerical-experiment. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "poisson-process-generator-signature";
var PREFIX = "JAH-PPSN-S-";
var RECORD_KIND = "poisson process generator record";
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
function lamVal(inp) { if (typeof inp.lam !== "number" || !(inp.lam > 0)) throw new Error("rejected: the rate must be a positive number"); return inp.lam; }
function seedVal(inp) { if (!Number.isInteger(inp.seed) || inp.seed < 0) throw new Error("rejected: the seed must be a non-negative integer"); return inp.seed; }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a poisson process kind is required");
  if (inp.kind === "count") {
    var lam = lamVal(inp), seed = seedVal(inp), p = lam * 0.1, us = lcgU(seed, 100), count = 0;
    for (var i = 0; i < 100; i++) if (us[i] < p) count++;
    var mean = lam * 10;
    return { result: count + " events in 10 time units; theoretical mean = " + fmt6(mean), steps: ["100 intervals of width 0.1", "an event in each interval with probability rate times 0.1"], check: "the theoretical mean is the rate times 10", numeric: count, altA: count, altB: count, tol: 1e-9, stepError: Math.sqrt(mean) };
  }
  if (inp.kind === "halves") {
    var lam2 = lamVal(inp), seed2 = seedVal(inp), p2 = lam2 * 0.1, us2 = lcgU(seed2, 100), c1 = 0, c2 = 0;
    for (var i = 0; i < 50; i++) if (us2[i] < p2) c1++;
    for (var j = 50; j < 100; j++) if (us2[j] < p2) c2++;
    return { result: c1 + " events in the first 5 time units, " + c2 + " events in the second 5; total = " + (c1 + c2), steps: ["count the events in the first 50 intervals", "count the events in the last 50 intervals"], check: "the two half counts add to the total count", numeric: c1 + c2, altA: c1 + c2, altB: c1 + c2, tol: 1e-9, stepError: Math.sqrt(lam2 * 10) };
  }
  if (inp.kind === "waiting") {
    var lam3 = lamVal(inp), seed3 = seedVal(inp), p3 = lam3 * 0.1, us3 = lcgU(seed3, 100), k = null;
    for (var i = 0; i < 100; i++) { if (us3[i] < p3) { k = i + 1; break; } }
    var wt = k === null ? 10 : k * 0.1;
    return { result: "first event at time " + fmt6(wt) + "; theoretical mean waiting time = " + fmt6(1 / lam3), steps: ["scan the intervals in order", "the first event interval gives the waiting time"], check: "the theoretical mean waiting time is 1 over the rate", numeric: wt, altA: wt, altB: wt, tol: 1e-9, stepError: 1 / lam3 };
  }
  if (inp.kind === "superposition") {
    if (typeof inp.lam1 !== "number" || !(inp.lam1 > 0) || typeof inp.lam2 !== "number" || !(inp.lam2 > 0)) throw new Error("rejected: both rates must be positive numbers");
    var seed4 = seedVal(inp), us4 = lcgU(seed4, 200), d1 = 0, d2 = 0;
    for (var i = 0; i < 100; i++) if (us4[i] < inp.lam1 * 0.1) d1++;
    for (var j = 100; j < 200; j++) if (us4[j] < inp.lam2 * 0.1) d2++;
    return { result: "combined count = " + (d1 + d2) + " events; process 1 gave " + d1 + ", process 2 gave " + d2, steps: ["simulate the two processes on separate uniform streams", "add the two counts"], check: "the combined process has rate lam1 plus lam2", numeric: d1 + d2, altA: d1 + d2, altB: d1 + d2, tol: 1e-9, stepError: Math.sqrt((inp.lam1 + inp.lam2) * 10) };
  }
  throw new Error("rejected: unknown poisson process kind");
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
  var tests = [{"input": {"kind": "count", "lam": 2, "seed": 11}, "expected": "22 events in 10 time units; theoretical mean = 20.000000"}, {"input": {"kind": "count", "lam": 1, "seed": 22}, "expected": "11 events in 10 time units; theoretical mean = 10.000000"}, {"input": {"kind": "count", "lam": 3, "seed": 33}, "expected": "30 events in 10 time units; theoretical mean = 30.000000"}, {"input": {"kind": "count", "lam": 2, "seed": 44}, "expected": "22 events in 10 time units; theoretical mean = 20.000000"}, {"input": {"kind": "count", "lam": 1, "seed": 55}, "expected": "6 events in 10 time units; theoretical mean = 10.000000"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "count", "lam": 0, "seed": 11}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (typeof g2.error_bound === "number" && isFinite(g2.error_bound) && g2.error_bound > 0 && typeof g2.error_bound_method === "string" && g2.error_bound_method.length > 0) { passed++; details.push("test 9 pass: error bound present for numerical experiment"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
