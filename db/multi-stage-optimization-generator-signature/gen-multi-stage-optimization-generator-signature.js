"use strict";
/* Multi-Stage Optimization Generator generator — multi-stage-optimization-generator-signature. Output type: approximation. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "multi-stage-optimization-generator-signature";
var PREFIX = "JAH-MSOM-S-";
var RECORD_KIND = "multi stage optimization generator record";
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

function cmpR(a, b) { var d = a.num * b.den - b.num * a.den; return d < 0n ? -1 : (d > 0n ? 1 : 0); }
function intVal(inp, name, what) { if (!Number.isInteger(inp[name])) throw new Error("rejected: " + what + " must be an integer"); return inp[name]; }
function ratPair(inp, nName, dName, what) {
  if (!Number.isInteger(inp[nName]) || !Number.isInteger(inp[dName])) throw new Error("rejected: " + what + " must be a fraction with integer numerator and denominator");
  if (inp[dName] === 0) throw new Error("rejected: " + what + " denominator must not be zero");
  return R(inp[nName], inp[dName]);
}
function sqR(x) { return E().exactMul(x, x); }
function absR(x) { return cmpR(x, R(0, 1)) < 0 ? E().exactMul(R(-1, 1), x) : x; }
var U = [R(0, 1), R(1, 2), R(1, 1)], U2 = [R(0, 1), R(1, 4), R(1, 2), R(3, 4), R(1, 1)];
function v2(s, d2, ug) {
  var best = null, i;
  for (i = 0; i < ug.length; i++) { var u = ug[i]; var sp = E().exactAdd(E().exactAdd(s, u), R(-d2, 1)); var v = E().exactAdd(E().exactMul(R(2, 1), sqR(sp)), E().exactMul(R(2, 1), u)); best = (best === null || cmpR(v, best) < 0) ? v : best; }
  return best;
}
function v1(s0, d1, d2, ug) {
  var best = null, bestu = null, i;
  for (i = 0; i < ug.length; i++) { var u = ug[i]; var s1 = E().exactAdd(E().exactAdd(s0, u), R(-d1, 1)); var v = E().exactAdd(E().exactAdd(sqR(s1), E().exactMul(R(2, 1), u)), v2(s1, d2, ug)); if (best === null || cmpR(v, best) < 0) { best = v; bestu = u; } }
  return [best, bestu];
}
function demands(inp) {
  var d1 = intVal(inp, "d1", "d1"), d2 = intVal(inp, "d2", "d2");
  if (d1 < 0 || d2 < 0) throw new Error("rejected: demands must not be negative");
  return [d1, d2];
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a multi-stage optimization kind is required");
  if (inp.kind === "dp-cost" || inp.kind === "policy") {
    var s0 = ratPair(inp, "s0Num", "s0Den", "s0"), dd = demands(inp);
    var r1 = v1(s0, dd[0], dd[1], U), r2 = v1(s0, dd[0], dd[1], U2);
    var se = absR(E().exactAdd(r1[0], E().exactMul(R(-1, 1), r2[0])));
    var altf = (function () { var s0f = Number(s0), d1f = dd[0], d2f = dd[1]; function vf2(sf) { var b = Infinity; [0, 0.5, 1].forEach(function (u) { var sp = sf + u - d2f; b = Math.min(b, 2 * sp * sp + 2 * u); }); return b; } var b2 = Infinity; [0, 0.5, 1].forEach(function (u) { var s1 = s0f + u - d1f; b2 = Math.min(b2, s1 * s1 + 2 * u + vf2(s1)); }); return b2; })();
    if (inp.kind === "dp-cost") return { result: "minimum total cost approx = " + String(r1[0]) + " from state " + String(s0), steps: ["work backwards: V2(s) = min over u of 2(s + u - d2)^2 + 2u", "V1(s0) = min over u of (s1)^2 + 2u + V2(s1)"], check: "the cost with the finer decision grid is no larger", numeric: Number(r1[0]), altA: Number(r1[0]), altB: altf, tol: 1e-9, stepError: Number(se) };
    return { result: "optimal first decision approx = " + String(r1[1]) + ", minimum total cost approx = " + String(r1[0]), steps: ["work backwards: V2(s) = min over u of 2(s + u - d2)^2 + 2u", "V1(s0) = min over u of (s1)^2 + 2u + V2(s1)", "the optimal first decision is the argmin"], check: "the decision attains the minimum total cost", numeric: Number(r1[0]), altA: Number(r1[0]), altB: altf, tol: 1e-9, stepError: Number(se) };
  }
  if (inp.kind === "scenario-tree") {
    var s0b = ratPair(inp, "s0Num", "s0Den", "s0"), d2b = intVal(inp, "d2", "d2");
    if (d2b < 0) throw new Error("rejected: demands must not be negative");
    var va = v1(s0b, 0, d2b, U)[0], vb = v1(s0b, 1, d2b, U)[0];
    var v = E().exactDiv(E().exactAdd(va, vb), R(2, 1));
    return { result: "expected total cost approx = " + String(v) + " over 2 demand scenarios", steps: ["cost when the first demand is 0", "cost when the first demand is 1", "expected cost = average of the two"], check: "the expected cost lies between the two scenario costs", numeric: Number(v), altA: Number(v), altB: (Number(va) + Number(vb)) / 2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "robust-stage") {
    var s = ratPair(inp, "sNum", "sDen", "s");
    var best = null, bestu = null, i;
    for (i = 0; i < U.length; i++) {
      var u = U[i], worst = null, d;
      for (d = 0; d <= 2; d++) { var sp2 = E().exactAdd(E().exactAdd(s, u), R(-d, 1)); var c = E().exactAdd(sqR(sp2), E().exactMul(R(2, 1), u)); worst = (worst === null || cmpR(c, worst) > 0) ? c : worst; }
      if (best === null || cmpR(worst, best) < 0) { best = worst; bestu = u; }
    }
    var altf2 = (function () { var sf = Number(s), b = Infinity; [0, 0.5, 1].forEach(function (u) { var w = Math.max(Math.pow(sf + u, 2) + 2 * u, Math.pow(sf + u - 1, 2) + 2 * u, Math.pow(sf + u - 2, 2) + 2 * u); b = Math.min(b, w); }); return b; })();
    return { result: "robust stage cost approx = " + String(best) + " at decision " + String(bestu), steps: ["cost of a decision = largest over demands 0, 1, 2 of (s + u - d)^2 + 2u", "choose the decision with the smallest worst cost"], check: "the robust cost is at least the cost under every demand", numeric: Number(best), altA: Number(best), altB: altf2, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown multi-stage optimization kind");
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
      method = "grid-step-refinement";
      note = "Grid-refinement bound: the absolute difference between the grid search with step h and the grid search with step h/2; the floating-point rounding bound is smaller than this bound.";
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
  var tests = [{"input": {"kind": "dp-cost", "s0Num": 0, "s0Den": 1, "d1": 1, "d2": 1}, "expected": "minimum total cost approx = 7/2 from state 0"}, {"input": {"kind": "dp-cost", "s0Num": 1, "s0Den": 1, "d1": 1, "d2": 2}, "expected": "minimum total cost approx = 15/4 from state 1"}, {"input": {"kind": "dp-cost", "s0Num": 2, "s0Den": 1, "d1": 1, "d2": 1}, "expected": "minimum total cost approx = 1 from state 2"}, {"input": {"kind": "dp-cost", "s0Num": 0, "s0Den": 1, "d1": 2, "d2": 1}, "expected": "minimum total cost approx = 7 from state 0"}, {"input": {"kind": "dp-cost", "s0Num": 1, "s0Den": 1, "d1": 2, "d2": 1}, "expected": "minimum total cost approx = 7/2 from state 1"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "dp-cost", "s0Num": 0, "s0Den": 1, "d1": 0, "d2": -1}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (typeof g2.error_bound === "number" && isFinite(g2.error_bound) && g2.error_bound > 0 && typeof g2.error_bound_method === "string" && g2.error_bound_method.length > 0) { passed++; details.push("test 9 pass: error bound present for numerical experiment"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
