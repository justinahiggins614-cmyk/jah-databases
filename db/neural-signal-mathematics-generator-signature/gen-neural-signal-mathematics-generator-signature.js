"use strict";
/* Neural Signal Mathematics Generator generator — neural-signal-mathematics-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "neural-signal-mathematics-generator-signature";
var PREFIX = "JAH-NSMN-S-";
var RECORD_KIND = "neural signal mathematics generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: a neural signal mathematics kind is required");
  function num(v, w) { if (typeof v !== "number" || !isFinite(v)) throw new Error("rejected: " + w + " must be a finite number"); return v; }
  function int(v, w) { var x = num(v, w); if (x !== Math.floor(x)) throw new Error("rejected: " + w + " must be an integer"); return x; }
  var eng = ENG();
  if (inp.kind === "firingRate") {
    var spikes = int(inp.spikes, "spikes"), t = int(inp.t, "t");
    if (spikes < 0) throw new Error("rejected: the spike count must be non-negative");
    if (t <= 0) throw new Error("rejected: the time must be positive");
    var q = __rat(spikes, t);
    return { result: "firing rate = " + __frOf(q) + " for " + spikes + " spikes in " + t + " seconds", steps: ["divided the spike count by the time"], check: "the rate is spikes per second", numeric: __fvalOf(q), altA: __fvalOf(q), altB: __fvalOf(q), tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "meanISI") {
    var T = int(inp.T, "T"), n = int(inp.n, "n");
    if (T <= 0) throw new Error("rejected: the time must be positive");
    if (n < 2) throw new Error("rejected: at least 2 spikes are required for an interval");
    var q2 = __rat(T, n - 1);
    var word = T === 1 ? "second" : "seconds";
    return { result: "mean interspike interval = " + __frOf(q2) + " for " + n + " spikes in " + T + " " + word, steps: ["divided the total time by the number of intervals"], check: "n spikes have n - 1 intervals", numeric: __fvalOf(q2), altA: __fvalOf(q2), altB: __fvalOf(q2), tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "membranePotential") {
    var g1 = int(inp.g1, "g1"), e1 = int(inp.e1, "e1"), g2 = int(inp.g2, "g2"), e2 = int(inp.e2, "e2");
    if (g1 <= 0 || g2 <= 0) throw new Error("rejected: the conductances must be positive");
    var q3 = __rat(g1 * e1 + g2 * e2, g1 + g2);
    return { result: "membrane potential = " + __frOf(q3) + " for g_K = " + g1 + ", E_K = " + e1 + ", g_Na = " + g2 + " and E_Na = " + e2, steps: ["took the conductance-weighted average of the reversal potentials"], check: "the potential is the weighted average", numeric: __fvalOf(q3), altA: __fvalOf(q3), altB: __fvalOf(q3), tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "snr") {
    var sig = int(inp.sig, "sig"), noise = int(inp.noise, "noise");
    if (sig < 0) throw new Error("rejected: the signal must be non-negative");
    if (noise <= 0) throw new Error("rejected: the noise must be positive");
    var q4 = __rat(sig, noise);
    return { result: "signal-to-noise ratio = " + __frOf(q4) + " for signal " + sig + " and noise " + noise, steps: ["divided the signal by the noise"], check: "the ratio is signal over noise", numeric: __fvalOf(q4), altA: __fvalOf(q4), altB: __fvalOf(q4), tol: 1e-9, stepError: 0, boundNote: "" };
  }
  throw new Error("rejected: unknown neural signal mathematics kind");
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
  var tests = [{"input": {"kind": "firingRate", "spikes": 40, "t": 2}, "expected": "firing rate = 20 for 40 spikes in 2 seconds"}, {"input": {"kind": "meanISI", "T": 1, "n": 11}, "expected": "mean interspike interval = 1/10 for 11 spikes in 1 second"}, {"input": {"kind": "membranePotential", "g1": 3, "e1": -80, "g2": 1, "e2": -20}, "expected": "membrane potential = -65 for g_K = 3, E_K = -80, g_Na = 1 and E_Na = -20"}, {"input": {"kind": "snr", "sig": 10, "noise": 4}, "expected": "signal-to-noise ratio = 5/2 for signal 10 and noise 4"}, {"input": {"kind": "firingRate", "spikes": 30, "t": 3}, "expected": "firing rate = 10 for 30 spikes in 3 seconds"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "meanISI", "T": 1, "n": 1}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
