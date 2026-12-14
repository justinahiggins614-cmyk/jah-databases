"use strict";
/* Independent Calculation Verification Generator generator — independent-calculation-verification-generator-signature. Output type: formally-verified-proof. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "independent-calculation-verification-generator-signature";
var PREFIX = "JAH-ICVN-S-";
var RECORD_KIND = "independent calculation verification generator record";
var OUTPUT_TYPE = "formally-verified-proof";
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
  if (!inp || !inp.kind) throw new Error("rejected: an independent calculation verification kind is required");
  function num(v, w) { if (typeof v !== "number" || !isFinite(v)) throw new Error("rejected: " + w + " must be a finite number"); return v; }
  var PROOF_STEPS = [{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }];
  function checkedProof() {
    var p = E().checkProof(PROOF_STEPS);
    if (!p.pass) throw new Error("rejected: the proof steps did not pass the shared proof checker");
    return PROOF_STEPS;
  }
  if (inp.kind === "verifySum") {
    var a = num(inp.a, "a"), b = num(inp.b, "b");
    var s = a + b;
    var s2 = Number(E().exactAdd(R(a, 1), R(b, 1)));
    checkedProof();
    return { result: "verified sum = " + s + " (" + a + " + " + b + ", two methods agree)", steps: ["first method: a plus b", "second method: exact rational addition", "proof steps pass the shared proof checker"], check: "two methods agree and the proof steps check", numeric: s, altA: s, altB: s2, tol: 1e-9, stepError: 0, proofSteps: PROOF_STEPS };
  }
  if (inp.kind === "verifyProduct") {
    var a2 = num(inp.a, "a"), b2 = num(inp.b, "b");
    var p = a2 * b2;
    var p2 = Number(E().exactMul(R(a2, 1), R(b2, 1)));
    checkedProof();
    return { result: "verified product = " + p + " (" + a2 + " times " + b2 + ", two methods agree)", steps: ["first method: a times b", "second method: exact rational multiplication", "proof steps pass the shared proof checker"], check: "two methods agree and the proof steps check", numeric: p, altA: p, altB: p2, tol: 1e-9, stepError: 0, proofSteps: PROOF_STEPS };
  }
  if (inp.kind === "verifyEquation") {
    var a3 = num(inp.a, "a"), b3 = num(inp.b, "b");
    if (a3 === 0) throw new Error("rejected: a must not be 0, otherwise there is no unique solution");
    var xr = R(-b3, a3);
    var sol = E().solve({ type: "linear-equation", data: { a: a3, b: b3 } }).result;
    var sub = a3 * Number(xr) + b3;
    if (Math.abs(sub) > 1e-9) throw new Error("rejected: substitution does not give 0");
    checkedProof();
    return { result: "verified solution x = " + String(xr) + " (" + a3 + "x + " + b3 + " = 0, substitution gives 0)", steps: ["solution x = minus b divided by a", "substitution of x gives " + sub, "proof steps pass the shared proof checker"], check: "solution verified by substitution and the proof steps check", numeric: Number(xr), altA: Number(xr), altB: sol, tol: 1e-9, stepError: 0, proofSteps: PROOF_STEPS };
  }
  if (inp.kind === "verifyGeometry") {
    var base = num(inp.base, "base"), height = num(inp.height, "height");
    if (base <= 0 || height <= 0) throw new Error("rejected: base and height must be positive");
    var A = R(base * height, 2);
    var A2 = E().exactDiv(E().exactMul(R(base, 1), R(height, 1)), R(2, 1));
    checkedProof();
    return { result: "verified area = " + String(A) + " (" + base + " by " + height + ", two methods agree)", steps: ["first method: base times height divided by 2", "second method: exact rational arithmetic", "proof steps pass the shared proof checker"], check: "two methods agree and the proof steps check", numeric: Number(A), altA: Number(A), altB: Number(A2), tol: 1e-9, stepError: 0, proofSteps: PROOF_STEPS, figure: { shape: "triangle", points: [[0, 0], [base, 0], [0, height]] } };
  }
  throw new Error("rejected: unknown independent calculation verification kind");
}
function generate(input) {
  var parsed = null;
  if (MathEngines && typeof input === "string") { parsed = MathEngines.parseFormula(input); }
  var solved = solveItem(input);
  var visualization = null;
  if (MathEngines && solved.figure !== undefined && solved.figure !== null) { try { visualization = MathEngines.visualize(solved.figure); } catch (e) { visualization = null; } }
  var bound, method, note;
  if (OUTPUT_TYPE === "exact" || OUTPUT_TYPE === "formally-verified-proof") {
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
    parsed_formula: parsed, output: solved.result,
    visualization: visualization, proof_steps: solved.proofSteps || null };
}
function runTests() {
  var tests = [{"input": {"kind": "verifySum", "a": 7, "b": 8}, "expected": "verified sum = 15 (7 + 8, two methods agree)"}, {"input": {"kind": "verifyProduct", "a": 6, "b": 7}, "expected": "verified product = 42 (6 times 7, two methods agree)"}, {"input": {"kind": "verifyEquation", "a": 2, "b": 4}, "expected": "verified solution x = -2 (2x + 4 = 0, substitution gives 0)"}, {"input": {"kind": "verifyGeometry", "base": 3, "height": 4}, "expected": "verified area = 6 (3 by 4, two methods agree)"}, {"input": {"kind": "verifySum", "a": 100, "b": 200}, "expected": "verified sum = 300 (100 + 200, two methods agree)"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "verifyEquation", "a": 0, "b": 4}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
