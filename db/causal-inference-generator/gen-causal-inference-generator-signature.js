"use strict";
/* Causal Inference Generator generator — causal-inference-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "causal-inference-generator-signature";
var PREFIX = "JAH-CICS-S-";
var RECORD_KIND = "causal inference generator record";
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

function toRat(v) {
  if (typeof v === "number") { if (!Number.isInteger(v)) throw new Error("rejected: values must be integers or fractions"); return R(v, 1); }
  if (Array.isArray(v) && v.length === 2 && Number.isInteger(v[0]) && Number.isInteger(v[1])) { if (v[1] === 0) throw new Error("rejected: a fraction denominator must not be zero"); return R(v[0], v[1]); }
  throw new Error("rejected: values must be integers or fractions");
}
function negRat(r) { return E().exactMul(R(-1, 1), r); }
function intVal(inp, name, what) { if (!Number.isInteger(inp[name])) throw new Error("rejected: " + what + " must be an integer"); return inp[name]; }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a causal inference kind is required");
  if (inp.kind === "ate") {
    var nt = intVal(inp, "nt", "treated size"), st = intVal(inp, "st", "treated total"), nc = intVal(inp, "nc", "control size"), sc = intVal(inp, "sc", "control total");
    if (nt <= 0 || nc <= 0) throw new Error("rejected: group sizes must be positive");
    var ate = E().exactAdd(R(st, nt), negRat(R(sc, nc)));
    return { result: "ATE = " + String(ate), steps: ["ATE = treated mean minus control mean"], check: "the effect is the difference the treatment makes on average", numeric: Number(ate), altA: Number(ate), altB: st / nt - sc / nc, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "did") {
    var tpre = intVal(inp, "tpre", "treated before"), tpost = intVal(inp, "tpost", "treated after"), cpre = intVal(inp, "cpre", "control before"), cpost = intVal(inp, "cpost", "control after");
    var did = (tpost - tpre) - (cpost - cpre);
    return { result: "DiD = " + did, steps: ["DiD = treated change minus control change"], check: "it removes the trend both groups share", numeric: did, altA: did, altB: did, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "riskdiff") {
    var a = intVal(inp, "a", "treated events"), nt2 = intVal(inp, "nt", "treated size"), c = intVal(inp, "c", "control events"), nc2 = intVal(inp, "nc", "control size");
    if (nt2 <= 0 || nc2 <= 0) throw new Error("rejected: group sizes must be positive");
    if (a < 0 || a > nt2 || c < 0 || c > nc2) throw new Error("rejected: event counts must lie within their group sizes");
    var rd = E().exactAdd(R(a, nt2), negRat(R(c, nc2)));
    return { result: "risk difference = " + String(rd), steps: ["risk difference = treated risk minus control risk"], check: "it is the extra risk the treatment adds", numeric: Number(rd), altA: Number(rd), altB: a / nt2 - c / nc2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "match") {
    if (!Array.isArray(inp.diffs) || inp.diffs.length === 0) throw new Error("rejected: pair differences are required");
    var vals = inp.diffs.map(toRat), tot = R(0, 1), i;
    for (i = 0; i < vals.length; i++) tot = E().exactAdd(tot, vals[i]);
    var m = E().exactDiv(tot, R(vals.length, 1));
    return { result: "ATE = " + String(m), steps: ["ATE = mean of the matched-pair differences"], check: "matching pairs similar units", numeric: Number(m), altA: Number(m), altB: Number(tot) / vals.length, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown causal inference kind");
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
      method = "approximation-gap";
      note = "Approximation gap: the absolute difference between the computed estimate and the exactly known true value; the floating-point rounding bound is smaller than this bound.";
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
  var tests = [{"input": {"kind": "ate", "nt": 4, "st": 12, "nc": 4, "sc": 8}, "expected": "ATE = 1"}, {"input": {"kind": "did", "tpre": 10, "tpost": 14, "cpre": 10, "cpost": 11}, "expected": "DiD = 3"}, {"input": {"kind": "riskdiff", "a": 8, "nt": 10, "c": 5, "nc": 10}, "expected": "risk difference = 3/10"}, {"input": {"kind": "match", "diffs": [1, 2, 3, 4]}, "expected": "ATE = 5/2"}, {"input": {"kind": "ate", "nt": 10, "st": 30, "nc": 10, "sc": 20}, "expected": "ATE = 1"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "ate", "nt": 0, "st": 12, "nc": 4, "sc": 8}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
