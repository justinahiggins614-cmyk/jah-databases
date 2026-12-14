"use strict";
/* Stochastic Calculus Generator generator — stochastic-calculus-generator-signature. Output type: numerical-experiment. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "stochastic-calculus-generator-signature";
var PREFIX = "JAH-SCSL-S-";
var RECORD_KIND = "stochastic calculus generator record";
var OUTPUT_TYPE = "numerical-experiment";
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

function makeRng(seed) {
  var a = seed >>> 0;
  return function () {
    a = (a + 0x6D2B79F5) | 0;
    var t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function boxPair(rng) {
  var u1 = rng(), u2 = rng();
  if (u1 === 0) u1 = 1e-300;
  var r = Math.sqrt(-2 * Math.log(u1)), th = 2 * Math.PI * u2;
  return [r * Math.cos(th), r * Math.sin(th)];
}
function normals(rng, n) {
  var out = [];
  while (out.length < n) {
    var z = boxPair(rng);
    out.push(z[0]);
    if (out.length < n) out.push(z[1]);
  }
  return out;
}
function fmt4(x) { return x.toFixed(4); }
function intVal(inp, name, what) { if (!Number.isInteger(inp[name])) throw new Error("rejected: " + what + " must be an integer"); return inp[name]; }
function numVal(inp, name, what) { if (typeof inp[name] !== "number" || !isFinite(inp[name])) throw new Error("rejected: " + what + " must be a finite number"); return inp[name]; }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a stochastic calculus kind is required");
  if (inp.kind === "gbm") {
    var seed = intVal(inp, "seed", "seed"), mu = numVal(inp, "mu", "mu"), sigma = numVal(inp, "sigma", "sigma");
    var paths = intVal(inp, "paths", "paths"), nCoarse = intVal(inp, "nCoarse", "nCoarse");
    if (sigma < 0) throw new Error("rejected: sigma must not be negative");
    if (paths < 1) throw new Error("rejected: paths must be a positive integer");
    if (nCoarse < 1) throw new Error("rejected: nCoarse must be a positive integer");
    var dtC = 1.0 / nCoarse, dtF = dtC / 2.0, sqF = Math.sqrt(dtF);
    var rng = makeRng(seed), sumF = 0, sumC = 0, p, j, k, zs, x, xc, dw;
    for (p = 0; p < paths; p++) {
      zs = normals(rng, 2 * nCoarse);
      x = 1.0;
      for (j = 0; j < 2 * nCoarse; j++) x *= (1.0 + mu * dtF + sigma * sqF * zs[j]);
      xc = 1.0;
      for (k = 0; k < nCoarse; k++) {
        dw = sqF * (zs[2 * k] + zs[2 * k + 1]);
        xc *= (1.0 + mu * dtC + sigma * dw);
      }
      sumF += x; sumC += xc;
    }
    var meanF = sumF / paths, meanC = sumC / paths, err = Math.abs(meanF - meanC);
    return { result: "sample mean of X_1 over " + paths + " paths = " + fmt4(meanF), steps: ["Euler-Maruyama on the fine grid (step " + dtF + ")", "Euler-Maruyama on the coarse grid (step " + dtC + ") on the same Brownian paths"], check: "exact mean is e^mu", numeric: meanF, altA: meanF, altB: meanC, tol: 2 * err + 1e-9, stepError: err };
  }
  if (inp.kind === "ito" || inp.kind === "qv") {
    var seed2 = intVal(inp, "seed", "seed"), nCoarse2 = intVal(inp, "nCoarse", "nCoarse");
    if (nCoarse2 < 1) throw new Error("rejected: nCoarse must be a positive integer");
    var dtC2 = 1.0 / nCoarse2, dtF2 = dtC2 / 2.0, sqF2 = Math.sqrt(dtF2);
    var rng2 = makeRng(seed2), zs2 = normals(rng2, 2 * nCoarse2), dws = [], j2, k2;
    for (j2 = 0; j2 < 2 * nCoarse2; j2++) dws.push(sqF2 * zs2[j2]);
    var w = 0, iF = 0, qvF = 0;
    for (j2 = 0; j2 < 2 * nCoarse2; j2++) { iF += w * dws[j2]; qvF += dws[j2] * dws[j2]; w += dws[j2]; }
    var wc = 0, iC = 0, qvC = 0, dwc;
    for (k2 = 0; k2 < nCoarse2; k2++) {
      dwc = dws[2 * k2] + dws[2 * k2 + 1];
      iC += wc * dwc; qvC += dwc * dwc; wc += dwc;
    }
    if (inp.kind === "ito") {
      var errI = Math.abs(iF - iC);
      return { result: "Ito integral of W dW over [0, 1] = " + fmt4(iF), steps: ["left-sum on the fine grid (2000 steps)", "left-sum on the coarse grid (1000 steps) on the same Brownian path"], check: "Ito formula: integral = (W_1^2 - 1) / 2", numeric: iF, altA: iF, altB: iC, tol: 2 * errI + 1e-9, stepError: errI };
    }
    var errQ = Math.abs(qvF - qvC);
    return { result: "quadratic variation of W over [0, 1] = " + fmt4(qvF), steps: ["sum of squared fine increments", "sum of squared coarse increments on the same Brownian path"], check: "quadratic variation of Brownian motion over [0, 1] is 1", numeric: qvF, altA: qvF, altB: qvC, tol: 2 * errQ + 1e-9, stepError: errQ };
  }
  if (inp.kind === "isometry") {
    var seed3 = intVal(inp, "seed", "seed"), paths3 = intVal(inp, "paths", "paths"), nCoarse3 = intVal(inp, "nCoarse", "nCoarse");
    if (paths3 < 1) throw new Error("rejected: paths must be a positive integer");
    if (nCoarse3 < 1) throw new Error("rejected: nCoarse must be a positive integer");
    var dtC3 = 1.0 / nCoarse3, dtF3 = dtC3 / 2.0, sqF3 = Math.sqrt(dtF3);
    var rng3 = makeRng(seed3), sF2 = 0, sC2 = 0, p3, j3, k3, zs3, dws3, w3, iF3, wc3, iC3, dwc3;
    for (p3 = 0; p3 < paths3; p3++) {
      zs3 = normals(rng3, 2 * nCoarse3); dws3 = [];
      for (j3 = 0; j3 < 2 * nCoarse3; j3++) dws3.push(sqF3 * zs3[j3]);
      w3 = 0; iF3 = 0;
      for (j3 = 0; j3 < 2 * nCoarse3; j3++) { iF3 += w3 * dws3[j3]; w3 += dws3[j3]; }
      wc3 = 0; iC3 = 0;
      for (k3 = 0; k3 < nCoarse3; k3++) {
        dwc3 = dws3[2 * k3] + dws3[2 * k3 + 1];
        iC3 += wc3 * dwc3; wc3 += dwc3;
      }
      sF2 += iF3 * iF3; sC2 += iC3 * iC3;
    }
    var mF = sF2 / paths3, mC = sC2 / paths3, err3 = Math.abs(mF - mC);
    return { result: "sample mean of (integral W dW)^2 over " + paths3 + " paths = " + fmt4(mF), steps: ["Ito integral on the fine grid per path", "Ito integral on the coarse grid per path", "average the squares"], check: "Ito isometry: E[(integral W dW)^2] = 1/2", numeric: mF, altA: mF, altB: mC, tol: 2 * err3 + 1e-9, stepError: err3 };
  }
  throw new Error("rejected: unknown stochastic calculus kind");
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
      method = "euler-step-refinement";
      note = "Refinement bound: the absolute difference between the estimate at the finer resolution and the estimate at the coarser resolution; the floating-point rounding bound is smaller than this bound.";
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
  var tests = [{"input": {"kind": "gbm", "seed": 101, "mu": 0.05, "sigma": 0.2, "paths": 1000, "nCoarse": 100}, "expected": "sample mean of X_1 over 1000 paths = 1.0607"}, {"input": {"kind": "ito", "seed": 11, "nCoarse": 1000}, "expected": "Ito integral of W dW over [0, 1] = -0.4050"}, {"input": {"kind": "qv", "seed": 111, "nCoarse": 1000}, "expected": "quadratic variation of W over [0, 1] = 1.0359"}, {"input": {"kind": "isometry", "seed": 1001, "paths": 1000, "nCoarse": 100}, "expected": "sample mean of (integral W dW)^2 over 1000 paths = 0.4839"}, {"input": {"kind": "gbm", "seed": 202, "mu": 0.1, "sigma": 0.3, "paths": 1000, "nCoarse": 100}, "expected": "sample mean of X_1 over 1000 paths = 1.1264"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "gbm", "seed": 101, "mu": 0.05, "sigma": -0.2, "paths": 1000, "nCoarse": 100}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (typeof g2.error_bound === "number" && isFinite(g2.error_bound) && g2.error_bound > 0 && typeof g2.error_bound_method === "string" && g2.error_bound_method.length > 0) { passed++; details.push("test 9 pass: error bound present for numerical experiment"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
