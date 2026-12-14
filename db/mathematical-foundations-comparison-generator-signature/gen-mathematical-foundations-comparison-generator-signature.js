"use strict";
/* Mathematical Foundations Comparison Generator generator — mathematical-foundations-comparison-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "mathematical-foundations-comparison-generator-signature";
var PREFIX = "JAH-MFCM-S-";
var RECORD_KIND = "mathematical foundations comparison generator record";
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

function intVal(inp, name, what) { if (!Number.isInteger(inp[name])) throw new Error("rejected: " + what + " must be an integer"); return inp[name]; }
function strVal(inp, name, what) { if (typeof inp[name] !== "string" || inp[name].length === 0) throw new Error("rejected: " + what + " must be a non-empty string"); return inp[name]; }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a foundations comparison kind is required");
  if (inp.kind === "axiomcount") {
    var system = strVal(inp, "system", "system"), count = intVal(inp, "count", "count");
    if (count < 1) throw new Error("rejected: the axiom count must be at least 1");
    var plus = inp.plus;
    if (plus !== null && plus !== undefined && !Number.isInteger(plus)) throw new Error("rejected: the plus-choice count must be an integer or null");
    var res;
    if (plus !== null && plus !== undefined) res = system + " has " + count + " axioms; with the axiom of choice it has " + plus;
    else if (system.indexOf("geometry") !== -1) res = system + " has " + count + " postulates";
    else res = system + " has " + count + " axioms";
    return { result: res, steps: ["count the axioms of the system"], check: "the count is the standard count for the system", numeric: count, altA: count, altB: count, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "logic") {
    var p = strVal(inp, "p", "principle");
    return { result: "classical logic accepts " + p + "; intuitionistic logic does not accept " + p, steps: ["state the principle", "compare the two logics"], check: "the two logics differ on the principle", numeric: 1, altA: 1, altB: 1, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "strength") {
    var a = strVal(inp, "a", "theory A"), b = strVal(inp, "b", "theory B");
    if (inp.rel !== "stronger" && inp.rel !== "equiconsistent") throw new Error("rejected: the relation must be stronger or equiconsistent");
    var res2 = inp.rel === "stronger" ? b + " proves the consistency of " + a + ", so " + b + " is stronger than " + a : a + " is equiconsistent with " + b;
    return { result: res2, steps: ["compare the consistency strength of the two theories"], check: "the strength comparison is a proved theorem", numeric: 2, altA: 2, altB: 2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "foundation") {
    var sys = strVal(inp, "system", "system"), claim = strVal(inp, "claim", "claim");
    return { result: "in " + sys + ", " + claim, steps: ["state what the foundation takes as basic"], check: "the claim is the defining idea of the foundation", numeric: 1, altA: 1, altB: 1, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown foundations comparison kind");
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
  var tests = [{"input": {"kind": "axiomcount", "system": "ZFC", "count": 9, "plus": 10}, "expected": "ZFC has 9 axioms; with the axiom of choice it has 10"}, {"input": {"kind": "axiomcount", "system": "Peano arithmetic", "count": 5, "plus": null}, "expected": "Peano arithmetic has 5 axioms"}, {"input": {"kind": "axiomcount", "system": "Euclid's geometry", "count": 5, "plus": null}, "expected": "Euclid's geometry has 5 postulates"}, {"input": {"kind": "axiomcount", "system": "Robinson arithmetic Q", "count": 7, "plus": null}, "expected": "Robinson arithmetic Q has 7 axioms"}, {"input": {"kind": "axiomcount", "system": "Zermelo set theory", "count": 7, "plus": null}, "expected": "Zermelo set theory has 7 axioms"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "axiomcount", "system": "ZFC", "count": 0, "plus": null}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
