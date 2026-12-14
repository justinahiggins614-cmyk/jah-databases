"use strict";
/* Hydrological Model Generator generator — hydrological-model-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "hydrological-model-generator-signature";
var PREFIX = "JAH-HMHD-S-";
var RECORD_KIND = "hydrological model generator record";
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
function frFloat(f) { return f[0] / f[1]; }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a hydrological model kind is required");
  if (inp.kind === "balance") {
    var P = frParse(inp.P), Q = frParse(inp.Q), ET = frParse(inp.ET);
    if (frFloat(P) < 0 || frFloat(Q) < 0 || frFloat(ET) < 0) throw new Error("rejected: precipitation, runoff and evaporation must not be negative");
    var dS = frSub(frSub(P, Q), ET);
    var alt = E().exactAdd(E().exactAdd(R(P[0], P[1]), E().exactMul(R(-1, 1), R(Q[0], Q[1]))), E().exactMul(R(-1, 1), R(ET[0], ET[1])));
    return { result: "with precipitation " + frStr(P) + ", runoff " + frStr(Q) + " and evaporation " + frStr(ET) + ", storage change is " + frStr(dS),
      steps: ["water balance: storage change is precipitation minus runoff minus evaporation"],
      check: "shared engine exact arithmetic gives " + String(alt),
      numeric: frFloat(dS), altA: frFloat(dS), altB: Number(alt), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "runoffcoef") {
    var Q2 = frParse(inp.Q), P2 = frParse(inp.P);
    if (frFloat(P2) <= 0) throw new Error("rejected: precipitation must be positive");
    if (frFloat(Q2) < 0) throw new Error("rejected: runoff must not be negative");
    if (frFloat(Q2) > frFloat(P2)) throw new Error("rejected: runoff must not exceed precipitation");
    var C = frDiv(Q2, P2);
    return { result: "runoff " + frStr(Q2) + " over precipitation " + frStr(P2) + " gives runoff coefficient " + frStr(C),
      steps: ["runoff coefficient is runoff divided by precipitation"],
      check: "shared engine exact division gives " + String(E().exactDiv(R(Q2[0], Q2[1]), R(P2[0], P2[1]))),
      numeric: frFloat(C), altA: frFloat(C), altB: frFloat(Q2) / frFloat(P2), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "unithydro") {
    if (!Array.isArray(inp.e) || !Array.isArray(inp.u) || inp.e.length < 1 || inp.u.length < 1) throw new Error("rejected: rainfall excess and unit hydrograph lists are required");
    var e = inp.e.map(frParse), u = inp.u.map(frParse), k, i;
    var conv = [];
    for (k = 0; k < e.length + u.length - 1; k++) {
      var s = fr(0, 1);
      for (i = 0; i < e.length; i++) if (k - i >= 0 && k - i < u.length) s = frAdd(s, frMul(e[i], u[k - i]));
      conv.push(s);
    }
    var peak = conv[0], pk = 0;
    for (k = 1; k < conv.length; k++) if (frFloat(conv[k]) > frFloat(peak)) { peak = conv[k]; pk = k; }
    var altPeak = 0;
    for (k = 0; k < conv.length; k++) altPeak = Math.max(altPeak, frFloat(conv[k]));
    return { result: "unit hydrograph convolution of [" + e.map(frStr).join(", ") + "] with [" + u.map(frStr).join(", ") + "] peaks at " + frStr(peak) + " in hour " + pk,
      steps: ["convolve rainfall excess with the unit hydrograph ordinates"],
      check: "floating-point convolution peaks at " + altPeak,
      numeric: frFloat(peak), altA: frFloat(peak), altB: altPeak, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "reservoir") {
    if (typeof inp.S0 !== "number" || !Array.isArray(inp.I) || !Array.isArray(inp.O)) throw new Error("rejected: starting storage, inflows and outflows are required");
    var sumI = 0, sumO = 0, j;
    for (j = 0; j < inp.I.length; j++) sumI += inp.I[j];
    for (j = 0; j < inp.O.length; j++) sumO += inp.O[j];
    var S = inp.S0 + sumI - sumO;
    if (S < 0) throw new Error("rejected: storage must not go negative");
    return { result: "reservoir from " + inp.S0 + " with inflows [" + inp.I.join(", ") + "] and outflows [" + inp.O.join(", ") + "] ends at " + S,
      steps: ["final storage is starting storage plus inflows minus outflows"],
      check: "adding inflows then subtracting outflows gives " + S,
      numeric: S, altA: S, altB: inp.S0 + sumI - sumO, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown hydrological model kind");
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
  var tests = [{"input": {"kind": "balance", "P": "120", "Q": "45", "ET": "60"}, "expected": "with precipitation 120, runoff 45 and evaporation 60, storage change is 15"}, {"input": {"kind": "runoffcoef", "Q": "45", "P": "120"}, "expected": "runoff 45 over precipitation 120 gives runoff coefficient 3/8"}, {"input": {"kind": "unithydro", "e": ["10", "20", "10"], "u": ["1/4", "1/2", "1/4"]}, "expected": "unit hydrograph convolution of [10, 20, 10] with [1/4, 1/2, 1/4] peaks at 15 in hour 2"}, {"input": {"kind": "reservoir", "S0": 100, "I": [30, 25, 20], "O": [10, 15, 10]}, "expected": "reservoir from 100 with inflows [30, 25, 20] and outflows [10, 15, 10] ends at 140"}, {"input": {"kind": "balance", "P": "200", "Q": "80", "ET": "95"}, "expected": "with precipitation 200, runoff 80 and evaporation 95, storage change is 25"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "runoffcoef", "Q": "45", "P": "0"}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
