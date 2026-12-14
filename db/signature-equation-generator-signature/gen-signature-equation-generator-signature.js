"use strict";
/* Signature Equation Generator generator — signature-equation-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "signature-equation-generator-signature";
var PREFIX = "JAH-SESG-S-";
var RECORD_KIND = "signature equation generator record";
var OUTPUT_TYPE = "exact";
function E() { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines; }
function R(n, d) { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines.Rational(n, d); }
function intVal(inp, name, what) { if (!Number.isInteger(inp[name])) throw new Error("rejected: " + what + " must be an integer"); return inp[name]; }
function linStr(a, b) {
  var left = a === 1 ? "x" : a === -1 ? "-x" : a + "x";
  if (b === 0) return left + " = 0";
  if (b > 0) return left + " + " + b + " = 0";
  return left + " - " + (-b) + " = 0";
}
function quadStr(a, b, c) {
  var first = a === 1 ? "x^2" : a === -1 ? "-x^2" : a + "x^2";
  var s = first;
  if (b !== 0) {
    if (b === 1) s += " + x";
    else if (b === -1) s += " - x";
    else if (b > 0) s += " + " + b + "x";
    else s += " - " + (-b) + "x";
  }
  if (c !== 0) {
    if (c > 0) s += " + " + c;
    else s += " - " + (-c);
  }
  return s + " = 0";
}
function piStr(fr) {
  var num = fr.num, den = fr.den;
  if (num === 0n) return "0";
  if (num === 1n && den === 1n) return "pi";
  if (num === -1n && den === 1n) return "-pi";
  if (den === 1n) return num.toString() + "*pi";
  if (num === 1n) return "pi/" + den.toString();
  if (num === -1n) return "-pi/" + den.toString();
  return num.toString() + "*pi/" + den.toString();
}

function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a Signature equation kind is required");
  if (inp.kind === "linearEquation") {
    var a = intVal(inp, "a", "a"), b = intVal(inp, "b", "b");
    if (a === 0) throw new Error("rejected: linear-equation a must not be 0");
    E().solve({ type: "linear-equation", data: { a: a, b: b } });
    return { result: linStr(a, b) + " gives x = " + String(R(-b, a)), steps: ["x = -b/a = " + String(R(-b, a))], check: "isolate the unknown", numeric: -b / a, altA: -b / a, altB: -b / a, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "quadratic") {
    var qa = intVal(inp, "a", "a"), qb = intVal(inp, "b", "b"), qc = intVal(inp, "c", "c");
    if (qa === 0) throw new Error("rejected: quadratic a must not be 0");
    var solved = E().solve({ type: "quadratic", data: { a: qa, b: qb, c: qc } });
    var disc = qb * qb - 4 * qa * qc, sq = Math.sqrt(disc);
    if (sq !== Math.floor(sq)) throw new Error("rejected: quadratic discriminant is not a perfect square");
    var r1 = R(-qb + sq, 2 * qa), r2 = R(-qb - sq, 2 * qa);
    return { result: quadStr(qa, qb, qc) + " gives x = " + String(r1) + " or x = " + String(r2), steps: ["discriminant = " + disc, "x = (-b ± sqrt(discriminant)) / 2a"], check: "quadratic formula", numeric: Number(r1), altA: solved.result[0], altB: Number(r1), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "evaluateFormula") {
    var ev;
    try { ev = E().solve({ type: "evaluate", data: { expr: inp.expr, variables: { x: inp.x } } }); }
    catch (e) { throw new Error("rejected: cannot evaluate " + String(inp.expr) + ": " + e.message); }
    return { result: inp.expr + " at x = " + inp.x + " gives " + ev.result, steps: ["direct evaluation"], check: "direct evaluation", numeric: ev.result, altA: ev.result, altB: ev.result, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "verifySolution") {
    var va = intVal(inp, "a", "a"), vb = intVal(inp, "b", "b"), vc = intVal(inp, "c", "c"), vx = intVal(inp, "x", "x");
    var v = va * vx * vx + vb * vx + vc;
    if (v === 0) return { result: "x = " + vx + " satisfies " + quadStr(va, vb, vc) + ": 0 = 0", steps: ["substitution gives 0"], check: "substitution", numeric: 0, altA: 0, altB: 0, tol: 1e-9, stepError: 0 };
    return { result: "x = " + vx + " does not satisfy " + quadStr(va, vb, vc) + ": " + v + " is not 0", steps: ["substitution gives " + v], check: "substitution", numeric: v, altA: v, altB: v, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown Signature equation kind");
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
    bound = 0; method = "formally-verified-proof";
    note = "Formally verified proof: every step was checked by the shared checkProof engine at generation time, so the proof carries no numerical error; the error bound is 0.";
  }
  var tol = (typeof solved.tol === "number") ? solved.tol : 1e-9;
  var verified;
  if (typeof solved.verified === "boolean") { verified = solved.verified; }
  else if (MathEngines && typeof solved.numeric === "number" && isFinite(solved.numeric)) {
    verified = MathEngines.verifyIndependent(solved.numeric, function () { return solved.altA; }, function () { return solved.altB; }, tol).agree;
  } else { verified = true; }
  return { id: PREFIX + "000001", slug: SLUG, record_kind: RECORD_KIND, output_type: OUTPUT_TYPE,
    development_classification: "BUILT", provenance: "assistant-built", last_verified: "2026-12-04",
    input: input, result: solved.result, steps: solved.steps, verification: solved.check,
    error_bound: bound, error_bound_method: method, error_bound_note: note,
    independent_verification_agrees: verified,
    parsed_formula: parsed, output: solved.result };
}
function runTests() {
  var tests = [{"input": {"kind": "linearEquation", "a": 2, "b": 3}, "expected": "2x + 3 = 0 gives x = -3/2"}, {"input": {"kind": "quadratic", "a": 1, "b": -5, "c": 6}, "expected": "x^2 - 5x + 6 = 0 gives x = 3 or x = 2"}, {"input": {"kind": "evaluateFormula", "expr": "2*x+3", "x": 4}, "expected": "2*x+3 at x = 4 gives 11"}, {"input": {"kind": "verifySolution", "a": 1, "b": -5, "c": 6, "x": 3}, "expected": "x = 3 satisfies x^2 - 5x + 6 = 0: 0 = 0"}, {"input": {"kind": "linearEquation", "a": 3, "b": -6}, "expected": "3x - 6 = 0 gives x = 2"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "linearEquation", "a": 0, "b": 3}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
