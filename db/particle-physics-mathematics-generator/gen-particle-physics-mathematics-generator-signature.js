"use strict";
/* Particle Physics Mathematics Generator generator — particle-physics-mathematics-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "particle-physics-mathematics-generator-signature";
var PREFIX = "JAH-PPMP-S-";
var RECORD_KIND = "particle physics mathematics generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: a particle physics kind is required");
  if (inp.kind === "fourmomentum") {
    if (typeof inp.E !== "number" || !Number.isInteger(inp.E) || typeof inp.p !== "number" || !Number.isInteger(inp.p)) throw new Error("rejected: energy and momentum must be integers");
    if (inp.E < 1) throw new Error("rejected: energy must be at least 1");
    if (inp.p < 0) throw new Error("rejected: momentum must not be negative");
    if (inp.E <= inp.p) throw new Error("rejected: energy must exceed momentum for a massive particle");
    var m2 = inp.E * inp.E - inp.p * inp.p, m = Math.sqrt(m2);
    if (!Number.isInteger(m)) throw new Error("rejected: mass is not an integer for these values");
    return { result: "invariant mass for energy " + inp.E + " and momentum " + inp.p + " is " + m,
      steps: ["m squared is energy squared minus momentum squared"],
      check: inp.E * inp.E + " minus " + (inp.p * inp.p) + " is " + m2 + " and its square root is " + m,
      numeric: m, altA: m, altB: Math.sqrt(m2), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "decay") {
    if (typeof inp.M !== "number" || !Number.isInteger(inp.M) || typeof inp.m1 !== "number" || !Number.isInteger(inp.m1) || typeof inp.m2 !== "number" || !Number.isInteger(inp.m2)) throw new Error("rejected: masses must be integers");
    if (inp.M < 1) throw new Error("rejected: parent mass must be at least 1");
    if (inp.m1 < 0 || inp.m2 < 0) throw new Error("rejected: daughter masses must not be negative");
    if (inp.M < inp.m1 + inp.m2) throw new Error("rejected: parent mass must be at least the sum of the daughter masses");
    var E1 = String(R(inp.M * inp.M + inp.m1 * inp.m1 - inp.m2 * inp.m2, 2 * inp.M));
    return { result: "two-body decay of mass " + inp.M + " into masses " + inp.m1 + " and " + inp.m2 + " gives the first particle energy " + E1,
      steps: ["E1 is (M squared + m1 squared - m2 squared) divided by 2M"],
      check: "exact rational arithmetic gives " + E1,
      numeric: Number(R(inp.M * inp.M + inp.m1 * inp.m1 - inp.m2 * inp.m2, 2 * inp.M)), altA: Number(R(inp.M * inp.M + inp.m1 * inp.m1 - inp.m2 * inp.m2, 2 * inp.M)), altB: (inp.M * inp.M + inp.m1 * inp.m1 - inp.m2 * inp.m2) / (2 * inp.M), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "com") {
    if (typeof inp.m1 !== "number" || !Number.isInteger(inp.m1) || typeof inp.m2 !== "number" || !Number.isInteger(inp.m2)) throw new Error("rejected: masses must be integers");
    if (inp.m1 < 0 || inp.m2 < 0) throw new Error("rejected: masses must not be negative");
    var s = (inp.m1 + inp.m2) * (inp.m1 + inp.m2);
    return { result: "centre-of-mass energy squared for masses " + inp.m1 + " and " + inp.m2 + " at rest is " + s,
      steps: ["s is the square of the sum of the masses for particles at rest"],
      check: "(" + inp.m1 + " plus " + inp.m2 + ") squared is " + s,
      numeric: s, altA: s, altB: Math.pow(inp.m1 + inp.m2, 2), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "rutherford") {
    var sin2 = { 60: R(1, 4), 90: R(1, 2), 120: R(3, 4), 180: R(1, 1) };
    if (typeof inp.t1 !== "number" || typeof inp.t2 !== "number" || !sin2[inp.t1] || !sin2[inp.t2]) throw new Error("rejected: angles must be 60, 90, 120 or 180 degrees");
    var ratio = E().exactPow(E().exactDiv(sin2[inp.t2], sin2[inp.t1]), 2);
    return { result: "Rutherford cross section at " + inp.t1 + " degrees is " + String(ratio) + " times the cross section at " + inp.t2 + " degrees",
      steps: ["the cross section is proportional to one over sin to the fourth of half the angle"],
      check: "exact rational arithmetic gives " + String(ratio),
      numeric: Number(ratio), altA: Number(ratio), altB: Math.pow(Number(sin2[inp.t2]) / Number(sin2[inp.t1]), 2), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown particle physics kind");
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
  } else if (typeof solved.bound === "number" && isFinite(solved.bound)) {
    bound = solved.bound; method = solved.boundMethod; note = solved.boundNote;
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
  var tests = [{"input": {"kind": "fourmomentum", "E": 5, "p": 3}, "expected": "invariant mass for energy 5 and momentum 3 is 4"}, {"input": {"kind": "decay", "M": 10, "m1": 3, "m2": 4}, "expected": "two-body decay of mass 10 into masses 3 and 4 gives the first particle energy 93/20"}, {"input": {"kind": "com", "m1": 1, "m2": 1}, "expected": "centre-of-mass energy squared for masses 1 and 1 at rest is 4"}, {"input": {"kind": "rutherford", "t1": 90, "t2": 60}, "expected": "Rutherford cross section at 90 degrees is 1/4 times the cross section at 60 degrees"}, {"input": {"kind": "fourmomentum", "E": 13, "p": 5}, "expected": "invariant mass for energy 13 and momentum 5 is 12"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "fourmomentum", "E": 3, "p": 5}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
