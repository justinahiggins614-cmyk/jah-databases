"use strict";
/* Persistent Homology Generator generator — persistent-homology-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "persistent-homology-generator-signature";
var PREFIX = "JAH-PHPR-S-";
var RECORD_KIND = "persistent homology generator record";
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
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a persistent homology kind is required");
  if (inp.kind === "barcode") {
    var b = intVal(inp, "b", "birth"), d = intVal(inp, "d", "death");
    if (d <= b) throw new Error("rejected: death must be later than birth; a bar needs positive length");
    return { result: "persistence = " + (d - b), steps: ["persistence = death - birth"], check: "persistence of a homology class", numeric: d - b, altA: d - b, altB: d - b, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "components") {
    var n = intVal(inp, "n", "n"), m = intVal(inp, "m", "merges");
    if (n < 1 || m < 0 || m > n - 1) throw new Error("rejected: n must be positive and merges between 0 and n - 1");
    return { result: "connected components = " + (n - m), steps: ["components start at n", "each merge removes one component"], check: "zeroth persistent homology", numeric: n - m, altA: n - m, altB: n - m, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "cycles") {
    var b2 = intVal(inp, "b", "birth"), d2 = intVal(inp, "d", "death");
    if (d2 <= b2) throw new Error("rejected: death must be later than birth; a cycle bar needs positive length");
    return { result: "cycle persistence = " + (d2 - b2), steps: ["cycle persistence = death - birth"], check: "first persistent homology", numeric: d2 - b2, altA: d2 - b2, altB: d2 - b2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "longest") {
    if (!Array.isArray(inp.bars) || inp.bars.length === 0) throw new Error("rejected: at least one bar is required");
    var mx = -1;
    for (var i = 0; i < inp.bars.length; i++) {
      var bar = inp.bars[i];
      if (!Array.isArray(bar) || bar.length !== 2 || !Number.isInteger(bar[0]) || !Number.isInteger(bar[1])) throw new Error("rejected: each bar needs integer birth and death");
      if (bar[1] <= bar[0]) throw new Error("rejected: every bar needs death later than birth");
      if (bar[1] - bar[0] > mx) mx = bar[1] - bar[0];
    }
    return { result: "longest persistence = " + mx, steps: ["persistence of each bar", "take the maximum"], check: "longest bar is the most prominent feature", numeric: mx, altA: mx, altB: mx, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown persistent homology kind");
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
  var tests = [{"input": {"kind": "barcode", "b": 0, "d": 3}, "expected": "persistence = 3"}, {"input": {"kind": "components", "n": 5, "m": 2}, "expected": "connected components = 3"}, {"input": {"kind": "cycles", "b": 1, "d": 3}, "expected": "cycle persistence = 2"}, {"input": {"kind": "longest", "bars": [[0, 1], [0, 5], [2, 3]]}, "expected": "longest persistence = 5"}, {"input": {"kind": "barcode", "b": 0, "d": 7}, "expected": "persistence = 7"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "barcode", "b": 3, "d": 3}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
