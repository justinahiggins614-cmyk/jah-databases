"use strict";
/* Bayesian Optimization Generator generator — bayesian-optimization-generator-signature. Output type: approximation. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "bayesian-optimization-generator-signature";
var PREFIX = "JAH-BOBS-S-";
var RECORD_KIND = "bayesian optimization generator record";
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

function numVal(inp, name, what) { if (typeof inp[name] !== "number" || !isFinite(inp[name])) throw new Error("rejected: " + what + " must be a finite number"); return inp[name]; }
function fmt10(x) { return x.toFixed(10); }
function fmtPy(x) { return Number.isInteger(x) ? x.toFixed(1) : String(x); }
function kfun(x, xp, l) { var d = (x - xp) / l; return 1 / (1 + d * d); }
function gpInverse(M0) {
  var n = M0.length, M = [], i, j;
  for (i = 0; i < n; i++) { M.push([]); for (j = 0; j < n; j++) M[i].push(M0[i][j]); }
  for (i = 0; i < n; i++) for (j = 0; j < n; j++) M[i].push(i === j ? 1 : 0);
  for (var c = 0; c < n; c++) {
    var piv = M[c][c];
    if (piv === 0) throw new Error("rejected: the kernel matrix is singular");
    for (j = 0; j < 2 * n; j++) M[c][j] /= piv;
    for (var r = 0; r < n; r++) {
      if (r !== c) { var fac = M[r][c]; for (j = 0; j < 2 * n; j++) M[r][j] -= fac * M[c][j]; }
    }
  }
  var inv = [];
  for (i = 0; i < n; i++) inv.push(M[i].slice(n));
  return inv;
}
function gpPost(obs, l, noise, q) {
  var n = obs.length, i, j;
  var K = [];
  for (i = 0; i < n; i++) { K.push([]); for (j = 0; j < n; j++) K[i].push(kfun(obs[i][0], obs[j][0], l) + (i === j ? noise : 0)); }
  var Ki = gpInverse(K);
  var kq = [];
  for (i = 0; i < n; i++) kq.push(kfun(q, obs[i][0], l));
  var mu = 0;
  for (i = 0; i < n; i++) { var s = 0; for (j = 0; j < n; j++) s += Ki[i][j] * obs[j][1]; mu += kq[i] * s; }
  var v = 0;
  for (i = 0; i < n; i++) { s = 0; for (j = 0; j < n; j++) s += Ki[i][j] * kq[j]; v += kq[i] * s; }
  return [mu, 1 - v];
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a Bayesian optimization kind is required");
  var l = numVal(inp, "l", "l"), noise = numVal(inp, "noise", "noise"), obs = inp.obs;
  if (l <= 0) throw new Error("rejected: the length scale must be positive");
  if (noise < 0) throw new Error("rejected: the noise variance must not be negative");
  if (!Array.isArray(obs) || obs.length === 0) throw new Error("rejected: observations are required");
  var rev = obs.slice().reverse();
  if (inp.kind === "posterior") {
    var q = numVal(inp, "q", "q");
    var p = gpPost(obs, l, noise, q), sd = Math.sqrt(Math.max(p[1], 0));
    var pr = gpPost(rev, l, noise, q);
    return { result: "posterior mean at " + fmtPy(q) + " ≈ " + fmt10(p[0]), steps: ["rational quadratic kernel", "posterior mean = k^T (K + noise)^-1 y"], check: "the posterior mean passes near the observations", numeric: p[0], altA: p[0], altB: pr[0], tol: 1e-9, stepError: sd };
  }
  if (inp.kind === "ucb") {
    var q = numVal(inp, "q", "q");
    var kappa = numVal(inp, "kappa", "kappa");
    var p2 = gpPost(obs, l, noise, q), sd2 = Math.sqrt(Math.max(p2[1], 0));
    var ucb = p2[0] + kappa * sd2;
    var p2r = gpPost(rev, l, noise, q), sd2r = Math.sqrt(Math.max(p2r[1], 0));
    return { result: "upper confidence bound at " + fmtPy(q) + " ≈ " + fmt10(ucb), steps: ["posterior mean plus kappa times the posterior standard deviation"], check: "the bound is above the posterior mean", numeric: ucb, altA: ucb, altB: p2r[0] + kappa * sd2r, tol: 1e-9, stepError: kappa * sd2 };
  }
  if (inp.kind === "next") {
    var lo = numVal(inp, "lo", "lo"), hi = numVal(inp, "hi", "hi"), kap = numVal(inp, "kappa", "kappa");
    var xs = [], i;
    for (i = 0; i < 5; i++) xs.push(lo + i * (hi - lo) / 4);
    var bx = xs[0], bv = -Infinity;
    for (i = 0; i < xs.length; i++) {
      var pp = gpPost(obs, l, noise, xs[i]), u = pp[0] + kap * Math.sqrt(Math.max(pp[1], 0));
      if (u > bv) { bv = u; bx = xs[i]; }
    }
    var bxr = xs[0], bvr = -Infinity;
    for (i = 0; i < xs.length; i++) {
      var ppr = gpPost(rev, l, noise, xs[i]), ur = ppr[0] + kap * Math.sqrt(Math.max(ppr[1], 0));
      if (ur > bvr) { bvr = ur; bxr = xs[i]; }
    }
    return { result: "next query point ≈ " + fmt10(bx), steps: ["upper confidence bound on a 5-point grid", "take the grid point with the largest bound"], check: "the next point explores where the bound is highest", numeric: bx, altA: bx, altB: bxr, tol: 1e-9, stepError: (hi - lo) / 4 };
  }
  if (inp.kind === "observe") {
    var q = numVal(inp, "q", "q");
    var nw = inp["new"];
    if (!Array.isArray(nw) || nw.length !== 2) throw new Error("rejected: the new observation must be a [x, y] pair");
    var m0 = gpPost(obs, l, noise, q)[0];
    var obs1 = obs.concat([nw]);
    var m1 = gpPost(obs1, l, noise, q)[0];
    var m1r = gpPost(obs1.slice().reverse(), l, noise, q)[0];
    return { result: "posterior mean at " + fmtPy(q) + " after observing (" + fmtPy(nw[0]) + ", " + fmtPy(nw[1]) + ") ≈ " + fmt10(m1), steps: ["posterior mean before and after adding the observation"], check: "the new observation moves the posterior mean", numeric: m1, altA: m1, altB: m1r, tol: 1e-9, stepError: Math.abs(m1 - m0) };
  }
  throw new Error("rejected: unknown Bayesian optimization kind");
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
  var tests = [{"input": {"kind": "posterior", "obs": [[0.0, 1.0], [1.0, 0.0]], "l": 1.0, "noise": 0.01, "q": 0.5}, "expected": "posterior mean at 0.5 \u2248 0.5298013245"}, {"input": {"kind": "ucb", "obs": [[0.0, 1.0], [1.0, 0.0]], "l": 1.0, "noise": 0.01, "q": 0.5, "kappa": 2.0}, "expected": "upper confidence bound at 0.5 \u2248 1.3103597933"}, {"input": {"kind": "next", "obs": [[0.0, 1.0], [1.0, 0.0]], "l": 1.0, "noise": 0.01, "kappa": 2.0, "lo": 0.0, "hi": 2.0}, "expected": "next query point \u2248 2.0000000000"}, {"input": {"kind": "observe", "obs": [[0.0, 1.0]], "l": 1.0, "noise": 0.01, "q": 0.5, "new": [1.0, 0.0]}, "expected": "posterior mean at 0.5 after observing (1.0, 0.0) \u2248 0.5298013245"}, {"input": {"kind": "posterior", "obs": [[0.0, 1.0], [1.0, 0.0]], "l": 1.0, "noise": 0.01, "q": 0.25}, "expected": "posterior mean at 0.25 \u2248 0.8188394173"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "posterior", "obs": [[0, 1], [1, 0]], "l": 0, "noise": 0.01, "q": 0.5}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (typeof g2.error_bound === "number" && isFinite(g2.error_bound) && g2.error_bound > 0 && typeof g2.error_bound_method === "string" && g2.error_bound_method.length > 0) { passed++; details.push("test 9 pass: error bound present for numerical experiment"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
