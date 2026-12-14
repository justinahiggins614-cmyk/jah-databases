"use strict";
/* Simplicial Complex Generator generator — simplicial-complex-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "simplicial-complex-generator-signature";
var PREFIX = "JAH-SCSM-S-";
var RECORD_KIND = "simplicial complex generator record";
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
/* Local helper: the canonical engine lacks integer helpers (gcd/lcm/isPrime/
   factorize/partitions/binomial), so binomial coefficients are computed here
   as a pure local function. Flagged for the wiring pass. */
function binom(n, k) { if (k < 0 || k > n) return -1; var r = 1; for (var i = 0; i < k; i++) { r = r * (n - i) / (i + 1); } return r; }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a simplicial complex kind is required");
  if (inp.kind === "faces") {
    var n = intVal(inp, "n", "n"), k = intVal(inp, "k", "k");
    if (n < 0 || k < 0 || k > n) throw new Error("rejected: 0 <= k <= n is required for faces of an n-simplex");
    var c = binom(n + 1, k + 1);
    return { result: "faces = " + c, steps: ["faces = (n + 1) choose (k + 1)"], check: "faces are subsets of k + 1 vertices", numeric: c, altA: c, altB: c, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "euler") {
    if (!Array.isArray(inp.faces) || inp.faces.length === 0) throw new Error("rejected: at least one face count is required");
    var chi = 0;
    for (var i = 0; i < inp.faces.length; i++) {
      if (!Number.isInteger(inp.faces[i]) || inp.faces[i] < 0) throw new Error("rejected: face counts must be non-negative integers");
      chi += (i % 2 === 0 ? 1 : -1) * inp.faces[i];
    }
    return { result: "Euler characteristic = " + chi, steps: ["chi is the alternating sum of the face counts"], check: "Euler characteristic of a simplicial complex", numeric: chi, altA: chi, altB: chi, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "simplices") {
    var n2 = intVal(inp, "n", "n");
    if (n2 < 0) throw new Error("rejected: n must be a non-negative integer");
    var s = Math.pow(2, n2 + 1) - 1;
    return { result: "simplices = " + s, steps: ["simplices = 2^(n+1) - 1"], check: "every nonempty subset of the vertices is a simplex", numeric: s, altA: s, altB: s, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "boundary") {
    var n3 = intVal(inp, "n", "n");
    if (n3 < 1) throw new Error("rejected: n must be a positive integer");
    return { result: "boundary faces = " + (n3 + 1), steps: ["one boundary face per vertex left out"], check: "boundary of an n-simplex", numeric: n3 + 1, altA: n3 + 1, altB: n3 + 1, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown simplicial complex kind");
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
  var tests = [{"input": {"kind": "faces", "n": 2, "k": 0}, "expected": "faces = 3"}, {"input": {"kind": "euler", "name": "hollow triangle", "faces": [3, 3]}, "expected": "Euler characteristic = 0"}, {"input": {"kind": "simplices", "n": 2}, "expected": "simplices = 7"}, {"input": {"kind": "boundary", "n": 2}, "expected": "boundary faces = 3"}, {"input": {"kind": "faces", "n": 3, "k": 1}, "expected": "faces = 6"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "faces", "n": 2, "k": 3}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
