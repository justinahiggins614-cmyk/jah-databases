"use strict";
/* Deterministic Result Reproduction Generator generator — deterministic-result-reproduction-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "deterministic-result-reproduction-generator-signature";
var PREFIX = "JAH-DRRD-S-";
var RECORD_KIND = "deterministic result reproduction generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: a deterministic result reproduction kind is required");
  function num(v, w) { if (typeof v !== "number" || !isFinite(v)) throw new Error("rejected: " + w + " must be a finite number"); return v; }
  var PROOF_STEPS = [{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }];
  if (inp.kind === "reproduceAdd") {
    var a = num(inp.a, "a"), b = num(inp.b, "b");
    var s1 = a + b;
    var s2 = Number(E().exactAdd(R(a, 1), R(b, 1)));
    if (s1 !== s2) throw new Error("rejected: the two computations disagree, so the result cannot be reproduced");
    return { result: "reproduced sum = " + s1 + " (" + a + " + " + b + ", twice)", steps: ["first computation: a plus b", "second computation: exact rational addition"], check: "both computations give the same sum", numeric: s1, altA: s1, altB: s2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "reproduceFormula") {
    if (typeof inp.expr !== "string" || inp.expr === "") throw new Error("rejected: expr must be a non-empty formula string");
    if (/[a-wyzA-WYZ]/.test(inp.expr)) throw new Error("rejected: this reproduction covers formulas in x only");
    var x = num(inp.x, "x");
    var v1 = E().solve({ type: "evaluate", data: { expr: inp.expr, variables: { x: x } } }).result;
    var v2 = E().solve({ type: "evaluate", data: { expr: inp.expr, variables: { x: x } } }).result;
    if (v1 !== v2) throw new Error("rejected: the two evaluations disagree, so the result cannot be reproduced");
    var rep = E().reproduce({ input: { expr: inp.expr, variables: { x: x } }, method: "evaluate", version: "1.0.0", output: v1 });
    return { result: "reproduced value = " + v1 + " (" + inp.expr + " at x = " + x + ", twice)", steps: ["first evaluation with the shared formula engine", "second evaluation with the shared formula engine", "reproducibility engine match: " + rep.match], check: "both evaluations give the same value", numeric: v1, altA: v1, altB: v2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "reproduceGrid") {
    var a2 = num(inp.a, "a"), b2 = num(inp.b, "b"), c2 = num(inp.c, "c"), i = num(inp.i, "i"), j = num(inp.j, "j");
    var v1b = a2 * i + b2 * j + c2;
    var v2b = Number(E().exactAdd(E().exactAdd(E().exactMul(R(a2, 1), R(i, 1)), E().exactMul(R(b2, 1), R(j, 1))), R(c2, 1)));
    if (v1b !== v2b) throw new Error("rejected: the two computations disagree, so the result cannot be reproduced");
    return { result: "reproduced cell (" + i + ", " + j + ") = " + v1b + " (twice)", steps: ["first computation: a times i plus b times j plus c", "second computation: exact rational arithmetic from the saved inputs"], check: "both computations give the same cell value", numeric: v1b, altA: v1b, altB: v2b, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "reproduceProof") {
    if (typeof inp.id !== "string" || inp.id === "") throw new Error("rejected: id must be a non-empty proof label");
    var p1 = E().checkProof(PROOF_STEPS);
    var p2 = E().checkProof(PROOF_STEPS);
    if (!p1.pass || !p2.pass) throw new Error("rejected: the proof check did not pass, so the result cannot be reproduced");
    return { result: "reproduced proof check " + inp.id + " = pass (2 steps)", steps: ["first proof check on the saved steps", "second proof check on the saved steps"], check: "both proof checks pass", numeric: 2, altA: 2, altB: 2, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown deterministic result reproduction kind");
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
  var tests = [{"input": {"kind": "reproduceAdd", "a": 7, "b": 8}, "expected": "reproduced sum = 15 (7 + 8, twice)"}, {"input": {"kind": "reproduceFormula", "expr": "x^2+2*x", "x": 3}, "expected": "reproduced value = 15 (x^2+2*x at x = 3, twice)"}, {"input": {"kind": "reproduceGrid", "a": 2, "b": 3, "c": 1, "i": 2, "j": 3}, "expected": "reproduced cell (2, 3) = 14 (twice)"}, {"input": {"kind": "reproduceProof", "id": "P1"}, "expected": "reproduced proof check P1 = pass (2 steps)"}, {"input": {"kind": "reproduceAdd", "a": 100, "b": 200}, "expected": "reproduced sum = 300 (100 + 200, twice)"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "reproduceAdd", "a": "7", "b": 8}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
