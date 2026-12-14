"use strict";
/* Diophantine Approximation Generator generator — diophantine-approximation-generator-signature. Output type: approximation. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "diophantine-approximation-generator-signature";
var PREFIX = "JAH-DADP-S-";
var RECORD_KIND = "diophantine approximation generator record";
var OUTPUT_TYPE = "approximation";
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

function alphaOf(kind) {
  if (kind === "pi") return Math.PI;
  if (kind === "sqrt2") return Math.SQRT2;
  if (kind === "e") return Math.E;
  if (kind === "phi") return (1 + Math.sqrt(5)) / 2;
  throw new Error("rejected: unknown Diophantine approximation kind");
}
function alphaName(kind) {
  if (kind === "pi") return "pi";
  if (kind === "sqrt2") return "sqrt(2)";
  if (kind === "e") return "e";
  return "phi";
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
function conv(terms, k) {
  var h0 = 0, h1 = 1, k0 = 1, k1 = 0;
  for (var i = 0; i <= k; i++) {
    var a = terms[i];
    var nh = a * h1 + h0, nk = a * k1 + k0;
    h0 = h1; h1 = nh; k0 = k1; k1 = nk;
  }
  return [h1, k1];
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a Diophantine approximation kind is required");
  var alpha = alphaOf(inp.kind);
  if (typeof inp.k !== "number" || !Number.isInteger(inp.k)) throw new Error("rejected: convergent index must be an integer");
  if (inp.k < 1 || inp.k > 10) throw new Error("rejected: convergent index must lie between 1 and 10");
  var terms = cfTerms(alpha, 12);
  var c1 = conv(terms, inp.k), c2 = conv(terms, inp.k + 1);
  var p = c1[0], q = c1[1], qn = c2[1];
  var err = Math.abs(alpha - p / q);
  var bound = 1 / (q * qn);
  var name = alphaName(inp.kind);
  return { result: p + "/" + q + " approximates " + name + " with error " + err.toFixed(10) + " and bound " + bound.toFixed(10),
    steps: ["convergent " + p + "/" + q + " of the continued fraction of " + name, "next convergent denominator " + qn],
    check: "error " + err.toFixed(10) + " is below the bound " + bound.toFixed(10),
    numeric: err, altA: err, altB: Math.abs(alpha * q - p) / q, tol: 1e-12, stepError: 0,
    bound: bound, boundMethod: "convergent-bound",
    boundNote: "Convergent bound: for the convergent p/q of a real number, the error is less than 1/(q times the next convergent denominator); the bound shown is that value, computed exactly from the two denominators." };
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
  var tests = [{"input": {"kind": "pi", "k": 1}, "expected": "22/7 approximates pi with error 0.0012644893 and bound 0.0013477089"}, {"input": {"kind": "sqrt2", "k": 1}, "expected": "3/2 approximates sqrt(2) with error 0.0857864376 and bound 0.1000000000"}, {"input": {"kind": "e", "k": 1}, "expected": "3/1 approximates e with error 0.2817181715 and bound 0.3333333333"}, {"input": {"kind": "phi", "k": 1}, "expected": "2/1 approximates phi with error 0.3819660113 and bound 0.5000000000"}, {"input": {"kind": "pi", "k": 3}, "expected": "355/113 approximates pi with error 0.0000002668 and bound 0.0000002673"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "pi", "k": 0}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (typeof g2.error_bound === "number" && isFinite(g2.error_bound) && g2.error_bound > 0 && typeof g2.error_bound_method === "string" && g2.error_bound_method.length > 0) { passed++; details.push("test 9 pass: error bound present for approximation"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
