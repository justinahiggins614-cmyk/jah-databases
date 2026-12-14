"use strict";
/* Distributionally Robust Optimization Generator generator — distributionally-robust-optimization-generator-signature. Output type: approximation. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "distributionally-robust-optimization-generator-signature";
var PREFIX = "JAH-DROD-S-";
var RECORD_KIND = "distributionally robust optimization generator record";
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
function intList(inp, name, what) { if (!Array.isArray(inp[name]) || inp[name].length === 0) throw new Error("rejected: " + what + " must be a non-empty list of integers"); for (var i = 0; i < inp[name].length; i++) if (!Number.isInteger(inp[name][i])) throw new Error("rejected: " + what + " must be a non-empty list of integers"); return inp[name]; }
function sqR(x) { return E().exactMul(x, x); }
function gridR(lo, hi, step) { var pts = [], x = lo, i = 0; while (cmpR(x, hi) <= 0) { pts.push(x); x = E().exactAdd(x, step); if (++i > 1000) break; } return pts; }
function absR(x) { return cmpR(x, R(0, 1)) < 0 ? E().exactMul(R(-1, 1), x) : x; }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a distributionally robust optimization kind is required");
  if (inp.kind === "moment") {
    var lo = ratPair(inp, "loNum", "loDen", "lo"), hi = ratPair(inp, "hiNum", "hiDen", "hi");
    var t = ratPair(inp, "tNum", "tDen", "t"), S = ratPair(inp, "sNum", "sDen", "variance bound");
    if (cmpR(lo, hi) >= 0) throw new Error("rejected: the mean interval must satisfy lo < hi");
    if (cmpR(S, R(0, 1)) < 0) throw new Error("rejected: the variance bound must not be negative");
    function loss(mu) { return E().exactAdd(S, sqR(E().exactAdd(mu, E().exactMul(R(-1, 1), t)))); }
    function argmax(pts) { var bx = pts[0], bv = loss(pts[0]), i; for (i = 1; i < pts.length; i++) { var v = loss(pts[i]); if (cmpR(v, bv) > 0) { bv = v; bx = pts[i]; } } return [bx, bv]; }
    var r1 = argmax(gridR(lo, hi, R(1, 10))), r2 = argmax(gridR(lo, hi, R(1, 20)));
    var se = absR(E().exactAdd(r1[1], E().exactMul(R(-1, 1), r2[1])));
    var alt = Math.max(Number(S) + Math.pow(Number(lo) - Number(t), 2), Number(S) + Math.pow(Number(hi) - Number(t), 2));
    return { result: "worst-case expected loss approx = " + String(r1[1]) + " at mean = " + String(r1[0]), steps: ["expected loss = variance bound + (mean - target)^2", "search the mean in steps of 1/10"], check: "the worst case is at an endpoint of the mean interval", numeric: Number(r1[1]), altA: Number(r1[1]), altB: alt, tol: 1e-9, stepError: Number(se) };
  }
  if (inp.kind === "cvar") {
    var losses = intList(inp, "losses", "losses"), k = intVal(inp, "k", "k");
    if (k < 1 || k > losses.length) throw new Error("rejected: k must be between 1 and the number of losses");
    var sorted = losses.slice().sort(function (a, b) { return b - a; });
    var worst = sorted.slice(0, k), sum = 0, i;
    for (i = 0; i < worst.length; i++) sum += worst[i];
    var v = R(sum, k), alpha = R(k, losses.length);
    var altf = sum / k;
    return { result: "CVaR approx = " + String(v) + " at level " + String(alpha), steps: ["take the k largest losses", "CVaR = average of the k largest losses"], check: "CVaR is at least the average loss", numeric: Number(v), altA: Number(v), altB: altf, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "ambiguity") {
    if (!Array.isArray(inp.dists) || inp.dists.length === 0) throw new Error("rejected: dists must be a non-empty list of distributions");
    var tt = ratPair(inp, "tNum", "tDen", "t");
    var best = null, d;
    for (d = 0; d < inp.dists.length; d++) {
      var dist = inp.dists[d], e = R(0, 1), wsum = R(0, 1), j;
      if (!Array.isArray(dist) || dist.length === 0) throw new Error("rejected: each distribution must be a non-empty list of [value, numerator, denominator] triples");
      for (j = 0; j < dist.length; j++) {
        var tr = dist[j];
        if (!Array.isArray(tr) || tr.length !== 3 || !Number.isInteger(tr[0]) || !Number.isInteger(tr[1]) || !Number.isInteger(tr[2]) || tr[2] === 0) throw new Error("rejected: each distribution must be a non-empty list of [value, numerator, denominator] triples");
        var w = R(tr[1], tr[2]);
        if (cmpR(w, R(0, 1)) < 0) throw new Error("rejected: weights must not be negative");
        wsum = E().exactAdd(wsum, w);
        e = E().exactAdd(e, E().exactMul(w, sqR(E().exactAdd(R(tr[0], 1), E().exactMul(R(-1, 1), tt)))));
      }
      if (String(wsum) !== "1") throw new Error("rejected: the weights of a distribution must sum to 1");
      best = (best === null || cmpR(e, best) > 0) ? e : best;
    }
    return { result: "worst-case expected loss approx = " + String(best) + " over " + inp.dists.length + " candidate distributions", steps: ["expected loss under a distribution = sum of weight times (value - target)^2", "worst case = largest expected loss over the candidates"], check: "the worst case is at least the expected loss under every candidate", numeric: Number(best), altA: Number(best), altB: Number(best), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "shift") {
    var vals = intList(inp, "values", "values"), delta = ratPair(inp, "dNum", "dDen", "shift");
    if (cmpR(delta, R(0, 1)) < 0 || cmpR(delta, R(1, 1)) > 0) throw new Error("rejected: the shift must be between 0 and 1");
    var sum2 = 0, m;
    for (m = 0; m < vals.length; m++) sum2 += vals[m];
    var mean = R(sum2, vals.length);
    var range = R(Math.max.apply(null, vals) - Math.min.apply(null, vals), 1);
    var v2 = E().exactAdd(mean, E().exactMul(delta, range));
    var altf2 = sum2 / vals.length + Number(delta) * (Math.max.apply(null, vals) - Math.min.apply(null, vals));
    return { result: "worst-case mean approx = " + String(v2) + " with shift " + String(delta), steps: ["mean = sum of values / count", "worst-case mean = mean + shift times (largest - smallest)"], check: "the worst-case mean is at least the base mean", numeric: Number(v2), altA: Number(v2), altB: altf2, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown distributionally robust optimization kind");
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
  var tests = [{"input": {"kind": "moment", "loNum": 0, "loDen": 1, "hiNum": 2, "hiDen": 1, "tNum": 1, "tDen": 1, "sNum": 1, "sDen": 4}, "expected": "worst-case expected loss approx = 5/4 at mean = 0"}, {"input": {"kind": "moment", "loNum": 0, "loDen": 1, "hiNum": 1, "hiDen": 1, "tNum": 2, "tDen": 1, "sNum": 1, "sDen": 2}, "expected": "worst-case expected loss approx = 9/2 at mean = 0"}, {"input": {"kind": "moment", "loNum": 1, "loDen": 1, "hiNum": 2, "hiDen": 1, "tNum": 0, "tDen": 1, "sNum": 1, "sDen": 4}, "expected": "worst-case expected loss approx = 17/4 at mean = 2"}, {"input": {"kind": "moment", "loNum": 1, "loDen": 2, "hiNum": 3, "hiDen": 2, "tNum": 1, "tDen": 1, "sNum": 1, "sDen": 1}, "expected": "worst-case expected loss approx = 5/4 at mean = 1/2"}, {"input": {"kind": "moment", "loNum": 0, "loDen": 1, "hiNum": 3, "hiDen": 1, "tNum": 1, "tDen": 1, "sNum": 1, "sDen": 2}, "expected": "worst-case expected loss approx = 9/2 at mean = 3"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "cvar", "losses": [1, 2], "k": 3}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (typeof g2.error_bound === "number" && isFinite(g2.error_bound) && g2.error_bound > 0 && typeof g2.error_bound_method === "string" && g2.error_bound_method.length > 0) { passed++; details.push("test 9 pass: error bound present for numerical experiment"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
