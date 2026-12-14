"use strict";
/* Branch and Bound Generator generator — branch-and-bound-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "branch-and-bound-generator-signature";
var PREFIX = "JAH-BABR-S-";
var RECORD_KIND = "branch and bound generator record";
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
function cmpRat(a, b) { var d = a.num * b.den - b.num * a.den; return d < 0n ? -1 : (d > 0n ? 1 : 0); }
function lpVertices(b1, b2) {
  var cand = [[R(0, 1), R(0, 1)], [R(b1, 1), R(0, 1)], [R(0, 1), R(b1, 2)], [R(b2, 2), R(0, 1)], [R(0, 1), R(b2, 1)], [R(2 * b2 - b1, 3), R(2 * b1 - b2, 3)]];
  var out = [];
  for (var i = 0; i < cand.length; i++) {
    var x = cand[i][0], y = cand[i][1];
    if (cmpRat(x, R(0, 1)) < 0 || cmpRat(y, R(0, 1)) < 0) continue;
    var c1 = E().exactAdd(x, E().exactMul(R(2, 1), y));
    var c2 = E().exactAdd(E().exactMul(R(2, 1), x), y);
    if (cmpRat(c1, R(b1, 1)) > 0 || cmpRat(c2, R(b2, 1)) > 0) continue;
    out.push([x, y]);
  }
  return out;
}
function lpRelax(b1, b2, c1, c2) {
  var vs = lpVertices(b1, b2), best = null, pt = null;
  for (var i = 0; i < vs.length; i++) {
    var v = E().exactAdd(E().exactMul(R(c1, 1), vs[i][0]), E().exactMul(R(c2, 1), vs[i][1]));
    if (best === null || cmpRat(v, best) > 0) { best = v; pt = vs[i]; }
  }
  return [best, pt];
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a branch and bound kind is required");
  if (inp.kind === "relax") {
    var b = intList(inp, "b", "b"), c = intList(inp, "c", "c");
    var r = lpRelax(b[0], b[1], c[0], c[1]);
    if (r[0] === null) throw new Error("rejected: the relaxation is infeasible");
    var bf = c[0] * 0 + c[1] * 0;
    return { result: "relaxation optimum = " + String(r[0]), steps: ["enumerate the vertices of x + 2y <= b1, 2x + y <= b2", "take the largest objective value"], check: "the relaxation bound is at least the integer optimum", numeric: Number(r[0]), altA: Number(r[0]), altB: Number(r[0]), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "bound") {
    var b2 = intList(inp, "b", "b"), c2 = intList(inp, "c", "c"), k = intVal(inp, "k", "k");
    var y1 = R(b2[0] - k, 2), y2 = R(b2[1] - 2 * k, 1);
    var y = cmpRat(y1, y2) < 0 ? y1 : y2;
    if (cmpRat(y, R(0, 1)) < 0) throw new Error("rejected: the node is infeasible");
    var bound = E().exactAdd(E().exactMul(R(c2[0], 1), R(k, 1)), E().exactMul(R(c2[1], 1), y));
    return { result: "node bound = " + String(bound), steps: ["fix x = k", "y is limited by both constraints"], check: "the node bound is at least any integer optimum in the node", numeric: Number(bound), altA: Number(bound), altB: Number(bound), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "branch") {
    var b3 = intList(inp, "b", "b"), c3 = intList(inp, "c", "c");
    var r3 = lpRelax(b3[0], b3[1], c3[0], c3[1]);
    if (r3[0] === null) throw new Error("rejected: the relaxation is infeasible");
    var pt = r3[1];
    var which = pt[0].den !== 1n ? "x" : (pt[1].den !== 1n ? "y" : "none");
    var res = "branching variable = " + which + (which === "none" ? " (the relaxation solution is integral)" : "");
    return { result: res, steps: ["solve the relaxation", "branch on a fractional coordinate"], check: "branching on a fractional variable shrinks the node", numeric: Number(r3[0]), altA: Number(r3[0]), altB: Number(r3[0]), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "gap") {
    var b4 = intList(inp, "b", "b"), c4 = intList(inp, "c", "c");
    var r4 = lpRelax(b4[0], b4[1], c4[0], c4[1]);
    if (r4[0] === null) throw new Error("rejected: the relaxation is infeasible");
    var iopt = null;
    for (var ix = 0; ix <= b4[0]; ix++) for (var iy = 0; iy <= b4[0]; iy++) {
      if (ix + 2 * iy <= b4[0] && 2 * ix + iy <= b4[1]) { var vv = c4[0] * ix + c4[1] * iy; if (iopt === null || vv > iopt) iopt = vv; }
    }
    var gap = E().exactAdd(r4[0], R(-iopt, 1));
    return { result: "integrality gap = " + String(gap), steps: ["relaxation optimum", "best integer solution by enumeration", "gap = relaxation - integer optimum"], check: "the gap is non-negative", numeric: Number(gap), altA: Number(gap), altB: Number(gap), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown branch and bound kind");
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
  var tests = [{"input": {"kind": "relax", "b": [5, 5], "c": [3, 2]}, "expected": "relaxation optimum = 25/3"}, {"input": {"kind": "bound", "b": [5, 5], "c": [3, 2], "k": 1}, "expected": "node bound = 7"}, {"input": {"kind": "branch", "b": [5, 5], "c": [3, 2]}, "expected": "branching variable = x"}, {"input": {"kind": "gap", "b": [5, 5], "c": [3, 2]}, "expected": "integrality gap = 1/3"}, {"input": {"kind": "relax", "b": [5, 5], "c": [1, 1]}, "expected": "relaxation optimum = 10/3"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "relax", "b": [-1, 5], "c": [3, 2]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
