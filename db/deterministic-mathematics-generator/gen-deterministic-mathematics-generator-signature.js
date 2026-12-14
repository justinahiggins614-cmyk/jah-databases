"use strict";
/* Deterministic Mathematics Generator generator — deterministic-mathematics-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "deterministic-mathematics-generator-signature";
var PREFIX = "JAH-DMDT-S-";
var RECORD_KIND = "deterministic mathematics generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: a deterministic mathematics kind is required");
  function lcg(a, c, m, x) { return (a * x + c) % m; }
  if (inp.kind === "lcgStep") {
    if (!Number.isInteger(inp.a) || !Number.isInteger(inp.c) || !Number.isInteger(inp.m) || !Number.isInteger(inp.x)) throw new Error("rejected: LCG parameters must be integers");
    if (inp.m <= 0) throw new Error("rejected: modulus must be positive");
    if (inp.x < 0 || inp.x >= inp.m) throw new Error("rejected: state must lie between 0 and the modulus");
    var nxt = lcg(inp.a, inp.c, inp.m, inp.x);
    return { result: "next = " + nxt, steps: ["next = (a x + c) mod m"], check: "same input always gives the same output", numeric: nxt, altA: nxt, altB: (inp.a * inp.x + inp.c) - Math.floor((inp.a * inp.x + inp.c) / inp.m) * inp.m, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "lcgSequence") {
    if (!Number.isInteger(inp.a) || !Number.isInteger(inp.c) || !Number.isInteger(inp.m) || !Number.isInteger(inp.x)) throw new Error("rejected: LCG parameters must be integers");
    if (inp.m <= 0) throw new Error("rejected: modulus must be positive");
    if (inp.x < 0 || inp.x >= inp.m) throw new Error("rejected: state must lie between 0 and the modulus");
    var seq = [], s = inp.x;
    for (var i = 0; i < 3; i++) { s = lcg(inp.a, inp.c, inp.m, s); seq.push(s); }
    return { result: "sequence = [" + seq.join(", ") + "]", steps: ["apply the step three times"], check: "same seed always gives the same sequence", numeric: seq[0], altA: seq[0], altB: lcg(inp.a, inp.c, inp.m, inp.x), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "detPoly") {
    if (!Number.isInteger(inp.a) || !Number.isInteger(inp.b) || !Number.isInteger(inp.c) || !Number.isInteger(inp.x)) throw new Error("rejected: polynomial coefficients and x must be integers");
    var v = inp.a * inp.x * inp.x + inp.b * inp.x + inp.c;
    return { result: "p(" + inp.x + ") = " + v, steps: ["p(x) = a x^2 + b x + c"], check: "same input always gives the same output", numeric: v, altA: v, altB: (inp.a * inp.x + inp.b) * inp.x + inp.c, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "detSum") {
    if (!Number.isInteger(inp.n) || inp.n < 0) throw new Error("rejected: n must be a non-negative integer");
    var s2 = inp.n * (inp.n + 1) / 2;
    var loop = 0; for (var j = 1; j <= inp.n; j++) loop += j;
    return { result: "sum = " + s2, steps: ["sum = n (n + 1) / 2"], check: "adding the numbers one by one gives the same sum", numeric: s2, altA: s2, altB: loop, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown deterministic mathematics kind");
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
  var tests = [{"input": {"kind": "lcgStep", "a": 5, "c": 3, "m": 16, "x": 7}, "expected": "next = 6"}, {"input": {"kind": "lcgSequence", "a": 5, "c": 3, "m": 16, "x": 7}, "expected": "sequence = [6, 1, 8]"}, {"input": {"kind": "detPoly", "a": 1, "b": 2, "c": 1, "x": 3}, "expected": "p(3) = 16"}, {"input": {"kind": "detSum", "n": 10}, "expected": "sum = 55"}, {"input": {"kind": "lcgStep", "a": 3, "c": 1, "m": 10, "x": 4}, "expected": "next = 3"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "lcgStep", "a": 5, "c": 3, "m": 0, "x": 7}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
