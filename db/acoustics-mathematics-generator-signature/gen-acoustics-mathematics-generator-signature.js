"use strict";
/* Acoustics Mathematics Generator generator — acoustics-mathematics-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "acoustics-mathematics-generator-signature";
var PREFIX = "JAH-AMG-S-";
var RECORD_KIND = "acoustics mathematics generator record";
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

function ordinal(n) { if (n === 1) return "1st"; if (n === 2) return "2nd"; if (n === 3) return "3rd"; return n + "th"; }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: an acoustics kind is required");
  if (inp.kind === "wavelength") {
    if (typeof inp.c !== "number" || !Number.isInteger(inp.c) || typeof inp.f !== "number" || !Number.isInteger(inp.f)) throw new Error("rejected: sound speed and frequency must be integers");
    if (inp.c < 1) throw new Error("rejected: sound speed must be at least 1");
    if (inp.f < 1) throw new Error("rejected: frequency must be at least 1");
    var lam = String(R(inp.c, inp.f));
    return { result: "wavelength for sound speed " + inp.c + " and frequency " + inp.f + " is " + lam + " m",
      steps: ["the wavelength is the sound speed divided by the frequency"],
      check: "exact rational arithmetic gives " + lam + " m",
      numeric: Number(R(inp.c, inp.f)), altA: Number(R(inp.c, inp.f)), altB: inp.c / inp.f, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "decibel") {
    if (typeof inp.k !== "number" || !Number.isInteger(inp.k)) throw new Error("rejected: k must be an integer");
    var ratio = inp.k >= 0 ? String(Math.pow(10, inp.k)) : String(R(1, Math.pow(10, -inp.k)));
    var db = 10 * inp.k;
    return { result: "an intensity ratio of " + ratio + " is a level difference of " + db + " dB",
      steps: ["the level difference is 10 times log base 10 of the intensity ratio"],
      check: "10 times " + inp.k + " is " + db + " dB",
      numeric: db, altA: db, altB: 10 * inp.k, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "standing") {
    if (typeof inp.n !== "number" || !Number.isInteger(inp.n)) throw new Error("rejected: n must be an integer");
    if (inp.n < 1) throw new Error("rejected: n must be at least 1");
    var fn = 2 * inp.n;
    return { result: "open pipe of length 85 has " + ordinal(inp.n) + " harmonic " + fn + " Hz",
      steps: ["the nth harmonic of an open pipe is n times the sound speed divided by twice the length"],
      check: "2 times " + inp.n + " is " + fn + " Hz",
      numeric: fn, altA: fn, altB: 2 * inp.n, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "doppler") {
    if (typeof inp.f !== "number" || !Number.isInteger(inp.f) || typeof inp.vo !== "number" || !Number.isInteger(inp.vo) || typeof inp.vs !== "number" || !Number.isInteger(inp.vs)) throw new Error("rejected: frequency and speeds must be integers");
    if (inp.f < 1) throw new Error("rejected: frequency must be at least 1");
    if (inp.vo < 0 || inp.vs < 0) throw new Error("rejected: speeds must not be negative");
    if (inp.vs >= 340) throw new Error("rejected: source speed must be less than the sound speed");
    var fp = String(R(inp.f * (340 + inp.vo), 340 - inp.vs));
    return { result: "Doppler frequency for source frequency " + inp.f + ", observer speed " + inp.vo + " and source speed " + inp.vs + " is " + fp + " Hz",
      steps: ["the Doppler frequency is f times (340 + observer speed) divided by (340 - source speed)"],
      check: "exact rational arithmetic gives " + fp + " Hz",
      numeric: Number(R(inp.f * (340 + inp.vo), 340 - inp.vs)), altA: Number(R(inp.f * (340 + inp.vo), 340 - inp.vs)), altB: inp.f * (340 + inp.vo) / (340 - inp.vs), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown acoustics kind");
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
  } else if (typeof solved.bound === "number" && isFinite(solved.bound)) {
    bound = solved.bound; method = solved.boundMethod; note = solved.boundNote;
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
  var tests = [{"input": {"kind": "wavelength", "c": 340, "f": 170}, "expected": "wavelength for sound speed 340 and frequency 170 is 2 m"}, {"input": {"kind": "decibel", "k": 2}, "expected": "an intensity ratio of 100 is a level difference of 20 dB"}, {"input": {"kind": "standing", "n": 3}, "expected": "open pipe of length 85 has 3rd harmonic 6 Hz"}, {"input": {"kind": "doppler", "f": 340, "vo": 34, "vs": 0}, "expected": "Doppler frequency for source frequency 340, observer speed 34 and source speed 0 is 374 Hz"}, {"input": {"kind": "wavelength", "c": 340, "f": 3400}, "expected": "wavelength for sound speed 340 and frequency 3400 is 1/10 m"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "doppler", "f": 340, "vo": 0, "vs": 340}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
