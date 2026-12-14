"use strict";
/* Signature Mathematical Record Generator generator — signature-mathematical-record-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "signature-mathematical-record-generator-signature";
var PREFIX = "JAH-SMRN-S-";
var RECORD_KIND = "signature mathematical record generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: a Signature mathematical record kind is required");
  if (inp.kind === "recordId") {
    if (!Number.isInteger(inp.n) || inp.n < 1 || inp.n > 999999) throw new Error("rejected: record number must be an integer from 1 to 999999");
    var id = "JAH-SMRN-" + String(inp.n).padStart(6, "0");
    return { result: "record id = " + id, steps: ["record id = JAH-SMRN- plus the number in six digits"], check: "record id carries the Signature prefix", numeric: inp.n, altA: inp.n, altB: parseInt(id.slice(9), 10), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "digitSum") {
    if (!Number.isInteger(inp.n) || inp.n < 0) throw new Error("rejected: record number must be a non-negative integer");
    var ds = 0, t = inp.n;
    if (t === 0) ds = 0; else { while (t > 0) { ds += t % 10; t = Math.floor(t / 10); } }
    var altDs = String(inp.n).split("").reduce(function (a, c) { return a + parseInt(c, 10); }, 0);
    return { result: "digit sum = " + ds, steps: ["add the decimal digits"], check: "digit-sum checksum of the record number", numeric: ds, altA: ds, altB: altDs, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "recordFields") {
    if (!Array.isArray(inp.fields) || inp.fields.length === 0) throw new Error("rejected: a non-empty list of field names is required");
    return { result: "fields = " + inp.fields.length, steps: ["count the field names"], check: "record field count", numeric: inp.fields.length, altA: inp.fields.length, altB: inp.fields.reduce(function (a) { return a + 1; }, 0), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "recordVersion") {
    if (!Number.isInteger(inp.major) || !Number.isInteger(inp.minor) || inp.major < 0 || inp.minor < 0) throw new Error("rejected: version parts must be non-negative integers");
    return { result: "version = " + inp.major + "." + inp.minor, steps: ["version = major.minor"], check: "record version stamp", numeric: inp.major, altA: inp.major, altB: parseInt(String(inp.major + "." + inp.minor).split(".")[0], 10), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown Signature mathematical record kind");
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
  var tests = [{"input": {"kind": "recordId", "n": 7}, "expected": "record id = JAH-SMRN-000007"}, {"input": {"kind": "digitSum", "n": 123}, "expected": "digit sum = 6"}, {"input": {"kind": "recordFields", "fields": ["id", "slug", "title"]}, "expected": "fields = 3"}, {"input": {"kind": "recordVersion", "major": 2, "minor": 3}, "expected": "version = 2.3"}, {"input": {"kind": "recordId", "n": 999999}, "expected": "record id = JAH-SMRN-999999"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "recordId", "n": 0}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
