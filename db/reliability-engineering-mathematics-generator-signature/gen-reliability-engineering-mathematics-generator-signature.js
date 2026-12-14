"use strict";
/* Reliability Engineering Mathematics Generator generator — reliability-engineering-mathematics-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "reliability-engineering-mathematics-generator-signature";
var PREFIX = "JAH-REMR-S-";
var RECORD_KIND = "reliability engineering mathematics generator record";
var OUTPUT_TYPE = "exact";
function E() { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines; }
function R(n, d) { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines.Rational(n, d); }

function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a reliability kind is required");
  function frac(n, d, w) { if (!Number.isInteger(n) || !Number.isInteger(d)) throw new Error("rejected: " + w + " must be a fraction of integers"); if (d === 0) throw new Error("rejected: " + w + " denominator must not be zero"); return R(n, d); }
  if (inp.kind === "series") {
    if (!Array.isArray(inp.parts) || inp.parts.length === 0) throw new Error("rejected: a non-empty list of component reliabilities is required");
    var Rr = R(1, 1);
    for (var i = 0; i < inp.parts.length; i++) {
      var f = frac(inp.parts[i][0], inp.parts[i][1], "component reliability");
      if (Number(f) <= 0 || Number(f) > 1) throw new Error("rejected: component reliability must lie between 0 and 1");
      Rr = E().exactMul(Rr, f);
    }
    var alt = 1;
    for (var j = 0; j < inp.parts.length; j++) alt *= inp.parts[j][0] / inp.parts[j][1];
    return { result: "R = " + String(Rr), steps: ["R = product of the component reliabilities"], check: "series system reliability", numeric: Number(Rr), altA: Number(Rr), altB: alt, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "parallel") {
    if (!Array.isArray(inp.parts) || inp.parts.length === 0) throw new Error("rejected: a non-empty list of component reliabilities is required");
    var F = R(1, 1);
    for (var i2 = 0; i2 < inp.parts.length; i2++) {
      var f2 = frac(inp.parts[i2][0], inp.parts[i2][1], "component reliability");
      if (Number(f2) <= 0 || Number(f2) > 1) throw new Error("rejected: component reliability must lie between 0 and 1");
      F = E().exactMul(F, E().exactAdd(R(1, 1), E().exactMul(R(-1, 1), f2)));
    }
    var Rp = E().exactAdd(R(1, 1), E().exactMul(R(-1, 1), F));
    var altF = 1;
    for (var j2 = 0; j2 < inp.parts.length; j2++) altF *= 1 - inp.parts[j2][0] / inp.parts[j2][1];
    return { result: "R = " + String(Rp), steps: ["failure probability = product of the component failure probabilities", "R = 1 - failure probability"], check: "parallel system reliability", numeric: Number(Rp), altA: Number(Rp), altB: 1 - altF, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "mtbf") {
    if (!Number.isInteger(inp.total) || !Number.isInteger(inp.failures)) throw new Error("rejected: total hours and failures must be integers");
    if (inp.total <= 0) throw new Error("rejected: total hours must be positive");
    if (inp.failures <= 0) throw new Error("rejected: failures must be positive");
    var mtbf = R(inp.total, inp.failures);
    return { result: "MTBF = " + String(mtbf) + " hours", steps: ["MTBF = total hours / failures"], check: "mean time between failures", numeric: Number(mtbf), altA: Number(mtbf), altB: inp.total / inp.failures, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "availability") {
    var mtbf2 = frac(inp.mtbfNum, inp.mtbfDen, "MTBF");
    var mttr = frac(inp.mttrNum, inp.mttrDen, "MTTR");
    if (Number(mtbf2) <= 0 || Number(mttr) <= 0) throw new Error("rejected: MTBF and MTTR must be positive");
    var A = E().exactDiv(mtbf2, E().exactAdd(mtbf2, mttr));
    return { result: "A = " + String(A), steps: ["A = MTBF / (MTBF + MTTR)"], check: "system availability", numeric: Number(A), altA: Number(A), altB: Number(mtbf2) / (Number(mtbf2) + Number(mttr)), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown reliability kind");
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
    method = solved.errorMethod || "floating-point";
    note = solved.errorNote || "Floating-point rounding bound from the shared errorBound engine (one unit in the last place of an IEEE-754 double); model idealizations are not part of this bound.";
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
  var tests = [{"input": {"kind": "series", "parts": [[9, 10], [4, 5], [5, 6]]}, "expected": "R = 3/5"}, {"input": {"kind": "parallel", "parts": [[1, 2], [1, 2]]}, "expected": "R = 3/4"}, {"input": {"kind": "mtbf", "total": 1000, "failures": 4}, "expected": "MTBF = 250 hours"}, {"input": {"kind": "availability", "mtbfNum": 9, "mtbfDen": 1, "mttrNum": 1, "mttrDen": 1}, "expected": "A = 9/10"}, {"input": {"kind": "series", "parts": [[1, 2], [2, 3], [3, 4]]}, "expected": "R = 1/4"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "mtbf", "total": 100, "failures": 0}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
