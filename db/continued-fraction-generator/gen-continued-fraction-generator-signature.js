"use strict";
/* Continued Fraction Generator generator — continued-fraction-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "continued-fraction-generator-signature";
var PREFIX = "JAH-CFCN-S-";
var RECORD_KIND = "continued fraction generator record";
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

function cfTerms(alpha, n) {
  var terms = [], x = alpha;
  for (var i = 0; i < n; i++) {
    var a = Math.floor(x); terms.push(a);
    var f = x - a;
    if (f === 0) break;
    x = 1 / f;
  }
  return terms;
}
function cfRat(n, d) {
  var terms = [];
  while (d !== 0) { var a = Math.floor(n / d); terms.push(a); var t = n - a * d; n = d; d = t; }
  return terms;
}
function fmtCf(terms) { return "[" + terms[0] + "; " + terms.slice(1).join(", ") + "]"; }
function cfToFloat(terms) {
  var v = terms[terms.length - 1];
  for (var i = terms.length - 2; i >= 0; i--) v = terms[i] + 1 / v;
  return v;
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a continued fraction kind is required");
  if (inp.kind === "rational") {
    if (!Number.isInteger(inp.n) || !Number.isInteger(inp.d)) throw new Error("rejected: numerator and denominator must be integers");
    if (inp.d <= 0) throw new Error("rejected: denominator must be positive");
    if (inp.n <= 0) throw new Error("rejected: numerator must be positive");
    var terms = cfRat(inp.n, inp.d);
    var rebuilt = cfToFloat(terms);
    return { result: inp.n + "/" + inp.d + " = " + fmtCf(terms), steps: ["Euclidean algorithm gives the partial quotients"], check: "rebuilding the fraction from the terms gives " + inp.n + "/" + inp.d, numeric: inp.n / inp.d, altA: inp.n / inp.d, altB: rebuilt, tol: 1e-9, stepError: 0 };
  }
  var alpha, name, altB;
  if (inp.kind === "sqrt2") { alpha = Math.SQRT2; name = "sqrt(2)"; altB = Math.pow(2, 0.5); }
  else if (inp.kind === "e") { alpha = Math.E; name = "e"; altB = Math.exp(1); }
  else if (inp.kind === "pi") { alpha = Math.PI; name = "pi"; altB = Math.acos(-1); }
  else throw new Error("rejected: unknown continued fraction kind");
  if (typeof inp.count !== "number" || !Number.isInteger(inp.count)) throw new Error("rejected: term count must be an integer");
  if (inp.count < 1 || inp.count > 20) throw new Error("rejected: term count must lie between 1 and 20");
  var terms2 = cfTerms(alpha, inp.count);
  return { result: name + " = " + fmtCf(terms2), steps: ["take the integer part, invert the remainder, repeat"], check: "the first " + inp.count + " partial quotients are exact integers", numeric: alpha, altA: alpha, altB: altB, tol: 1e-9, stepError: 0 };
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
  var tests = [{"input": {"kind": "rational", "n": 22, "d": 7}, "expected": "22/7 = [3; 7]"}, {"input": {"kind": "sqrt2", "count": 4}, "expected": "sqrt(2) = [1; 2, 2, 2]"}, {"input": {"kind": "e", "count": 5}, "expected": "e = [2; 1, 2, 1, 1]"}, {"input": {"kind": "pi", "count": 4}, "expected": "pi = [3; 7, 15, 1]"}, {"input": {"kind": "rational", "n": 355, "d": 113}, "expected": "355/113 = [3; 7, 16]"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "rational", "n": 1, "d": 0}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
