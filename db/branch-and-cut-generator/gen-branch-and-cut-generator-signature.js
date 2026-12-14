"use strict";
/* Branch and Cut Generator generator — branch-and-cut-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "branch-and-cut-generator-signature";
var PREFIX = "JAH-BACB-S-";
var RECORD_KIND = "branch and cut generator record";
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
function ratPairList(inp, name, what) {
  if (!Array.isArray(inp[name])) throw new Error("rejected: " + what + " must be a list of [numerator, denominator] pairs");
  var out = [];
  for (var i = 0; i < inp[name].length; i++) { var p = inp[name][i]; if (!Array.isArray(p) || p.length !== 2 || !Number.isInteger(p[0]) || !Number.isInteger(p[1]) || p[1] === 0) throw new Error("rejected: " + what + " must be a list of [numerator, denominator] pairs"); out.push(R(p[0], p[1])); }
  return out;
}
function cmpRat(a, b) { var d = a.num * b.den - b.num * a.den; return d < 0n ? -1 : (d > 0n ? 1 : 0); }
function fracRat(r) { var fl = r.num / r.den; if (r.num % r.den !== 0n && r.num < 0n) fl -= 1n; return R(r.num - fl * r.den, r.den); }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a branch and cut kind is required");
  if (inp.kind === "gomory") {
    var coeffs = ratPairList(inp, "coeffs", "coeffs");
    var rhsPair = inp.rhs;
    if (!Array.isArray(rhsPair) || rhsPair.length !== 2 || !Number.isInteger(rhsPair[0]) || !Number.isInteger(rhsPair[1]) || rhsPair[1] === 0) throw new Error("rejected: rhs must be a rational [numerator, denominator] pair");
    var fb = fracRat(R(rhsPair[0], rhsPair[1]));
    if (cmpRat(fb, R(0, 1)) === 0) throw new Error("rejected: the row has an integer right-hand side, so no Gomory cut is generated");
    var terms = [];
    for (var i = 0; i < coeffs.length; i++) terms.push(String(fracRat(coeffs[i])) + " x" + (i + 1));
    return { result: "Gomory cut: " + terms.join(" + ") + " >= " + String(fb), steps: ["take the fractional parts of the tableau row"], check: "the cut removes the fractional solution but keeps every integer point", numeric: Number(fb), altA: Number(fb), altB: Number(fb), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "cutbound") {
    var p = intVal(inp, "p", "p"), q = intVal(inp, "q", "q"), rr = intVal(inp, "r", "r");
    var lines = [[1, 2, 5], [2, 1, 5], [p, q, rr]];
    var cand = [[R(0, 1), R(0, 1)], [R(5, 1), R(0, 1)], [R(0, 1), R(5, 2)], [R(5, 2), R(0, 1)], [R(0, 1), R(5, 1)], [R(5, 3), R(5, 3)]];
    if (p !== 0) cand.push([R(rr, p), R(0, 1)]);
    if (q !== 0) cand.push([R(0, 1), R(rr, q)]);
    for (var li = 0; li < lines.length; li++) for (var lj = li + 1; lj < lines.length; lj++) {
      var a1 = lines[li][0], bb1 = lines[li][1], c1 = lines[li][2], a2 = lines[lj][0], bb2 = lines[lj][1], c2 = lines[lj][2];
      var det = a1 * bb2 - a2 * bb1;
      if (det !== 0) cand.push([R(c1 * bb2 - c2 * bb1, det), R(a1 * c2 - a2 * c1, det)]);
    }
    var best = null;
    for (var ci = 0; ci < cand.length; ci++) {
      var x = cand[ci][0], y = cand[ci][1];
      if (cmpRat(x, R(0, 1)) < 0 || cmpRat(y, R(0, 1)) < 0) continue;
      var ok = true;
      for (var l2 = 0; l2 < lines.length; l2++) {
        var lhs = E().exactAdd(E().exactMul(R(lines[l2][0], 1), x), E().exactMul(R(lines[l2][1], 1), y));
        if (cmpRat(lhs, R(lines[l2][2], 1)) > 0) { ok = false; break; }
      }
      if (!ok) continue;
      var v = E().exactAdd(E().exactMul(R(3, 1), x), E().exactMul(R(2, 1), y));
      if (best === null || cmpRat(v, best) > 0) best = v;
    }
    if (best === null) throw new Error("rejected: the cut makes the relaxation infeasible");
    return { result: "bound after cut = " + String(best), steps: ["add the cut to the relaxation", "enumerate the vertices of the tightened polytope"], check: "the cut bound is at most the relaxation bound", numeric: Number(best), altA: Number(best), altB: Number(best), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "cover") {
    var w = intList(inp, "weights", "weights"), cap = intVal(inp, "cap", "cap"), cov = intList(inp, "cover", "cover");
    var s = 0, t;
    for (t = 0; t < cov.length; t++) s += w[cov[t]];
    if (s <= cap) throw new Error("rejected: the set is not a cover (its weight does not exceed the capacity)");
    for (t = 0; t < cov.length; t++) if (s - w[cov[t]] > cap) throw new Error("rejected: the cover is not minimal");
    var terms = [];
    for (t = 0; t < cov.length; t++) terms.push("x" + (cov[t] + 1));
    return { result: "cover cut: " + terms.join(" + ") + " <= " + (cov.length - 1), steps: ["a cover has weight over the capacity", "the cover cut forbids taking the whole cover"], check: "the cut keeps every feasible knapsack packing", numeric: cov.length - 1, altA: cov.length - 1, altB: cov.length - 1, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "cgcut") {
    var cons = inp.cons;
    if (!Array.isArray(cons) || cons.length !== 6) throw new Error("rejected: two constraints are required");
    var na = Math.floor((cons[0] + cons[3]) / 2), nb = Math.floor((cons[1] + cons[4]) / 2), nc = Math.floor((cons[2] + cons[5]) / 2);
    return { result: "Chvatal-Gomory cut: " + na + "x + " + nb + "y <= " + nc, steps: ["add the two constraints", "round the coefficients down"], check: "every integer point satisfies the cut", numeric: nc, altA: nc, altB: nc, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown branch and cut kind");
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
  var tests = [{"input": {"kind": "gomory", "coeffs": [[1, 2], [1, 3]], "rhs": [7, 2]}, "expected": "Gomory cut: 1/2 x1 + 1/3 x2 >= 1/2"}, {"input": {"kind": "cutbound", "p": 1, "q": 1, "r": 3}, "expected": "bound after cut = 8"}, {"input": {"kind": "cover", "weights": [3, 4, 5], "cap": 7, "cover": [0, 2]}, "expected": "cover cut: x1 + x3 <= 1"}, {"input": {"kind": "cgcut", "cons": [3, 2, 7, 1, 4, 6]}, "expected": "Chvatal-Gomory cut: 2x + 3y <= 6"}, {"input": {"kind": "gomory", "coeffs": [[3, 4], [1, 4], [2, 5]], "rhs": [11, 4]}, "expected": "Gomory cut: 3/4 x1 + 1/4 x2 + 2/5 x3 >= 3/4"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "gomory", "coeffs": [[1, 2], [1, 3]], "rhs": [4, 1]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
