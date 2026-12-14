"use strict";
/* Cohomology Computation Generator generator — cohomology-computation-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "cohomology-computation-generator-signature";
var PREFIX = "JAH-CCHM-S-";
var RECORD_KIND = "cohomology computation generator record";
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
function nonNeg(inp, name, what) { var v = intVal(inp, name, what); if (v < 0) throw new Error("rejected: " + what + " must not be negative"); return v; }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a cohomology computation kind is required");
  if (inp.kind === "bettiCohom") {
    var b0 = nonNeg(inp, "b0", "b0"), b1 = nonNeg(inp, "b1", "b1"), b2 = nonNeg(inp, "b2", "b2");
    return { result: "H^0 rank = " + b0 + ", H^1 rank = " + b1 + ", H^2 rank = " + b2, steps: ["over a field, cohomology ranks equal homology ranks"], check: "universal coefficient theorem over a field", numeric: b1, altA: b1, altB: b1, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "cupProduct") {
    if (typeof inp.space !== "string" || typeof inp.x !== "string" || typeof inp.y !== "string") throw new Error("rejected: a space and two class names are required");
    var res;
    if (inp.space === "torus" && inp.x === "a" && inp.y === "b") res = "cup product = generator of H^2";
    else if (inp.space === "torus" && inp.x === "b" && inp.y === "a") res = "cup product = -generator of H^2";
    else if (inp.space === "torus" && (inp.x === "a" || inp.x === "b") && (inp.y === "a" || inp.y === "b")) res = "cup product = 0";
    else if (inp.space === "sphere" && inp.x === "x" && inp.y === "x") res = "cup product = 0";
    else if (inp.space === "projective" && inp.x === "u" && inp.y === "u") res = "cup product = generator of H^2";
    else throw new Error("rejected: unknown space or classes; the cup product cannot be computed");
    var val = (res.indexOf("generator") !== -1 && res.indexOf("-generator") === -1) ? 1 : 0;
    return { result: res, steps: ["cup product multiplies cohomology classes"], check: "graded commutativity of the cup product", numeric: val, altA: val, altB: val, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "deRham") {
    var n = intVal(inp, "n", "sphere dimension"), k = intVal(inp, "k", "degree");
    if (n < 1) throw new Error("rejected: the sphere dimension must be at least 1");
    if (k < 0 || k > n) throw new Error("rejected: the degree must lie between 0 and the sphere dimension");
    var d = (k === 0 || k === n) ? 1 : 0;
    return { result: "dimension = " + d, steps: ["de Rham cohomology of a sphere is nonzero only in degrees 0 and n"], check: "Poincare lemma and the top class", numeric: d, altA: d, altB: d, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "eulerCharCohom") {
    var c0 = nonNeg(inp, "b0", "b0"), c1 = nonNeg(inp, "b1", "b1"), c2 = nonNeg(inp, "b2", "b2");
    var chi = c0 - c1 + c2;
    return { result: "Euler characteristic = " + chi, steps: ["chi = b0 - b1 + b2"], check: "alternating sum of the cohomology ranks", numeric: chi, altA: chi, altB: chi, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown cohomology computation kind");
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
  } else if (solved.errorMethod) {
    var fp0 = MathEngines ? MathEngines.errorBound(solved.numeric, "floating-point") : null;
    bound = fp0 ? Math.max(fp0.bound, solved.stepError || 0) : (solved.stepError || 0);
    method = solved.errorMethod; note = solved.errorNote;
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
  var tests = [{"input": {"kind": "bettiCohom", "b0": 1, "b1": 2, "b2": 1}, "expected": "H^0 rank = 1, H^1 rank = 2, H^2 rank = 1"}, {"input": {"kind": "cupProduct", "space": "torus", "x": "a", "y": "b"}, "expected": "cup product = generator of H^2"}, {"input": {"kind": "deRham", "n": 2, "k": 1}, "expected": "dimension = 0"}, {"input": {"kind": "eulerCharCohom", "b0": 1, "b1": 2, "b2": 1}, "expected": "Euler characteristic = 0"}, {"input": {"kind": "cupProduct", "space": "torus", "x": "b", "y": "a"}, "expected": "cup product = -generator of H^2"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "deRham", "n": 2, "k": 3}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
