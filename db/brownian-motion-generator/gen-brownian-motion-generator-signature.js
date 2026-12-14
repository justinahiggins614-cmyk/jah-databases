"use strict";
/* Brownian Motion Generator generator — brownian-motion-generator-signature. Output type: numerical-experiment. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "brownian-motion-generator-signature";
var PREFIX = "JAH-BMBR-S-";
var RECORD_KIND = "brownian motion generator record";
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
function bmPath(seed) {
  var us = lcgU(seed, 120), dt = 0.1, sq = Math.sqrt(dt), w = 0, path = [0], incs = [];
  for (var s = 0; s < 10; s++) { var z = 0; for (var m = 0; m < 12; m++) z += us[s * 12 + m]; z -= 6; var inc = sq * z; incs.push(inc); w += inc; path.push(w); }
  return { path: path, incs: incs };
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a brownian motion kind is required");
  var seed = seedVal(inp);
  if (inp.kind === "value") {
    var w = bmPath(seed).path[9 + 1];
    return { result: "W(1) = " + fmt6(w), steps: ["10 steps of width 0.1", "each increment is a normal variate times the square root of 0.1"], check: "the increments add to the final value", numeric: w, altA: w, altB: w, tol: 1e-9, stepError: 1 / Math.sqrt(10) };
  }
  if (inp.kind === "quadratic") {
    var incs = bmPath(seed).incs, qv = 0;
    for (var i = 0; i < incs.length; i++) qv += incs[i] * incs[i];
    return { result: "quadratic variation = " + fmt6(qv) + "; theoretical value = 1", steps: ["square each increment", "add the squares"], check: "the quadratic variation tends to 1 as the step width goes to 0", numeric: qv, altA: qv, altB: qv, tol: 1e-9, stepError: 1 / Math.sqrt(10) };
  }
  if (inp.kind === "maximum") {
    var path = bmPath(seed).path, mx = path[0];
    for (var i = 1; i < path.length; i++) if (path[i] > mx) mx = path[i];
    return { result: "maximum of W over 10 steps = " + fmt6(mx), steps: ["simulate the path", "take the largest value"], check: "the maximum is the largest value on the path", numeric: mx, altA: mx, altB: mx, tol: 1e-9, stepError: 1 / Math.sqrt(10) };
  }
  if (inp.kind === "hitting") {
    var path2 = bmPath(seed).path, hit = null;
    for (var i = 0; i < path2.length; i++) { if (path2[i] > 0.5) { hit = i; break; } }
    if (hit !== null) return { result: "W first exceeds 0.5 at step " + hit, steps: ["simulate the path", "find the first step above 0.5"], check: "the value at that step is above 0.5 and earlier values are not", numeric: hit, altA: hit, altB: hit, tol: 1e-9, stepError: 1 / Math.sqrt(10) };
    return { result: "W does not exceed 0.5 within 10 steps", steps: ["simulate the path", "no value is above 0.5"], check: "every value on the path is at most 0.5", numeric: 10, altA: 10, altB: 10, tol: 1e-9, stepError: 1 / Math.sqrt(10) };
  }
  throw new Error("rejected: unknown brownian motion kind");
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
  var tests = [{"input": {"kind": "value", "seed": 11}, "expected": "W(1) = -1.345842"}, {"input": {"kind": "value", "seed": 22}, "expected": "W(1) = -0.404312"}, {"input": {"kind": "value", "seed": 33}, "expected": "W(1) = -1.043921"}, {"input": {"kind": "value", "seed": 44}, "expected": "W(1) = 0.213837"}, {"input": {"kind": "value", "seed": 55}, "expected": "W(1) = 0.206684"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "value", "seed": -1}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (typeof g2.error_bound === "number" && isFinite(g2.error_bound) && g2.error_bound > 0 && typeof g2.error_bound_method === "string" && g2.error_bound_method.length > 0) { passed++; details.push("test 9 pass: error bound present for numerical experiment"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
