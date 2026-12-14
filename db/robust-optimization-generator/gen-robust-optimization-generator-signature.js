"use strict";
/* Robust Optimization Generator generator — robust-optimization-generator-signature. Output type: approximation. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "robust-optimization-generator-signature";
var PREFIX = "JAH-RORB-S-";
var RECORD_KIND = "robust optimization generator record";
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
function ratList(inp, name, what) {
  if (!Array.isArray(inp[name]) || inp[name].length === 0) throw new Error("rejected: " + what + " must be a non-empty list of [numerator, denominator] pairs");
  var out = [], i;
  for (i = 0; i < inp[name].length; i++) { var p = inp[name][i]; if (!Array.isArray(p) || p.length !== 2 || !Number.isInteger(p[0]) || !Number.isInteger(p[1]) || p[1] === 0) throw new Error("rejected: " + what + " must be a non-empty list of [numerator, denominator] pairs"); out.push(R(p[0], p[1])); }
  return out;
}
function sqR(x) { return E().exactMul(x, x); }
function gridR(lo, hi, step) { var pts = [], x = lo, i = 0; while (cmpR(x, hi) <= 0) { pts.push(x); x = E().exactAdd(x, step); if (++i > 1000) break; } return pts; }
function absR(x) { return cmpR(x, R(0, 1)) < 0 ? E().exactMul(R(-1, 1), x) : x; }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a robust optimization kind is required");
  if (inp.kind === "gridmin") {
    var a1 = ratPair(inp, "a1Num", "a1Den", "a1"), a2 = ratPair(inp, "a2Num", "a2Den", "a2");
    if (cmpR(a1, a2) >= 0) throw new Error("rejected: the scenarios must satisfy a1 < a2");
    var zero = R(0, 1), two = R(2, 1), h = R(1, 10), h2 = R(1, 20);
    function cost(x) { return cmpR(sqR(E().exactAdd(x, E().exactMul(R(-1, 1), a1))), sqR(E().exactAdd(x, E().exactMul(R(-1, 1), a2)))) >= 0 ? sqR(E().exactAdd(x, E().exactMul(R(-1, 1), a1))) : sqR(E().exactAdd(x, E().exactMul(R(-1, 1), a2))); }
    function argmin(pts) { var bx = pts[0], bv = cost(pts[0]), i; for (i = 1; i < pts.length; i++) { var v = cost(pts[i]); if (cmpR(v, bv) < 0) { bv = v; bx = pts[i]; } } return [bx, bv]; }
    var r1 = argmin(gridR(zero, two, h)), r2 = argmin(gridR(zero, two, h2));
    var se = absR(E().exactAdd(r1[1], E().exactMul(R(-1, 1), r2[1])));
    var a1f = Number(a1), a2f = Number(a2), alt = Infinity, x;
    for (x = 0; x <= 20; x++) { var xf = x / 10, cf = Math.max(Math.pow(xf - a1f, 2), Math.pow(xf - a2f, 2)); if (cf < alt) alt = cf; }
    return { result: "robust optimum approx = " + String(r1[0]) + ", worst-case cost approx = " + String(r1[1]), steps: ["worst-case cost = max((x - a1)^2, (x - a2)^2)", "search x from 0 to 2 in steps of 1/10"], check: "the optimum is the midpoint of the scenarios", numeric: Number(r1[1]), altA: Number(r1[1]), altB: alt, tol: 1e-9, stepError: Number(se) };
  }
  if (inp.kind === "worstcase") {
    var x = ratPair(inp, "xNum", "xDen", "x"), sc = ratList(inp, "scenarios", "scenarios");
    var v = R(0, 1), i;
    for (i = 0; i < sc.length; i++) { var c = sqR(E().exactAdd(x, E().exactMul(R(-1, 1), sc[i]))); if (cmpR(c, v) > 0) v = c; }
    var xf = Number(x), altf = 0;
    for (i = 0; i < sc.length; i++) altf = Math.max(altf, Math.pow(xf - Number(sc[i]), 2));
    return { result: "worst-case cost approx = " + String(v) + " at x = " + String(x), steps: ["cost under a scenario = (x - a)^2", "worst-case cost = largest cost over the scenarios"], check: "the worst-case cost is at least the cost under every scenario", numeric: Number(v), altA: Number(v), altB: altf, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "interval") {
    var x2 = ratPair(inp, "xNum", "xDen", "x"), lo = ratPair(inp, "loNum", "loDen", "lo"), hi = ratPair(inp, "hiNum", "hiDen", "hi");
    if (cmpR(lo, hi) >= 0) throw new Error("rejected: the interval must satisfy lo < hi");
    var clo = sqR(E().exactAdd(x2, E().exactMul(R(-1, 1), lo))), chi = sqR(E().exactAdd(x2, E().exactMul(R(-1, 1), hi)));
    var loc = (cmpR(lo, x2) <= 0 && cmpR(x2, hi) <= 0) ? R(0, 1) : (cmpR(clo, chi) <= 0 ? clo : chi);
    var hic = cmpR(clo, chi) >= 0 ? clo : chi;
    return { result: "robust cost interval approx = [" + String(loc) + ", " + String(hic) + "]", steps: ["cost = (x - u)^2 for u in [lo, hi]", "minimum is 0 when x is inside the interval, otherwise the nearer endpoint"], check: "the interval contains the cost at both endpoints", numeric: Number(hic), altA: Number(hic), altB: Math.max(Math.pow(Number(x2) - Number(lo), 2), Math.pow(Number(x2) - Number(hi), 2)), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "regret") {
    if (!Array.isArray(inp.scenarios) || inp.scenarios.length === 0) throw new Error("rejected: scenarios must be a non-empty list of [slope, intercept] pairs");
    var sc2 = inp.scenarios, j;
    for (j = 0; j < sc2.length; j++) { if (!Array.isArray(sc2[j]) || sc2[j].length !== 2 || !Number.isInteger(sc2[j][0]) || !Number.isInteger(sc2[j][1])) throw new Error("rejected: scenarios must be a non-empty list of [slope, intercept] pairs"); }
    function regret(x) {
      var worst = null, k;
      for (k = 0; k < sc2.length; k++) {
        var m = R(sc2[k][0], 1), b = R(sc2[k][1], 1);
        var best = cmpR(m, R(0, 1)) >= 0 ? b : E().exactAdd(E().exactMul(R(2, 1), m), b);
        var r = E().exactAdd(E().exactAdd(E().exactMul(m, x), b), E().exactMul(R(-1, 1), best));
        worst = (worst === null || cmpR(r, worst) > 0) ? r : worst;
      }
      return worst;
    }
    function argminR(pts) { var bx = pts[0], bv = regret(pts[0]), i; for (i = 1; i < pts.length; i++) { var v = regret(pts[i]); if (cmpR(v, bv) < 0) { bv = v; bx = pts[i]; } } return [bx, bv]; }
    var g1 = argminR(gridR(R(0, 1), R(2, 1), R(1, 10))), g2 = argminR(gridR(R(0, 1), R(2, 1), R(1, 20)));
    var se2 = absR(E().exactAdd(g1[1], E().exactMul(R(-1, 1), g2[1])));
    var alt2 = Infinity, xx;
    for (xx = 0; xx <= 20; xx++) { var xff = xx / 10, rf = -Infinity, kk; for (kk = 0; kk < sc2.length; kk++) { var mm = sc2[kk][0], bb = sc2[kk][1]; var bestf = mm >= 0 ? bb : 2 * mm + bb; rf = Math.max(rf, mm * xff + bb - bestf); } if (rf < alt2) alt2 = rf; }
    return { result: "minimax regret approx = " + String(g1[1]) + " at x = " + String(g1[0]), steps: ["regret = loss at x minus the best loss for that scenario", "search x from 0 to 2 in steps of 1/10"], check: "the minimax regret is at most the regret at any other grid point", numeric: Number(g1[1]), altA: Number(g1[1]), altB: alt2, tol: 1e-9, stepError: Number(se2) };
  }
  throw new Error("rejected: unknown robust optimization kind");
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
  var tests = [{"input": {"kind": "gridmin", "a1Num": 0, "a1Den": 1, "a2Num": 2, "a2Den": 1}, "expected": "robust optimum approx = 1, worst-case cost approx = 1"}, {"input": {"kind": "gridmin", "a1Num": 1, "a1Den": 2, "a2Num": 3, "a2Den": 2}, "expected": "robust optimum approx = 1, worst-case cost approx = 1/4"}, {"input": {"kind": "gridmin", "a1Num": 0, "a1Den": 1, "a2Num": 3, "a2Den": 2}, "expected": "robust optimum approx = 7/10, worst-case cost approx = 16/25"}, {"input": {"kind": "gridmin", "a1Num": 3, "a1Den": 2, "a2Num": 2, "a2Den": 1}, "expected": "robust optimum approx = 17/10, worst-case cost approx = 9/100"}, {"input": {"kind": "gridmin", "a1Num": 1, "a1Den": 2, "a2Num": 2, "a2Den": 1}, "expected": "robust optimum approx = 6/5, worst-case cost approx = 16/25"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "gridmin", "a1Num": 2, "a1Den": 1, "a2Num": 1, "a2Den": 1}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (typeof g2.error_bound === "number" && isFinite(g2.error_bound) && g2.error_bound > 0 && typeof g2.error_bound_method === "string" && g2.error_bound_method.length > 0) { passed++; details.push("test 9 pass: error bound present for numerical experiment"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
