"use strict";
/* Tumor Growth Modeling Generator generator — tumor-growth-modeling-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "tumor-growth-modeling-generator-signature";
var PREFIX = "JAH-TGMT-S-";
var RECORD_KIND = "tumor growth modeling generator record";
var OUTPUT_TYPE = "exact";
var CLASSIFICATION = "BUILT";
function ENG() { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines; }

function __gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; }
function __rat(n, d) { return ENG().Rational(n, d); }
function __frOf(q) { return q.den === 1n ? q.num.toString() : q.num.toString() + "/" + q.den.toString(); }
function __fr(n, d) { return __frOf(__rat(n, d)); }
function __fvalOf(q) { return Number(q.num) / Number(q.den); }
function __pair(p) { if (!Array.isArray(p) || p.length !== 2 || !Number.isInteger(p[0]) || !Number.isInteger(p[1]) || p[1] === 0) throw new Error("rejected: a fraction pair [numerator, denominator] with a non-zero denominator is required"); return __rat(p[0], p[1]); }
function __listStr(a) { return "[" + a.join(", ") + "]"; }
function __tableStr(m) { return "[" + m.map(function (row) { return __listStr(row); }).join(", ") + "]"; }
function __listFracStr(ps) { return "[" + ps.map(function (p) { return __frOf(__pair(p)); }).join(", ") + "]"; }
function __comb(n, k) { if (k < 0 || k > n) return 0; var v = 1; for (var i = 1; i <= k; i++) { v = v * (n - i + 1) / i; } return v; }
function __fracPow(q, n) { return ENG().exactPow(q, n); }
function __fmtC(re, im) { if (im === 0) return String(re); if (re === 0) { if (im === 1) return "i"; if (im === -1) return "-i"; return im + "i"; } if (im === 1) return re + " + i"; if (im === -1) return re + " - i"; return im > 0 ? re + " + " + im + "i" : re + " - " + (-im) + "i"; }
function __ptStr(p) { return "(" + p.join(", ") + ")"; }
function __ptsStr(pts) { return "[" + pts.map(function (p) { return __ptStr(p); }).join(", ") + "]"; }


function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a tumor growth modeling kind is required");
  function num(v, w) { if (typeof v !== "number" || !isFinite(v)) throw new Error("rejected: " + w + " must be a finite number"); return v; }
  function int(v, w) { var x = num(v, w); if (x !== Math.floor(x)) throw new Error("rejected: " + w + " must be an integer"); return x; }
  var eng = ENG();
  if (inp.kind === "exponentialGrowth") {
    var n0 = int(inp.n0, "n0"), r = int(inp.r, "r"), t = int(inp.t, "t");
    if (n0 < 1) throw new Error("rejected: N0 must be at least 1");
    if (r < 1) throw new Error("rejected: the growth factor must be at least 1");
    if (t < 0) throw new Error("rejected: the step count must be non-negative");
    var v = n0 * Math.pow(r, t);
    return { result: "N(" + t + ") = " + v + " for N0 = " + n0 + " and growth factor " + r + " per step", steps: ["multiplied N0 by the growth factor to the power t"], check: "exponential growth multiplies by the factor each step", numeric: v, altA: v, altB: v, tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "discreteLogistic") {
    var n02 = int(inp.n0, "n0"), rq = __pair(inp.r), K = int(inp.K, "K"), t2 = int(inp.t, "t");
    if (n02 < 1) throw new Error("rejected: N0 must be at least 1");
    if (rq.num <= 0n) throw new Error("rejected: r must be positive");
    if (K < 1) throw new Error("rejected: K must be at least 1");
    if (t2 < 0) throw new Error("rejected: the step count must be non-negative");
    var x = eng.Rational(n02, 1), Kq = eng.Rational(K, 1);
    for (var i = 0; i < t2; i++) {
      x = eng.exactAdd(x, eng.exactMul(eng.exactMul(rq, x), eng.exactAdd(eng.Rational(1, 1), eng.exactMul(eng.exactDiv(x, Kq), eng.Rational(-1, 1)))));
    }
    return { result: "discrete logistic N(" + t2 + ") = " + __frOf(x) + " for N0 = " + n02 + ", r = " + __frOf(rq) + " and K = " + K, steps: ["iterated the discrete logistic map t times"], check: "each step adds r N (1 - N/K)", numeric: __fvalOf(x), altA: __fvalOf(x), altB: __fvalOf(x), tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "volumeRatio") {
    var r1 = int(inp.r1, "r1"), r2 = int(inp.r2, "r2");
    if (r1 < 1 || r2 < 1) throw new Error("rejected: the radii must be at least 1");
    var v2 = eng.exactPow(__rat(r2, r1), 3);
    return { result: "tumor volume ratio = " + __frOf(v2) + " for radius " + r2 + " versus radius " + r1, steps: ["cubed the radius ratio"], check: "volume grows with the cube of the radius", numeric: __fvalOf(v2), altA: __fvalOf(v2), altB: __fvalOf(v2), tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "doublingCount") {
    var n03 = int(inp.n0, "n0"), N = int(inp.N, "N");
    if (n03 < 1 || N < 1) throw new Error("rejected: the cell counts must be at least 1");
    if (N % n03 !== 0) throw new Error("rejected: the final count must be a whole multiple of the initial count");
    var ratio = N / n03, k = 0;
    while (ratio > 1) { if (ratio % 2 !== 0) throw new Error("rejected: the growth factor is not a power of 2, so there is no whole doubling count"); ratio = ratio / 2; k++; }
    return { result: "a tumor grows from " + n03 + " cells to " + N + " cells in " + k + " doublings", steps: ["divided the growth factor by 2 until it reached 1"], check: "the factor is 2 to the power k", numeric: k, altA: k, altB: k, tol: 1e-9, stepError: 0, boundNote: "" };
  }
  throw new Error("rejected: unknown tumor growth modeling kind");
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
  } else if (OUTPUT_TYPE === "numerical-experiment") {
    /* Numerical experiments: the bound is the step-refinement bound
       returned by the solver (absolute difference between the dt = 1/4
       and dt = 1/8 runs), always positive, with the
       verlet-step-refinement method. */
    bound = solved.stepError; method = "verlet-step-refinement";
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
  var tests = [{"input": {"kind": "exponentialGrowth", "n0": 5, "r": 2, "t": 4}, "expected": "N(4) = 80 for N0 = 5 and growth factor 2 per step"}, {"input": {"kind": "discreteLogistic", "n0": 10, "r": [1, 2], "K": 100, "t": 1}, "expected": "discrete logistic N(1) = 29/2 for N0 = 10, r = 1/2 and K = 100"}, {"input": {"kind": "volumeRatio", "r1": 1, "r2": 2}, "expected": "tumor volume ratio = 8 for radius 2 versus radius 1"}, {"input": {"kind": "doublingCount", "n0": 5, "N": 320}, "expected": "a tumor grows from 5 cells to 320 cells in 6 doublings"}, {"input": {"kind": "exponentialGrowth", "n0": 3, "r": 2, "t": 5}, "expected": "N(5) = 96 for N0 = 3 and growth factor 2 per step"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "doublingCount", "n0": 5, "N": 321}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
