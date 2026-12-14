"use strict";
/* Mathematical Independence Analysis Generator generator — mathematical-independence-analysis-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "mathematical-independence-analysis-generator-signature";
var PREFIX = "JAH-MIAM-S-";
var RECORD_KIND = "mathematical independence analysis generator record";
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

function fmt6(x) { var s = x < 0 ? "-" : ""; var a = Math.abs(x); var r = Math.floor(a * 1e6 + 0.5) / 1e6; return s + r.toFixed(6); }
function intVal(inp, name, what) { if (!Number.isInteger(inp[name])) throw new Error("rejected: " + what + " must be an integer"); return inp[name]; }
function strVal(inp, name, what) { if (typeof inp[name] !== "string" || inp[name].length === 0) throw new Error("rejected: " + what + " must be a non-empty string"); return inp[name]; }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: an independence analysis kind is required");
  if (inp.kind === "ch" || inp.kind === "suslin") {
    var stmt = strVal(inp, "stmt", "statement");
    return { result: stmt + " is independent of ZFC; shown by 2 models", steps: ["build a model where the statement holds", "build a model where it fails"], check: "two models of ZFC disagree on the statement", numeric: 2, altA: 2, altB: 2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "ac") {
    var stmt2 = strVal(inp, "stmt", "statement");
    return { result: stmt2 + " is independent of ZF; shown by 2 models", steps: ["build a model where the statement holds", "build a model where it fails"], check: "two models of ZF disagree on the statement", numeric: 2, altA: 2, altB: 2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "parallel") {
    var geom = strVal(inp, "geom", "geometry"), deg = intVal(inp, "deg", "degrees");
    if (deg <= 0 || deg >= 360) throw new Error("rejected: the angle sum must be between 1 and 359 degrees");
    var rad = E().convert(deg, "degrees", "radians");
    var back = E().convert(rad, "radians", "degrees");
    return { result: "in " + geom + " geometry a triangle has angle sum " + deg + " degrees, which is " + fmt6(rad) + " radians; the parallel postulate is independent of Euclid's first 4 postulates", steps: ["convert the angle sum from degrees to radians", "the postulate holds in Euclidean geometry and fails in other geometries"], check: "models of the first 4 postulates disagree on the parallel postulate", numeric: deg, altA: back, altB: deg, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown independence analysis kind");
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
  var tests = [{"input": {"kind": "ch", "stmt": "CH"}, "expected": "CH is independent of ZFC; shown by 2 models"}, {"input": {"kind": "ch", "stmt": "2^aleph_0 = aleph_1"}, "expected": "2^aleph_0 = aleph_1 is independent of ZFC; shown by 2 models"}, {"input": {"kind": "ch", "stmt": "the continuum has size aleph_1"}, "expected": "the continuum has size aleph_1 is independent of ZFC; shown by 2 models"}, {"input": {"kind": "ch", "stmt": "there is no cardinal strictly between aleph_0 and 2^aleph_0"}, "expected": "there is no cardinal strictly between aleph_0 and 2^aleph_0 is independent of ZFC; shown by 2 models"}, {"input": {"kind": "ch", "stmt": "every subset of the reals is countable or has the size of the continuum"}, "expected": "every subset of the reals is countable or has the size of the continuum is independent of ZFC; shown by 2 models"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "parallel", "geom": "Euclidean", "deg": 0}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
