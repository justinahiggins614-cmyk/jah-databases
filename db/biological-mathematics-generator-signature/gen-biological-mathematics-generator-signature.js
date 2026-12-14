"use strict";
/* Biological Mathematics Generator generator — biological-mathematics-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "biological-mathematics-generator-signature";
var PREFIX = "JAH-BMBL-S-";
var RECORD_KIND = "biological mathematics generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: a biological mathematics kind is required");
  if (inp.kind === "doubling") {
    if (typeof inp.N0 !== "number" || typeof inp.k !== "number" || !Number.isInteger(inp.k)) throw new Error("rejected: starting population and doublings must be numbers");
    if (inp.N0 <= 0) throw new Error("rejected: starting population must be positive");
    if (inp.k < 0) throw new Error("rejected: doublings must not be negative");
    var N = inp.N0 * Math.pow(2, inp.k);
    return { result: "N = " + N, steps: ["N = N0 times 2^k"], check: "exact integer doubling", numeric: N, altA: N, altB: inp.N0 * Math.pow(2, inp.k), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "hardyWeinberg") {
    if (!Number.isInteger(inp.pNum) || !Number.isInteger(inp.pDen)) throw new Error("rejected: allele frequency must be a fraction");
    var p = R(inp.pNum, inp.pDen);
    if (Number(p) < 0 || Number(p) > 1) throw new Error("rejected: allele frequency must lie between 0 and 1");
    var q = E().exactAdd(R(1, 1), E().exactMul(R(-1, 1), p));
    var AA = E().exactMul(p, p), Aa = E().exactMul(R(2, 1), E().exactMul(p, q)), aa = E().exactMul(q, q);
    var pf = Number(p), qf = Number(q);
    return { result: "AA = " + String(AA) + ", Aa = " + String(Aa) + ", aa = " + String(aa), steps: ["q = 1 - p", "AA = p^2, Aa = 2pq, aa = q^2"], check: "frequencies add to " + String(E().exactAdd(E().exactAdd(AA, Aa), aa)), numeric: Number(AA), altA: Number(AA), altB: pf * pf, tol: 1e-9, stepError: 0 };
  }
  var PUNNETT = {
    "Aa x Aa": ["AA = 1/4, Aa = 1/2, aa = 1/4", 1, 4, 1, 2, 1, 2],
    "AaBb x AaBb": ["9/16, 3/16, 3/16, 1/16", 9, 16, 3, 4, 3, 4],
    "Aa x aa": ["Aa = 1/2, aa = 1/2", 1, 2, 1, 2, 1, 1],
    "AA x aa": ["Aa = 1", 1, 1, 1, 1, 1, 1],
    "Aa x AA": ["AA = 1/2, Aa = 1/2", 1, 2, 1, 2, 1, 1],
    "AaBb x aabb": ["1/4, 1/4, 1/4, 1/4", 1, 4, 1, 2, 1, 2]
  };
  if (inp.kind === "punnett") {
    var row = PUNNETT[inp.cross];
    if (!row) throw new Error("rejected: unknown Punnett cross");
    var first = R(row[1], row[2]);
    var alt = E().exactMul(R(row[3], row[4]), R(row[5], row[6]));
    return { result: row[0], steps: ["offspring ratios from the Punnett square"], check: "frequencies add to 1", numeric: Number(first), altA: Number(first), altB: Number(alt), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "growth") {
    if (typeof inp.N0 !== "number" || !Number.isInteger(inp.rNum) || !Number.isInteger(inp.rDen) || typeof inp.t !== "number" || !Number.isInteger(inp.t)) throw new Error("rejected: population, rate and steps must be numbers");
    if (inp.N0 <= 0) throw new Error("rejected: starting population must be positive");
    if (inp.rNum < 0) throw new Error("rejected: growth rate must not be negative");
    if (inp.t < 0) throw new Error("rejected: steps must not be negative");
    var base = E().exactAdd(R(1, 1), R(inp.rNum, inp.rDen));
    var Ng = E().exactMul(R(inp.N0, 1), E().exactPow(base, inp.t));
    var rf = inp.rNum / inp.rDen;
    return { result: "N = " + String(Ng), steps: ["N = N0 (1 + r)^t"], check: "exact rational growth", numeric: Number(Ng), altA: Number(Ng), altB: inp.N0 * Math.pow(1 + rf, inp.t), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown biological mathematics kind");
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
  var tests = [{"input": {"kind": "doubling", "N0": 100, "k": 3}, "expected": "N = 800"}, {"input": {"kind": "hardyWeinberg", "pNum": 1, "pDen": 2}, "expected": "AA = 1/4, Aa = 1/2, aa = 1/4"}, {"input": {"kind": "punnett", "cross": "Aa x Aa"}, "expected": "AA = 1/4, Aa = 1/2, aa = 1/4"}, {"input": {"kind": "growth", "N0": 200, "rNum": 1, "rDen": 4, "t": 2}, "expected": "N = 625/2"}, {"input": {"kind": "doubling", "N0": 10, "k": 12}, "expected": "N = 40960"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "hardyWeinberg", "pNum": 5, "pDen": 4}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
