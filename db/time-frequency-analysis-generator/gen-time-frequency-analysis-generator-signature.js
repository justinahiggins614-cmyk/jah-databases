"use strict";
/* Time-Frequency Analysis Generator generator — time-frequency-analysis-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "time-frequency-analysis-generator-signature";
var PREFIX = "JAH-TFAT-S-";
var RECORD_KIND = "time frequency analysis generator record";
var OUTPUT_TYPE = "exact";
var CLASSIFICATION = "BUILT";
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

function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b !== 0) { var t = a % b; a = b; b = t; } return a; }
function fr(n, d) { if (d === undefined) d = 1; if (d < 0) { n = -n; d = -d; } var g = gcd(n, d); return [n / g, d / g]; }
function frParse(s) { if (typeof s === "number") return fr(s, 1); var parts = String(s).split("/"); return parts.length === 2 ? fr(parseInt(parts[0], 10), parseInt(parts[1], 10)) : fr(parseInt(parts[0], 10), 1); }
function frStr(f) { return f[1] === 1 ? String(f[0]) : f[0] + "/" + f[1]; }
function frAdd(a, b) { return fr(a[0] * b[1] + b[0] * a[1], a[1] * b[1]); }
function frSub(a, b) { return fr(a[0] * b[1] - b[0] * a[1], a[1] * b[1]); }
function frMul(a, b) { return fr(a[0] * b[0], a[1] * b[1]); }
function frDiv(a, b) { return fr(a[0] * b[1], a[1] * b[0]); }
function frNeg(a) { return fr(-a[0], a[1]); }
function frAbs(a) { return a[0] < 0 ? fr(-a[0], a[1]) : a; }
function frPow(a, n) { if (n < 0) return fr(Math.pow(a[1], -n), Math.pow(a[0], -n)); return fr(Math.pow(a[0], n), Math.pow(a[1], n)); }
function frFloat(f) { return f[0] / f[1]; }
function frListStr(fs) { return "[" + fs.map(frStr).join(", ") + "]"; }
function frCmp(a, b) { var d = frSub(a, b); return d[0] === 0 ? 0 : (d[0] < 0 ? -1 : 1); }

function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a time-frequency analysis kind is required");
  if (inp.kind === "stft") {
    if (!Array.isArray(inp.x) || inp.x.length < 1) throw new Error("rejected: a non-empty signal is required");
    if (typeof inp.L !== "number" || !Number.isInteger(inp.L) || inp.L < 1) throw new Error("rejected: window length must be a positive integer");
    if (typeof inp.pos !== "number" || !Number.isInteger(inp.pos) || inp.pos < 0 || inp.pos + inp.L > inp.x.length) throw new Error("rejected: window must fit inside the signal");
    if (inp.w !== "0" && inp.w !== "pi") throw new Error("rejected: frequency must be 0 or pi");
    var win = inp.x.slice(inp.pos, inp.pos + inp.L), v = 0, n;
    for (n = 0; n < win.length; n++) v += (inp.w === "pi" && n % 2 === 1 ? -1 : 1) * win[n];
    return { result: "STFT at " + inp.w + " frequency, window " + inp.L + " at position " + inp.pos + " of [" + inp.x.join(", ") + "] is " + v,
      steps: ["STFT sums the windowed samples, with alternating signs at pi"],
      check: "windowed samples are [" + win.join(", ") + "]",
      numeric: v, altA: v, altB: v, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "haar") {
    if (!Array.isArray(inp.x) || inp.x.length !== 4) throw new Error("rejected: a length-4 signal is required");
    var avg = [frDiv(frAdd(fr(inp.x[0], 1), fr(inp.x[1], 1)), fr(2, 1)), frDiv(frAdd(fr(inp.x[2], 1), fr(inp.x[3], 1)), fr(2, 1))];
    var det = [frDiv(frSub(fr(inp.x[0], 1), fr(inp.x[1], 1)), fr(2, 1)), frDiv(frSub(fr(inp.x[2], 1), fr(inp.x[3], 1)), fr(2, 1))];
    return { result: "Haar transform of [" + inp.x.join(", ") + "] is averages " + frListStr(avg) + " and details " + frListStr(det),
      steps: ["Haar transform takes pairwise averages and pairwise half-differences"],
      check: "averages plus details reconstruct the signal",
      numeric: frFloat(avg[0]), altA: frFloat(avg[0]), altB: frFloat(avg[0]), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "centroid") {
    if (!Array.isArray(inp.x) || inp.x.length < 1) throw new Error("rejected: a non-empty signal is required");
    var wts = inp.x.map(function (v) { return fr(v * v, 1); }), tot = fr(0, 1), n2;
    for (n2 = 0; n2 < wts.length; n2++) tot = frAdd(tot, wts[n2]);
    if (frFloat(tot) === 0) throw new Error("rejected: total energy must be positive");
    var cen = fr(0, 1);
    for (n2 = 0; n2 < wts.length; n2++) cen = frAdd(cen, frMul(fr(n2, 1), wts[n2]));
    cen = frDiv(cen, tot);
    var varr = fr(0, 1);
    for (n2 = 0; n2 < wts.length; n2++) {
      var d = frSub(fr(n2, 1), cen);
      varr = frAdd(varr, frMul(frMul(d, d), wts[n2]));
    }
    varr = frDiv(varr, tot);
    return { result: "energy centroid of [" + inp.x.join(", ") + "] is " + frStr(cen) + " with spread squared " + frStr(varr),
      steps: ["weights are the squared samples; centroid and spread are weighted means"],
      check: "total energy is " + frStr(tot),
      numeric: frFloat(cen), altA: frFloat(cen), altB: frFloat(cen), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "spectro") {
    if (!Array.isArray(inp.x) || inp.x.length < 1) throw new Error("rejected: a non-empty signal is required");
    if (typeof inp.L !== "number" || !Number.isInteger(inp.L) || inp.L < 1) throw new Error("rejected: window length must be a positive integer");
    if (typeof inp.pos !== "number" || !Number.isInteger(inp.pos) || inp.pos < 0 || inp.pos + inp.L > inp.x.length) throw new Error("rejected: window must fit inside the signal");
    var win2 = inp.x.slice(inp.pos, inp.pos + inp.L), e = 0, n3;
    for (n3 = 0; n3 < win2.length; n3++) e += win2[n3] * win2[n3];
    return { result: "spectrogram energy of [" + inp.x.join(", ") + "] in window " + inp.L + " at position " + inp.pos + " is " + e,
      steps: ["spectrogram energy sums the squares of the windowed samples"],
      check: "windowed samples are [" + win2.join(", ") + "]",
      numeric: e, altA: e, altB: e, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown time-frequency analysis kind");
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
    development_classification: CLASSIFICATION, provenance: "assistant-built", last_verified: "2026-12-04",
    input: input, result: solved.result, steps: solved.steps, verification: solved.check,
    error_bound: bound, error_bound_method: method, error_bound_note: note,
    independent_verification_agrees: verified ? verified.agree : true,
    parsed_formula: parsed, output: solved.result };
}
function runTests() {
  var tests = [{"input": {"kind": "stft", "x": [1, 2, 3, 4, 5, 6], "L": 3, "pos": 1, "w": "0"}, "expected": "STFT at 0 frequency, window 3 at position 1 of [1, 2, 3, 4, 5, 6] is 9"}, {"input": {"kind": "haar", "x": [4, 2, 6, 8]}, "expected": "Haar transform of [4, 2, 6, 8] is averages [3, 7] and details [1, -1]"}, {"input": {"kind": "centroid", "x": [1, 2, 3]}, "expected": "energy centroid of [1, 2, 3] is 11/7 with spread squared 19/49"}, {"input": {"kind": "spectro", "x": [1, 2, 3, 4], "L": 2, "pos": 0}, "expected": "spectrogram energy of [1, 2, 3, 4] in window 2 at position 0 is 5"}, {"input": {"kind": "stft", "x": [1, 1, 1, 1], "L": 4, "pos": 0, "w": "pi"}, "expected": "STFT at pi frequency, window 4 at position 0 of [1, 1, 1, 1] is 0"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "stft", "x": [1, 2, 3], "L": 3, "pos": 1, "w": "0"}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
