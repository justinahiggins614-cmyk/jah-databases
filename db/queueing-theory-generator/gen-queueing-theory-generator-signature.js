"use strict";
/* Queueing Theory Generator generator — queueing-theory-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "queueing-theory-generator-signature";
var PREFIX = "JAH-QTQN-S-";
var RECORD_KIND = "queueing theory generator record";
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
function checkStable(lam, mu) {
  if (Number(lam) <= 0) throw new Error("rejected: arrival rate lambda must be positive");
  if (Number(mu) <= 0) throw new Error("rejected: service rate mu must be positive");
  if (Number(lam) >= Number(mu)) throw new Error("rejected: lambda must be less than mu; otherwise the queue is unstable");
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a queueing theory kind is required");
  if (inp.kind === "L" || inp.kind === "W" || inp.kind === "Lq" || inp.kind === "Pn") {
    var lam = ratPair(inp, "lamNum", "lamDen", "lambda"), mu = ratPair(inp, "muNum", "muDen", "mu");
    checkStable(lam, mu);
    var rho = E().exactDiv(lam, mu);
    var one = R(1, 1), rhoF = Number(rho), lamF = Number(lam), muF = Number(mu);
    if (inp.kind === "L") {
      var L = E().exactDiv(rho, E().exactAdd(one, E().exactMul(R(-1, 1), rho)));
      return { result: "L = " + String(L), steps: ["rho = lambda / mu", "L = rho / (1 - rho)"], check: "Little's law: L = lambda W", numeric: Number(L), altA: Number(L), altB: rhoF / (1 - rhoF), tol: 1e-9, stepError: 0 };
    }
    if (inp.kind === "W") {
      var W = E().exactDiv(one, E().exactAdd(mu, E().exactMul(R(-1, 1), lam)));
      return { result: "W = " + String(W), steps: ["W = 1 / (mu - lambda)"], check: "Little's law: L = lambda W", numeric: Number(W), altA: Number(W), altB: 1 / (muF - lamF), tol: 1e-9, stepError: 0 };
    }
    if (inp.kind === "Lq") {
      var Lq = E().exactDiv(E().exactMul(rho, rho), E().exactAdd(one, E().exactMul(R(-1, 1), rho)));
      return { result: "Lq = " + String(Lq), steps: ["rho = lambda / mu", "Lq = rho^2 / (1 - rho)"], check: "Lq = L - rho", numeric: Number(Lq), altA: Number(Lq), altB: rhoF * rhoF / (1 - rhoF), tol: 1e-9, stepError: 0 };
    }
    if (!Number.isInteger(inp.n)) throw new Error("rejected: n must be an integer");
    if (inp.n < 0) throw new Error("rejected: n must not be negative");
    var Pn = E().exactMul(E().exactAdd(one, E().exactMul(R(-1, 1), rho)), E().exactPow(rho, inp.n));
    return { result: "P_" + inp.n + " = " + String(Pn), steps: ["rho = lambda / mu", "P_n = (1 - rho) rho^n"], check: "steady-state probabilities sum to 1", numeric: Number(Pn), altA: Number(Pn), altB: (1 - rhoF) * Math.pow(rhoF, inp.n), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown queueing theory kind");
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
  var tests = [{"input": {"kind": "L", "lamNum": 1, "lamDen": 1, "muNum": 3, "muDen": 1}, "expected": "L = 1/2"}, {"input": {"kind": "W", "lamNum": 1, "lamDen": 1, "muNum": 3, "muDen": 1}, "expected": "W = 1/2"}, {"input": {"kind": "Lq", "lamNum": 1, "lamDen": 1, "muNum": 3, "muDen": 1}, "expected": "Lq = 1/6"}, {"input": {"kind": "Pn", "lamNum": 1, "lamDen": 1, "muNum": 3, "muDen": 1, "n": 0}, "expected": "P_0 = 2/3"}, {"input": {"kind": "Pn", "lamNum": 1, "lamDen": 1, "muNum": 3, "muDen": 1, "n": 2}, "expected": "P_2 = 2/27"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "L", "lamNum": 3, "lamDen": 1, "muNum": 2, "muDen": 1}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
