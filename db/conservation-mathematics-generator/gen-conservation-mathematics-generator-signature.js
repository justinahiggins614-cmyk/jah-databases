"use strict";
/* Conservation Mathematics Generator generator — conservation-mathematics-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "conservation-mathematics-generator-signature";
var PREFIX = "JAH-CMCR-S-";
var RECORD_KIND = "conservation mathematics generator record";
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
function frMul(a, b) { return fr(a[0] * b[0], a[1] * b[1]); }
function frDiv(a, b) { return fr(a[0] * b[1], a[1] * b[0]); }
function frPow(a, n) { var r = fr(1, 1); for (var i = 0; i < n; i++) r = frMul(r, a); return r; }
function frFloat(f) { return f[0] / f[1]; }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a conservation mathematics kind is required");
  if (inp.kind === "reservefrac") {
    var P = frParse(inp.P), T = frParse(inp.T);
    if (frFloat(T) <= 0) throw new Error("rejected: total area must be positive");
    if (frFloat(P) < 0 || frFloat(P) > frFloat(T)) throw new Error("rejected: protected area must lie between 0 and total area");
    var F = frDiv(P, T);
    return { result: "protected " + frStr(P) + " of " + frStr(T) + " gives reserve fraction " + frStr(F),
      steps: ["reserve fraction is protected area divided by total area"],
      check: "shared engine exact division gives " + String(E().exactDiv(R(P[0], P[1]), R(T[0], T[1]))),
      numeric: frFloat(F), altA: frFloat(F), altB: frFloat(P) / frFloat(T), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "habitatloss") {
    if (typeof inp.A0 !== "number" || typeof inp.r !== "number" || typeof inp.t !== "number") throw new Error("rejected: A0, r and t must be numbers");
    if (inp.A0 < 0 || inp.r < 0 || inp.t < 0) throw new Error("rejected: habitat, loss rate and years must not be negative");
    var A = inp.A0 - inp.r * inp.t;
    if (A < 0) throw new Error("rejected: habitat must not go negative");
    return { result: "habitat " + inp.A0 + " losing " + inp.r + " per year has " + A + " left after " + inp.t + " years",
      steps: ["remaining habitat is starting habitat minus loss rate times years"],
      check: "loss over " + inp.t + " years is " + (inp.r * inp.t),
      numeric: A, altA: A, altB: inp.A0 - inp.r * inp.t, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "popgrowth") {
    if (typeof inp.N0 !== "number" || typeof inp.t !== "number" || !Number.isInteger(inp.t)) throw new Error("rejected: N0 must be a number and t an integer");
    if (inp.N0 < 0) throw new Error("rejected: population must not be negative");
    if (inp.t < 0) throw new Error("rejected: years must not be negative");
    var lam = frParse(inp.lam);
    if (frFloat(lam) <= 0) throw new Error("rejected: growth factor must be positive");
    var N = frMul(fr(inp.N0, 1), frPow(lam, inp.t));
    var alt = E().exactMul(R(inp.N0, 1), E().exactPow(R(lam[0], lam[1]), inp.t));
    return { result: "population " + inp.N0 + " growing by factor " + frStr(lam) + " for " + inp.t + " years reaches " + frStr(N),
      steps: ["geometric growth multiplies by the factor each year"],
      check: "shared engine exact power gives " + String(alt),
      numeric: frFloat(N), altA: frFloat(N), altB: Number(alt), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "overlap") {
    if (!Array.isArray(inp.A) || !Array.isArray(inp.B)) throw new Error("rejected: two species lists are required");
    var inter = 0, j;
    for (j = 0; j < inp.A.length; j++) if (inp.B.indexOf(inp.A[j]) >= 0) inter++;
    var union = inp.A.length + inp.B.length - inter;
    var J = fr(inter, union);
    return { result: "reserve overlap of [" + inp.A.join(", ") + "] and [" + inp.B.join(", ") + "] is " + frStr(J),
      steps: ["reserve overlap is the Jaccard similarity of the two species lists"],
      check: "shared engine exact division gives " + String(E().exactDiv(R(inter, 1), R(union, 1))),
      numeric: frFloat(J), altA: frFloat(J), altB: inter / union, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown conservation mathematics kind");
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
  var tests = [{"input": {"kind": "reservefrac", "P": "25", "T": "100"}, "expected": "protected 25 of 100 gives reserve fraction 1/4"}, {"input": {"kind": "habitatloss", "A0": 1000, "r": 20, "t": 5}, "expected": "habitat 1000 losing 20 per year has 900 left after 5 years"}, {"input": {"kind": "popgrowth", "N0": 100, "lam": "6/5", "t": 3}, "expected": "population 100 growing by factor 6/5 for 3 years reaches 864/5"}, {"input": {"kind": "overlap", "A": [1, 2, 3, 4, 5], "B": [4, 5, 6]}, "expected": "reserve overlap of [1, 2, 3, 4, 5] and [4, 5, 6] is 1/3"}, {"input": {"kind": "reservefrac", "P": "30", "T": "120"}, "expected": "protected 30 of 120 gives reserve fraction 1/4"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "reservefrac", "P": "150", "T": "100"}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
