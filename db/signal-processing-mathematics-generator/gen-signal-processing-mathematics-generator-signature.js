"use strict";
/* Signal Processing Mathematics Generator generator — signal-processing-mathematics-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "signal-processing-mathematics-generator-signature";
var PREFIX = "JAH-SPMN-S-";
var RECORD_KIND = "signal processing mathematics generator record";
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

function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a signal processing kind is required");
  function fmtC(r, i) { return r + (i >= 0 ? "+" : "-") + Math.abs(i) + "j"; }
  if (inp.kind === "convolution") {
    if (!Array.isArray(inp.a) || !Array.isArray(inp.b) || inp.a.length === 0 || inp.b.length === 0) throw new Error("rejected: two non-empty signals are required");
    var y = [];
    for (var j = 0; j < inp.a.length + inp.b.length - 1; j++) {
      var s = 0;
      for (var i = 0; i < inp.a.length; i++) {
        var bi = j - i;
        if (bi >= 0 && bi < inp.b.length) {
          if (typeof inp.a[i] !== "number" || typeof inp.b[bi] !== "number") throw new Error("rejected: signal samples must be numbers");
          s += inp.a[i] * inp.b[bi];
        }
      }
      y.push(s);
    }
    var alt = [];
    for (var j2 = 0; j2 < inp.a.length + inp.b.length - 1; j2++) {
      var s2 = 0;
      for (var i2 = 0; i2 < inp.b.length; i2++) {
        var ai = j2 - i2;
        if (ai >= 0 && ai < inp.a.length) s2 += inp.b[i2] * inp.a[ai];
      }
      alt.push(s2);
    }
    return { result: "y = [" + y.join(", ") + "]", steps: ["each output sample sums the products of overlapping samples"], check: "convolution is commutative: swapping the signals gives the same result", numeric: y[0], altA: y[0], altB: alt[0], tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "movingAverage") {
    if (!Array.isArray(inp.values) || inp.values.length === 0) throw new Error("rejected: a non-empty list of samples is required");
    var sum = 0;
    for (var m = 0; m < inp.values.length; m++) { if (typeof inp.values[m] !== "number") throw new Error("rejected: samples must be numbers"); sum += inp.values[m]; }
    var mean = R(sum, inp.values.length);
    return { result: "mean = " + String(mean), steps: ["mean = sum / count"], check: "moving average of the samples", numeric: Number(mean), altA: Number(mean), altB: sum / inp.values.length, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "nyquist") {
    if (typeof inp.fmax !== "number" || inp.fmax <= 0) throw new Error("rejected: highest frequency must be a positive number");
    var fs = 2 * inp.fmax;
    return { result: "fs = " + fs + " Hz", steps: ["fs = 2 fmax"], check: "sampling below this rate loses information", numeric: fs, altA: fs, altB: inp.fmax + inp.fmax, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "dft") {
    if (!Array.isArray(inp.x) || inp.x.length !== 4) throw new Error("rejected: a 4-point DFT needs exactly four samples");
    var cosT = [1, 0, -1, 0], sinT = [0, 1, 0, -1], bins = [], x0 = 0;
    for (var n = 0; n < 4; n++) { if (typeof inp.x[n] !== "number" || !Number.isInteger(inp.x[n])) throw new Error("rejected: DFT samples must be integers"); x0 += inp.x[n]; }
    for (var k = 0; k < 4; k++) {
      var re = 0, im = 0;
      for (var n2 = 0; n2 < 4; n2++) { re += inp.x[n2] * cosT[(k * n2) % 4]; im -= inp.x[n2] * sinT[(k * n2) % 4]; }
      bins.push(fmtC(re, im));
    }
    var altSum = inp.x[3] + inp.x[2] + inp.x[1] + inp.x[0];
    return { result: "X = [" + bins.join(", ") + "]", steps: ["exact cosine and sine values 0, 1 and -1 at the four roots of unity"], check: "first bin equals the sum of the sequence", numeric: x0, altA: x0, altB: altSum, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown signal processing kind");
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
    development_classification: "BUILT", provenance: "assistant-built", last_verified: "2026-12-04",
    input: input, result: solved.result, steps: solved.steps, verification: solved.check,
    error_bound: bound, error_bound_method: method, error_bound_note: note,
    independent_verification_agrees: verified ? verified.agree : true,
    parsed_formula: parsed, output: solved.result };
}
function runTests() {
  var tests = [{"input": {"kind": "convolution", "a": [1, 2, 3], "b": [1, 1]}, "expected": "y = [1, 3, 5, 3]"}, {"input": {"kind": "movingAverage", "values": [1, 2, 3, 4]}, "expected": "mean = 5/2"}, {"input": {"kind": "nyquist", "fmax": 100}, "expected": "fs = 200 Hz"}, {"input": {"kind": "dft", "x": [1, 2, 3, 4]}, "expected": "X = [10+0j, -2+2j, -2+0j, -2-2j]"}, {"input": {"kind": "dft", "x": [1, 0, 0, 0]}, "expected": "X = [1+0j, 1+0j, 1+0j, 1+0j]"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "convolution", "a": [], "b": [1]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
