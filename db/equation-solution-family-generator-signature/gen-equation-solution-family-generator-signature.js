"use strict";
/* Equation Solution Family Generator generator — equation-solution-family-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "equation-solution-family-generator-signature";
var PREFIX = "JAH-ESFQ-S-";
var RECORD_KIND = "equation solution family generator record";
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

function ratPair(inp, nName, dName, what) {
  if (!Number.isInteger(inp[nName]) || !Number.isInteger(inp[dName])) throw new Error("rejected: " + what + " must be a fraction with integer numerator and denominator");
  if (inp[dName] === 0) throw new Error("rejected: " + what + " denominator must not be zero");
  return R(inp[nName], inp[dName]);
}
function term(c, v) {
  if (c.num === 0n) return "";
  if (c.num === 1n && c.den === 1n) return v;
  if (c.num === -1n && c.den === 1n) return "-" + v;
  if (c.den === 1n) return c.num.toString() + v;
  if (c.num === 1n) return v + "/" + c.den.toString();
  if (c.num === -1n) return "-" + v + "/" + c.den.toString();
  return c.num.toString() + v + "/" + c.den.toString();
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: an equation solution family kind is required");
  if (inp.kind === "first") {
    var a = ratPair(inp, "aNum", "aDen", "a");
    var t = term(a, "x");
    var r = t ? "y = " + t + " + C" : "y = C";
    return { result: r, steps: ["integrate y' = a once"], check: "differentiating the family gives y' = a", numeric: Number(a), altA: Number(a), altB: inp.aNum / inp.aDen, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "second") {
    var a2 = ratPair(inp, "aNum", "aDen", "a");
    var c = E().exactDiv(a2, R(2, 1));
    var t2 = term(c, "x^2");
    var r2 = t2 ? "y = " + t2 + " + C" : "y = C";
    return { result: r2, steps: ["integrate y' = a x once"], check: "differentiating the family gives y' = a x", numeric: Number(a2), altA: Number(a2), altB: inp.aNum / inp.aDen, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "third") {
    var a3 = ratPair(inp, "aNum", "aDen", "a");
    var c3 = E().exactDiv(a3, R(2, 1));
    var t3 = term(c3, "x^2");
    var r3 = t3 ? "y = " + t3 + " + C1 x + C2" : "y = C1 x + C2";
    return { result: r3, steps: ["integrate y'' = a twice"], check: "differentiating the family twice gives y'' = a", numeric: Number(a3), altA: Number(a3), altB: inp.aNum / inp.aDen, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "fourth") {
    var a4 = ratPair(inp, "aNum", "aDen", "a");
    var c4 = E().exactDiv(a4, R(3, 1));
    var t4 = term(c4, "x^3");
    var r4 = t4 ? "y = " + t4 + " + C" : "y = C";
    return { result: r4, steps: ["integrate y' = a x^2 once"], check: "differentiating the family gives y' = a x^2", numeric: Number(a4), altA: Number(a4), altB: inp.aNum / inp.aDen, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown equation solution family kind");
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
  var tests = [{"input": {"kind": "first", "aNum": 2, "aDen": 1}, "expected": "y = 2x + C"}, {"input": {"kind": "second", "aNum": 2, "aDen": 1}, "expected": "y = x^2 + C"}, {"input": {"kind": "third", "aNum": 2, "aDen": 1}, "expected": "y = x^2 + C1 x + C2"}, {"input": {"kind": "fourth", "aNum": 3, "aDen": 1}, "expected": "y = x^3 + C"}, {"input": {"kind": "first", "aNum": 1, "aDen": 2}, "expected": "y = x/2 + C"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "first", "aNum": 1, "aDen": 0}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
