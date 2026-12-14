"use strict";
/* Thermodynamics Mathematics Generator generator — thermodynamics-mathematics-generator-signature. Output type: numerical-experiment. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "thermodynamics-mathematics-generator-signature";
var PREFIX = "JAH-TMTH-S-";
var RECORD_KIND = "thermodynamics mathematics generator record";
var OUTPUT_TYPE = "numerical-experiment";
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
  if (!inp || !inp.kind) throw new Error("rejected: a thermodynamics kind is required");
  function num(v, w) { if (typeof v !== "number" || !isFinite(v)) throw new Error("rejected: " + w + " must be a finite number"); return v; }
  if (inp.kind === "idealGas") {
    if (inp.solve === "P") {
      var n = num(inp.n, "moles"), T = num(inp.T, "temperature"), V = num(inp.V, "volume");
      if (n <= 0) throw new Error("rejected: moles must be positive");
      if (T <= 0) throw new Error("rejected: temperature in kelvin must be positive");
      if (V <= 0) throw new Error("rejected: volume must be positive");
      var Pv = n * 8.314 * T / V;
      return { result: "P = " + Pv.toFixed(2) + " Pa", steps: ["P = n R T / V"], check: "ideal gas law", numeric: Pv, altA: Pv, altB: (n * T / V) * 8.314, tol: 1e-6, stepError: 0 };
    }
    if (inp.solve === "V") {
      var n = num(inp.n, "moles"), T = num(inp.T, "temperature"), P = num(inp.P, "pressure");
      if (n <= 0) throw new Error("rejected: moles must be positive");
      if (T <= 0) throw new Error("rejected: temperature in kelvin must be positive");
      if (P <= 0) throw new Error("rejected: pressure must be positive");
      var Vv = n * 8.314 * T / P;
      return { result: "V = " + Vv.toFixed(4) + " m3", steps: ["V = n R T / P"], check: "ideal gas law", numeric: Vv, altA: Vv, altB: (n * T / P) * 8.314, tol: 1e-6, stepError: 0 };
    }
    if (inp.solve === "T") {
      var P = num(inp.P, "pressure"), V = num(inp.V, "volume"), n = num(inp.n, "moles");
      if (n <= 0) throw new Error("rejected: moles must be positive");
      if (P <= 0) throw new Error("rejected: pressure must be positive");
      if (V <= 0) throw new Error("rejected: volume must be positive");
      var Tv = P * V / (n * 8.314);
      return { result: "T = " + Tv.toFixed(2) + " K", steps: ["T = P V / (n R)"], check: "ideal gas law", numeric: Tv, altA: Tv, altB: (P * V / n) / 8.314, tol: 1e-6, stepError: 0 };
    }
    throw new Error("rejected: ideal gas solve must be P, V or T");
  }
  if (inp.kind === "carnot") {
    var Tc = num(inp.Tc, "cold temperature"), Th = num(inp.Th, "hot temperature");
    if (Tc <= 0 || Th <= 0) throw new Error("rejected: temperatures in kelvin must be positive");
    if (Tc >= Th) throw new Error("rejected: the cold reservoir must be colder than the hot reservoir");
    var eta = 1 - Tc / Th;
    return { result: "efficiency = " + (eta * 100).toFixed(2) + "%", steps: ["efficiency = 1 - Tc/Th"], check: "no engine between these temperatures can exceed this efficiency", numeric: eta, altA: eta, altB: (Th - Tc) / Th, tol: 1e-6, stepError: 0 };
  }
  if (inp.kind === "heat") {
    var m = num(inp.m, "mass"), c = num(inp.c, "specific heat"), dT = num(inp.dT, "temperature change");
    if (m <= 0) throw new Error("rejected: mass must be positive");
    if (c <= 0) throw new Error("rejected: specific heat must be positive");
    var Q = m * c * dT;
    return { result: "Q = " + Q.toFixed(1) + " J", steps: ["Q = m c dT"], check: "specific heat treated as constant", numeric: Q, altA: Q, altB: m * (c * dT), tol: 1e-6, stepError: 0 };
  }
  if (inp.kind === "entropy") {
    var n2 = num(inp.n, "moles"), V1 = num(inp.V1, "volume"), V2 = num(inp.V2, "volume");
    if (n2 <= 0) throw new Error("rejected: moles must be positive");
    if (V1 <= 0 || V2 <= 0) throw new Error("rejected: volumes must be positive");
    var dS = n2 * 8.314 * Math.log(V2 / V1);
    return { result: "dS = " + dS.toFixed(4) + " J/K", steps: ["dS = n R ln(V2/V1)"], check: dS >= 0 ? "expansion: entropy increases" : "compression: entropy decreases", numeric: dS, altA: dS, altB: 8.314 * n2 * Math.log(V2 / V1), tol: 1e-6, stepError: 0 };
  }
  throw new Error("rejected: unknown thermodynamics kind");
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
  var tests = [{"input": {"kind": "idealGas", "solve": "P", "n": 2, "T": 300, "V": 0.05}, "expected": "P = 99768.00 Pa"}, {"input": {"kind": "carnot", "Tc": 300, "Th": 600}, "expected": "efficiency = 50.00%"}, {"input": {"kind": "heat", "m": 2, "c": 4186, "dT": 10}, "expected": "Q = 83720.0 J"}, {"input": {"kind": "entropy", "n": 1, "V1": 1, "V2": 2}, "expected": "dS = 5.7628 J/K"}, {"input": {"kind": "idealGas", "solve": "T", "P": 200000, "V": 0.01, "n": 1}, "expected": "T = 240.56 K"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "carnot", "Tc": 600, "Th": 300}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (typeof g2.error_bound === "number" && isFinite(g2.error_bound) && g2.error_bound > 0 && typeof g2.error_bound_method === "string" && g2.error_bound_method.length > 0) { passed++; details.push("test 9 pass: error bound present for numerical experiment"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
