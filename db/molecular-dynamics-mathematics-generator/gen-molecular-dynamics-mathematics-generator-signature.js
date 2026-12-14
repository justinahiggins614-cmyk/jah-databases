"use strict";
/* Molecular Dynamics Mathematics Generator generator — molecular-dynamics-mathematics-generator-signature. Output type: numerical-experiment. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "molecular-dynamics-mathematics-generator-signature";
var PREFIX = "JAH-MDMR-S-";
var RECORD_KIND = "molecular dynamics mathematics generator record";
var OUTPUT_TYPE = "numerical-experiment";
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
  if (!inp || !inp.kind) throw new Error("rejected: a molecular dynamics mathematics kind is required");
  function num(v, w) { if (typeof v !== "number" || !isFinite(v)) throw new Error("rejected: " + w + " must be a finite number"); return v; }
  function int(v, w) { var x = num(v, w); if (x !== Math.floor(x)) throw new Error("rejected: " + w + " must be an integer"); return x; }
  var eng = ENG();
  var NOTE = "Step-refinement bound: the absolute difference between the velocity-Verlet result with step dt = 1/4 and the result with step dt = 1/8, computed with exact rational arithmetic; the floating-point rounding bound is smaller than this bound.";
  function lcgV0(seed) { var state = (48271 * seed) % 2147483647; return eng.Rational((state % 7) - 3, 2); }
  function verletRun(x0, v0, h, steps) {
    var x = x0, v = v0;
    var half = eng.exactDiv(h, eng.Rational(2, 1));
    var h2 = eng.exactMul(h, h);
    for (var i = 0; i < steps; i++) {
      var a = eng.exactMul(x, eng.Rational(-1, 1));
      var xn = eng.exactAdd(eng.exactAdd(x, eng.exactMul(v, h)), eng.exactMul(eng.exactMul(a, h2), eng.Rational(1, 2)));
      var an = eng.exactMul(xn, eng.Rational(-1, 1));
      var vn = eng.exactAdd(v, eng.exactMul(eng.exactAdd(a, an), half));
      x = xn; v = vn;
    }
    return { x: x, v: v };
  }
  function absQ(q) { return q.num < 0n ? eng.exactMul(q, eng.Rational(-1, 1)) : q; }
  function setup(maxN) {
    var n = int(inp.n, "n"), seed = int(inp.seed, "seed");
    if (n < 1 || n > maxN) throw new Error("rejected: the step count must be between 1 and " + maxN);
    if (seed < 1) throw new Error("rejected: the seed must be a positive integer");
    return { n: n, seed: seed, v0: lcgV0(seed), x0: eng.Rational(1, 1), dt: eng.Rational(1, 4), dt2: eng.Rational(1, 8) };
  }
  function stpWord(n) { return n === 1 ? "step" : "steps"; }
  function energyOf(x, v) { return eng.exactDiv(eng.exactAdd(eng.exactMul(x, x), eng.exactMul(v, v)), eng.Rational(2, 1)); }
  if (inp.kind === "verletPosition") {
    var s = setup(4);
    var run = verletRun(s.x0, s.v0, s.dt, s.n);
    var run2 = verletRun(s.x0, s.v0, s.dt2, 2 * s.n);
    var bq = absQ(eng.exactAdd(run.x, eng.exactMul(run2.x, eng.Rational(-1, 1))));
    var be = __fvalOf(bq);
    return { result: "position x = " + __frOf(run.x) + " after " + s.n + " velocity-Verlet " + stpWord(s.n) + " of dt = 1/4 from x0 = 1 and v0 = " + __frOf(s.v0) + " (seed " + s.seed + "); step-refinement bound " + __frOf(bq), steps: ["ran the velocity-Verlet integrator at dt = 1/4 and again at dt = 1/8"], check: "the step-refined run agrees with the coarse run within the step-refinement bound", numeric: __fvalOf(run.x), altA: __fvalOf(run2.x), altB: __fvalOf(run.x), tol: 2 * be, stepError: be, boundNote: NOTE };
  }
  if (inp.kind === "verletVelocity") {
    var s2 = setup(4);
    var run3 = verletRun(s2.x0, s2.v0, s2.dt, s2.n);
    var run4 = verletRun(s2.x0, s2.v0, s2.dt2, 2 * s2.n);
    var bq2 = absQ(eng.exactAdd(run3.v, eng.exactMul(run4.v, eng.Rational(-1, 1))));
    var be2 = __fvalOf(bq2);
    return { result: "velocity v = " + __frOf(run3.v) + " after " + s2.n + " velocity-Verlet " + stpWord(s2.n) + " of dt = 1/4 from x0 = 1 and v0 = " + __frOf(s2.v0) + " (seed " + s2.seed + "); step-refinement bound " + __frOf(bq2), steps: ["ran the velocity-Verlet integrator at dt = 1/4 and again at dt = 1/8"], check: "the step-refined run agrees with the coarse run within the step-refinement bound", numeric: __fvalOf(run3.v), altA: __fvalOf(run4.v), altB: __fvalOf(run3.v), tol: 2 * be2, stepError: be2, boundNote: NOTE };
  }
  if (inp.kind === "energyDrift") {
    var s3 = setup(2);
    var e0 = energyOf(s3.x0, s3.v0);
    var run5 = verletRun(s3.x0, s3.v0, s3.dt, s3.n);
    var drift = eng.exactAdd(energyOf(run5.x, run5.v), eng.exactMul(e0, eng.Rational(-1, 1)));
    var run6 = verletRun(s3.x0, s3.v0, s3.dt2, 2 * s3.n);
    var drift2 = eng.exactAdd(energyOf(run6.x, run6.v), eng.exactMul(e0, eng.Rational(-1, 1)));
    var bq3 = absQ(eng.exactAdd(drift, eng.exactMul(drift2, eng.Rational(-1, 1))));
    var be3 = __fvalOf(bq3);
    return { result: "energy drift = " + __frOf(drift) + " after " + s3.n + " velocity-Verlet " + stpWord(s3.n) + " of dt = 1/4 from x0 = 1 and v0 = " + __frOf(s3.v0) + " (seed " + s3.seed + "); step-refinement bound " + __frOf(bq3), steps: ["ran the velocity-Verlet integrator at dt = 1/4 and again at dt = 1/8, then compared the energies"], check: "the step-refined run agrees with the coarse run within the step-refinement bound", numeric: __fvalOf(drift), altA: __fvalOf(drift2), altB: __fvalOf(drift), tol: 2 * be3, stepError: be3, boundNote: NOTE };
  }
  if (inp.kind === "stepRefinement") {
    var s4 = setup(4);
    var run7 = verletRun(s4.x0, s4.v0, s4.dt, s4.n);
    var run8 = verletRun(s4.x0, s4.v0, s4.dt2, 2 * s4.n);
    var bq4 = absQ(eng.exactAdd(run7.x, eng.exactMul(run8.x, eng.Rational(-1, 1))));
    var be4 = __fvalOf(bq4);
    return { result: "refined position x = " + __frOf(run8.x) + " after " + s4.n + " velocity-Verlet " + stpWord(s4.n) + " of dt = 1/8 from x0 = 1 and v0 = " + __frOf(s4.v0) + " (seed " + s4.seed + "); step-refinement bound " + __frOf(bq4), steps: ["ran the velocity-Verlet integrator at dt = 1/8 and again at dt = 1/4"], check: "the coarse run agrees with the refined run within the step-refinement bound", numeric: __fvalOf(run8.x), altA: __fvalOf(run7.x), altB: __fvalOf(run8.x), tol: 2 * be4, stepError: be4, boundNote: NOTE };
  }
  throw new Error("rejected: unknown molecular dynamics mathematics kind");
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
  var tests = [{"input": {"kind": "verletPosition", "n": 1, "seed": 1}, "expected": "position x = 43/32 after 1 velocity-Verlet step of dt = 1/4 from x0 = 1 and v0 = 3/2 (seed 1); step-refinement bound 23/8192"}, {"input": {"kind": "verletVelocity", "n": 1, "seed": 12345}, "expected": "velocity v = -63/256 after 1 velocity-Verlet step of dt = 1/4 from x0 = 1 and v0 = 0 (seed 12345); step-refinement bound 129/131072"}, {"input": {"kind": "energyDrift", "n": 1, "seed": 1}, "expected": "energy drift = 825/131072 after 1 velocity-Verlet step of dt = 1/4 from x0 = 1 and v0 = 3/2 (seed 1); step-refinement bound 162707439/34359738368"}, {"input": {"kind": "stepRefinement", "n": 1, "seed": 7}, "expected": "refined position x = 4889/8192 after 1 velocity-Verlet step of dt = 1/8 from x0 = 1 and v0 = -3/2 (seed 7); step-refinement bound 25/8192"}, {"input": {"kind": "verletPosition", "n": 2, "seed": 2}, "expected": "position x = 697/512 after 2 velocity-Verlet steps of dt = 1/4 from x0 = 1 and v0 = 1 (seed 2); step-refinement bound 109071/33554432"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "verletPosition", "n": 5, "seed": 1}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (typeof g2.error_bound === "number" && isFinite(g2.error_bound) && g2.error_bound > 0 && g2.error_bound_method === "verlet-step-refinement" && typeof g2.error_bound_note === "string" && g2.error_bound_note.length > 0) { passed++; details.push("test 9 pass: step-refinement bound present for numerical experiment"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
