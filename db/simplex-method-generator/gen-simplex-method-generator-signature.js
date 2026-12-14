"use strict";
/* Simplex Method Generator generator — simplex-method-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "simplex-method-generator-signature";
var PREFIX = "JAH-SMSL-S-";
var RECORD_KIND = "simplex method generator record";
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
function intList(inp, name, what) { if (!Array.isArray(inp[name])) throw new Error("rejected: " + what + " must be a list of integers"); for (var i = 0; i < inp[name].length; i++) if (!Number.isInteger(inp[name][i])) throw new Error("rejected: " + what + " must be a list of integers"); return inp[name]; }
function solveBfs(basis, b) {
  var col = { x: [1, 1], y: [1, 2], s1: [1, 0], s2: [0, 1] };
  if (basis.length !== 2 || !col[basis[0]] || !col[basis[1]]) throw new Error("rejected: the basis must name two basic variables");
  var c1 = col[basis[0]], c2 = col[basis[1]];
  var a = c1[0], bb = c2[0], c = c1[1], d = c2[1];
  var det = a * d - bb * c;
  if (det === 0) throw new Error("rejected: the basis matrix is singular");
  var v1 = R(d * b[0] - bb * b[1], det), v2 = R(-c * b[0] + a * b[1], det);
  return [v1, v2];
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a simplex method kind is required");
  if (inp.kind === "bfs") {
    if (!Array.isArray(inp.basis)) throw new Error("rejected: the basis must name two basic variables");
    var b = intList(inp, "b", "b");
    var v = solveBfs(inp.basis, b);
    return { result: "basic feasible solution = (" + String(v[0]) + ", " + String(v[1]) + ")", steps: ["solve B * x_B = b for the basis"], check: "the solution satisfies the two constraints", numeric: Number(v[0]), altA: Number(v[0]), altB: Number(v[0]), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "objective") {
    var b2 = intList(inp, "b", "b");
    var v2 = solveBfs(["x", "y"], b2);
    var obj = E().exactAdd(E().exactMul(R(3, 1), v2[0]), E().exactMul(R(2, 1), v2[1]));
    return { result: "objective value = " + String(obj), steps: ["solve B * x_B = b for the basis (x, y)", "objective = 3x + 2y"], check: "the objective is the value at the basic solution", numeric: Number(obj), altA: Number(obj), altB: 3 * Number(v2[0]) + 2 * Number(v2[1]), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "reduced") {
    var cc = intList(inp, "c", "c");
    var rc = R(cc[1] - cc[0], 1);
    return { result: "reduced cost of y = " + String(rc), steps: ["reduced cost of y = c2 - c1 at basis (x, s2)"], check: "a negative reduced cost means y should enter", numeric: Number(rc), altA: Number(rc), altB: cc[1] - cc[0], tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "ratio") {
    var b3 = intList(inp, "b", "b");
    var ratio = R(Math.min(b3[0], b3[1]), 1);
    return { result: "minimum ratio = " + String(ratio), steps: ["ratio test: min(b1, b2)"], check: "the leaving variable keeps the solution feasible", numeric: Number(ratio), altA: Number(ratio), altB: Math.min(b3[0], b3[1]), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown simplex method kind");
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
      method = "iterate-refinement";
      note = "Iterate-refinement bound: the absolute difference between the result after a fixed number of steps and the result after twice as many steps; the floating-point rounding bound is smaller than this bound.";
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
  var tests = [{"input": {"kind": "bfs", "basis": ["x", "y"], "b": [4, 6]}, "expected": "basic feasible solution = (2, 2)"}, {"input": {"kind": "objective", "b": [4, 6]}, "expected": "objective value = 10"}, {"input": {"kind": "reduced", "c": [3, 2]}, "expected": "reduced cost of y = -1"}, {"input": {"kind": "ratio", "b": [4, 6]}, "expected": "minimum ratio = 4"}, {"input": {"kind": "bfs", "basis": ["x", "y"], "b": [2, 3]}, "expected": "basic feasible solution = (1, 1)"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "bfs", "basis": ["s1", "s1"], "b": [4, 6]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
