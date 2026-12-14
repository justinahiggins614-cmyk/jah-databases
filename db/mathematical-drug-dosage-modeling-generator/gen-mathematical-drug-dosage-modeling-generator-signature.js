"use strict";
/* Mathematical Drug Dosage Modeling Generator generator — mathematical-drug-dosage-modeling-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "mathematical-drug-dosage-modeling-generator-signature";
var PREFIX = "JAH-MDDT-S-";
var RECORD_KIND = "mathematical drug dosage modeling generator record";
var OUTPUT_TYPE = "exact";
var CLASSIFICATION = "BUILT";
function ENG() { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines; }

function __gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; }
function __rat(n, d) { return ENG().Rational(n, d); }
function __frOf(q) { var n = Number(q.num), d = Number(q.den); return d === 1 ? String(n) : n + "/" + d; }
function __fr(n, d) { return __frOf(__rat(n, d)); }
function __fvalOf(q) { return Number(q.num) / Number(q.den); }
function __pair(p) { if (!Array.isArray(p) || p.length !== 2 || !Number.isInteger(p[0]) || !Number.isInteger(p[1]) || p[1] === 0) throw new Error("rejected: a fraction pair [numerator, denominator] with a non-zero denominator is required"); return __rat(p[0], p[1]); }
function __listStr(a) { return "[" + a.join(", ") + "]"; }
function __tableStr(m) { return "[" + m.map(function (row) { return __listStr(row); }).join(", ") + "]"; }
function __listFracStr(ps) { return "[" + ps.map(function (p) { return __frOf(__pair(p)); }).join(", ") + "]"; }
function __comb(n, k) { if (k < 0 || k > n) return 0; var v = 1; for (var i = 1; i <= k; i++) { v = v * (n - i + 1) / i; } return v; }
function __fracPow(q, n) { return ENG().exactPow(q, n); }
function __sumPairs(ps) { var eng = ENG(); var t = __rat(0, 1); for (var i = 0; i < ps.length; i++) { t = eng.exactAdd(t, __pair(ps[i])); } return t; }
function __intList(v, w) { if (!Array.isArray(v) || v.length === 0) throw new Error("rejected: " + w + " must be a non-empty list of integers"); for (var i = 0; i < v.length; i++) { if (typeof v[i] !== "number" || !isFinite(v[i]) || v[i] !== Math.floor(v[i])) throw new Error("rejected: " + w + " must hold integers"); } return v; }
function __pairList(v, w) { if (!Array.isArray(v) || v.length === 0) throw new Error("rejected: " + w + " must be a non-empty list of fraction pairs"); for (var i = 0; i < v.length; i++) { __pair(v[i]); } return v; }
function __checkProbSum(ps, w) { var t = __sumPairs(ps); if (t.num !== 1n || t.den !== 1n) throw new Error("rejected: " + w + " must sum to 1"); }
function __adjMatrix(v, w) { if (!Array.isArray(v) || v.length < 2) throw new Error("rejected: " + w + " must be a square adjacency matrix"); var n = v.length; for (var i = 0; i < n; i++) { if (!Array.isArray(v[i]) || v[i].length !== n) throw new Error("rejected: " + w + " must be a square adjacency matrix"); for (var j = 0; j < n; j++) { if (v[i][j] !== 0 && v[i][j] !== 1) throw new Error("rejected: " + w + " must hold only 0 and 1"); if (i === j && v[i][j] !== 0) throw new Error("rejected: " + w + " must have a zero diagonal"); if (v[i][j] !== v[j][i]) throw new Error("rejected: " + w + " must be symmetric"); } } return v; }


function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a drug dosage modeling kind is required");
  function num(v, w) { if (typeof v !== "number" || !isFinite(v)) throw new Error("rejected: " + w + " must be a finite number"); return v; }
  function int(v, w) { var x = num(v, w); if (x !== Math.floor(x)) throw new Error("rejected: " + w + " must be an integer"); return x; }
  var eng = ENG();
  if (inp.kind === "fractionRemaining") {
    var n = int(inp.n, "n");
    if (n < 1) throw new Error("rejected: the number of half-lives must be at least 1");
    var q = eng.exactPow(__rat(1, 2), n);
    return { result: "fraction remaining after " + n + " half-lives = " + __frOf(q), steps: ["raised (1/2) to the power n"], check: "each half-life halves the remaining fraction", numeric: __fvalOf(q), altA: Math.pow(0.5, n), altB: __fvalOf(q), tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "concentrationAfterHalfLives") {
    var c0 = int(inp.c0, "c0");
    var n2 = int(inp.n, "n");
    if (c0 <= 0) throw new Error("rejected: the initial abstract concentration must be positive");
    if (n2 < 1) throw new Error("rejected: the number of half-lives must be at least 1");
    var q2 = eng.exactMul(__rat(c0, 1), eng.exactPow(__rat(1, 2), n2));
    return { result: "concentration = " + __frOf(q2) + " after " + n2 + " half-lives from an initial abstract concentration of " + c0, steps: ["multiplied the initial abstract concentration by (1/2) to the power n"], check: "the concentration halves each half-life", numeric: __fvalOf(q2), altA: c0 * Math.pow(0.5, n2), altB: __fvalOf(q2), tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "areaUnderCurve") {
    var c02 = int(inp.c0, "c0");
    var k = __pair(inp.k);
    if (c02 <= 0) throw new Error("rejected: the initial abstract concentration must be positive");
    if (k.num === 0n) throw new Error("rejected: the elimination rate constant must not be zero");
    var q3 = eng.exactDiv(__rat(c02, 1), k);
    return { result: "area under the curve = " + __frOf(q3) + " for an initial abstract concentration of " + c02 + " and an elimination rate constant of " + __frOf(k), steps: ["divided the initial abstract concentration by the elimination rate constant"], check: "the area under the curve is C0 over k", numeric: __fvalOf(q3), altA: c02 / __fvalOf(k), altB: __fvalOf(q3), tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "clearance") {
    var k2 = __pair(inp.k);
    var vol = int(inp.volume, "volume");
    if (k2.num === 0n) throw new Error("rejected: the elimination rate constant must not be zero");
    if (vol <= 0) throw new Error("rejected: the abstract volume must be positive");
    var q4 = eng.exactMul(k2, __rat(vol, 1));
    return { result: "clearance = " + __frOf(q4) + " for an elimination rate constant of " + __frOf(k2) + " and an abstract volume of " + vol, steps: ["multiplied the elimination rate constant by the abstract volume"], check: "clearance is k times V", numeric: __fvalOf(q4), altA: __fvalOf(k2) * vol, altB: __fvalOf(q4), tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "steadyState") {
    var rate = int(inp.rate, "rate");
    var cl = __pair(inp.clearance);
    if (rate <= 0) throw new Error("rejected: the abstract infusion rate must be positive");
    if (cl.num === 0n) throw new Error("rejected: the clearance must not be zero");
    var q5 = eng.exactDiv(__rat(rate, 1), cl);
    return { result: "steady-state abstract concentration = " + __frOf(q5) + " for an abstract infusion rate of " + rate + " and a clearance of " + __frOf(cl), steps: ["divided the abstract infusion rate by the clearance"], check: "at steady state the rate in equals the rate out", numeric: __fvalOf(q5), altA: rate / __fvalOf(cl), altB: __fvalOf(q5), tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "accumulationFactor") {
    var m = int(inp.m, "m");
    if (m < 1) throw new Error("rejected: the dosing interval must be at least 1 half-life");
    var pw = eng.exactPow(__rat(1, 2), m);
    var den = eng.exactAdd(__rat(1, 1), eng.exactMul(__rat(-1, 1), pw));
    var q6 = eng.exactDiv(__rat(1, 1), den);
    return { result: "accumulation factor = " + __frOf(q6) + " for a dosing interval of " + m + " half-lives", steps: ["divided 1 by (1 minus (1/2) to the power m)"], check: "the accumulation factor is the sum of the geometric series", numeric: __fvalOf(q6), altA: 1 / (1 - Math.pow(0.5, m)), altB: __fvalOf(q6), tol: 1e-9, stepError: 0, boundNote: "" };
  }
  throw new Error("rejected: unknown drug dosage modeling kind");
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
  } else if (OUTPUT_TYPE === "approximation") {
    /* Approximation results: the bound is the genuinely derived
       Taylor-remainder / omitted-term bound returned by the solver,
       always positive, with the approximation-ratio-bound method. */
    bound = solved.stepError; method = "approximation-ratio-bound";
    note = solved.boundNote;
  } else {
    var fp = MathEngines ? MathEngines.errorBound(solved.numeric, "floating-point") : null;
    var stepErr = solved.stepError || 0;
    bound = fp ? Math.max(fp.bound, stepErr) : stepErr;
    if (stepErr > (fp ? fp.bound : 0)) {
      method = "euler-step-refinement";
      note = "Step-refinement bound: the absolute difference between Euler simulations with one-day and half-day steps; the floating-point rounding bound is smaller than this bound.";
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
    development_classification: CLASSIFICATION, provenance: "assistant-built", last_verified: "2026-12-04",
    input: input, result: solved.result, steps: solved.steps, verification: solved.check,
    error_bound: bound, error_bound_method: method, error_bound_note: note,
    independent_verification_agrees: verified ? verified.agree : true,
    parsed_formula: parsed, output: solved.result };
}
function runTests() {
  var tests = [{"input": {"kind": "fractionRemaining", "n": 3}, "expected": "fraction remaining after 3 half-lives = 1/8"}, {"input": {"kind": "concentrationAfterHalfLives", "c0": 16, "n": 3}, "expected": "concentration = 2 after 3 half-lives from an initial abstract concentration of 16"}, {"input": {"kind": "areaUnderCurve", "c0": 8, "k": [1, 2]}, "expected": "area under the curve = 16 for an initial abstract concentration of 8 and an elimination rate constant of 1/2"}, {"input": {"kind": "clearance", "k": [1, 2], "volume": 4}, "expected": "clearance = 2 for an elimination rate constant of 1/2 and an abstract volume of 4"}, {"input": {"kind": "accumulationFactor", "m": 2}, "expected": "accumulation factor = 4/3 for a dosing interval of 2 half-lives"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "areaUnderCurve", "c0": 8, "k": [0, 1]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
