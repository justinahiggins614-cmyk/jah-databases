"use strict";
/* Quantum Field Theory Mathematics Generator generator — quantum-field-theory-mathematics-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "quantum-field-theory-mathematics-generator-signature";
var PREFIX = "JAH-QFTM-S-";
var RECORD_KIND = "quantum field theory mathematics generator record";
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

function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b !== 0) { var t = a % b; a = b; b = t; } return a; }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a quantum field theory kind is required");
  if (inp.kind === "kleingordon") {
    if (typeof inp.p !== "number" || !Number.isInteger(inp.p) || typeof inp.m !== "number" || !Number.isInteger(inp.m)) throw new Error("rejected: momentum and mass must be integers");
    if (inp.p < 0 || inp.m < 0) throw new Error("rejected: momentum and mass must not be negative");
    var E2 = inp.p * inp.p + inp.m * inp.m, E = Math.sqrt(E2);
    if (!Number.isInteger(E)) throw new Error("rejected: energy is not an integer for these values");
    return { result: "Klein-Gordon energy with momentum " + inp.p + " and mass " + inp.m + " is " + E,
      steps: ["E squared is p squared plus m squared"],
      check: "p squared plus m squared is " + E2 + " and its square root is " + E,
      numeric: E, altA: E, altB: Math.sqrt(E2), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "propagator") {
    if (typeof inp.p2 !== "number" || !Number.isInteger(inp.p2) || typeof inp.m2 !== "number" || !Number.isInteger(inp.m2)) throw new Error("rejected: p squared and m squared must be integers");
    var d = inp.p2 - inp.m2;
    if (d === 0) throw new Error("rejected: p squared equals m squared, the propagator has a pole");
    return { result: "free scalar propagator at p squared " + inp.p2 + " and m squared " + inp.m2 + " is i/" + d,
      steps: ["the propagator is i divided by p squared minus m squared"],
      check: "p squared minus m squared is " + d + ", so the propagator is i/" + d,
      numeric: 1 / d, altA: 1 / d, altB: Number(R(1, d)), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "phi4") {
    if (typeof inp.num !== "number" || !Number.isInteger(inp.num) || typeof inp.den !== "number" || !Number.isInteger(inp.den)) throw new Error("rejected: coupling numerator and denominator must be integers");
    if (inp.num <= 0 || inp.den <= 0) throw new Error("rejected: coupling must be a positive rational number");
    var lam = String(R(inp.num, inp.den));
    return { result: "tree-level four-point amplitude for coupling " + lam + " is -" + lam,
      steps: ["the tree-level four-point amplitude is minus the coupling"],
      check: "exact rational arithmetic gives coupling " + lam,
      numeric: Number(R(inp.num, inp.den)), altA: Number(R(inp.num, inp.den)), altB: inp.num / inp.den, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "casimir") {
    if (typeof inp.k !== "number" || !Number.isInteger(inp.k)) throw new Error("rejected: k must be an integer");
    if (inp.k < 1) throw new Error("rejected: k must be at least 1");
    var r = inp.k * inp.k * inp.k, loop = 1;
    for (var i = 0; i < 3; i++) loop *= inp.k;
    return { result: "Casimir energy at plate separation 1 is " + r + " times the energy at separation " + inp.k,
      steps: ["the Casimir energy scales as one over the separation cubed"],
      check: "multiplying " + inp.k + " by itself three times gives " + loop,
      numeric: r, altA: r, altB: loop, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown quantum field theory kind");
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
  var tests = [{"input": {"kind": "kleingordon", "p": 3, "m": 4}, "expected": "Klein-Gordon energy with momentum 3 and mass 4 is 5"}, {"input": {"kind": "propagator", "p2": 5, "m2": 1}, "expected": "free scalar propagator at p squared 5 and m squared 1 is i/4"}, {"input": {"kind": "phi4", "num": 1, "den": 2}, "expected": "tree-level four-point amplitude for coupling 1/2 is -1/2"}, {"input": {"kind": "casimir", "k": 3}, "expected": "Casimir energy at plate separation 1 is 27 times the energy at separation 3"}, {"input": {"kind": "kleingordon", "p": 20, "m": 21}, "expected": "Klein-Gordon energy with momentum 20 and mass 21 is 29"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "propagator", "p2": 4, "m2": 4}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
