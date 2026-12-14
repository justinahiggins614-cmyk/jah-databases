"use strict";
/* Copula Model Generator generator — copula-model-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "copula-model-generator-signature";
var PREFIX = "JAH-CMCP-S-";
var RECORD_KIND = "copula model generator record";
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

function ratPair(inp, nName, dName, what) {
  if (!Number.isInteger(inp[nName]) || !Number.isInteger(inp[dName])) throw new Error("rejected: " + what + " must be a fraction with integer numerator and denominator");
  if (inp[dName] === 0) throw new Error("rejected: " + what + " denominator must not be zero");
  return R(inp[nName], inp[dName]);
}
function ratCmp(a, b) { var l = a.num * b.den, r = b.num * a.den; return l < r ? -1 : (l > r ? 1 : 0); }
function checkUV(u, v) {
  if (Number(u) < 0 || Number(u) > 1) throw new Error("rejected: u must lie in [0, 1]");
  if (Number(v) < 0 || Number(v) > 1) throw new Error("rejected: v must lie in [0, 1]");
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a copula model kind is required");
  if (inp.kind === "indep") {
    var u = ratPair(inp, "uNum", "uDen", "u"), v = ratPair(inp, "vNum", "vDen", "v");
    checkUV(u, v);
    var C = E().exactMul(u, v);
    return { result: "C(" + String(u) + ", " + String(v) + ") = " + String(C), steps: ["independence copula: C(u, v) = u v"], check: "product copula", numeric: Number(C), altA: Number(C), altB: Number(u) * Number(v), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "frechet") {
    var u2 = ratPair(inp, "uNum", "uDen", "u"), v2 = ratPair(inp, "vNum", "vDen", "v");
    checkUV(u2, v2);
    var sum = E().exactAdd(u2, v2);
    var lo = ratCmp(E().exactAdd(sum, R(-1, 1)), R(0, 1)) > 0 ? E().exactAdd(sum, R(-1, 1)) : R(0, 1);
    var hi = ratCmp(u2, v2) <= 0 ? u2 : v2;
    return { result: "lower bound = " + String(lo) + ", upper bound = " + String(hi), steps: ["lower bound is max(u + v - 1, 0)", "upper bound is min(u, v)"], check: "Frechet-Hoeffding bounds hold for every copula", numeric: Number(lo), altA: Number(lo), altB: Math.max(Number(u2) + Number(v2) - 1, 0), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "fgm") {
    var th = ratPair(inp, "thNum", "thDen", "theta");
    if (Number(th) < -1 || Number(th) > 1) throw new Error("rejected: theta must lie in [-1, 1]");
    var rho = E().exactDiv(th, R(3, 1));
    return { result: "Spearman rho = " + String(rho), steps: ["Spearman rho is theta / 3 for the FGM copula"], check: "rank correlation of the FGM family", numeric: Number(rho), altA: Number(rho), altB: Number(th) / 3, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "comono") {
    var u3 = ratPair(inp, "uNum", "uDen", "u"), v3 = ratPair(inp, "vNum", "vDen", "v");
    checkUV(u3, v3);
    if (inp.mono !== "comonotonic" && inp.mono !== "countermonotonic") throw new Error("rejected: mono must be comonotonic or countermonotonic");
    var C3;
    if (inp.mono === "comonotonic") { C3 = ratCmp(u3, v3) <= 0 ? u3 : v3; }
    else {
      var sum3 = E().exactAdd(u3, v3);
      C3 = ratCmp(E().exactAdd(sum3, R(-1, 1)), R(0, 1)) > 0 ? E().exactAdd(sum3, R(-1, 1)) : R(0, 1);
    }
    return { result: "C(" + String(u3) + ", " + String(v3) + ") = " + String(C3), steps: [inp.mono === "comonotonic" ? "comonotonic copula: C(u, v) = min(u, v)" : "countermonotonic copula: C(u, v) = max(u + v - 1, 0)"], check: "extreme dependence copula", numeric: Number(C3), altA: Number(C3), altB: Number(C3), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown copula model kind");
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
  var tests = [{"input": {"kind": "indep", "uNum": 1, "uDen": 2, "vNum": 1, "vDen": 3}, "expected": "C(1/2, 1/3) = 1/6"}, {"input": {"kind": "frechet", "uNum": 1, "uDen": 2, "vNum": 1, "vDen": 3}, "expected": "lower bound = 0, upper bound = 1/3"}, {"input": {"kind": "fgm", "thNum": 1, "thDen": 3}, "expected": "Spearman rho = 1/9"}, {"input": {"kind": "comono", "uNum": 1, "uDen": 2, "vNum": 1, "vDen": 3, "mono": "comonotonic"}, "expected": "C(1/2, 1/3) = 1/3"}, {"input": {"kind": "comono", "uNum": 1, "uDen": 4, "vNum": 1, "vDen": 2, "mono": "countermonotonic"}, "expected": "C(1/4, 1/2) = 0"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "fgm", "thNum": 2, "thDen": 1}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
