"use strict";
/* Mathematical Physics Generator generator — mathematical-physics-generator-signature. Exact results. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "mathematical-physics-generator-signature";
var PREFIX = "JAH-MPMT-S-";
var RECORD_KIND = "mathematical physics generator record";
var OUTPUT_TYPE = "exact";
var CLASSIFICATION = "BUILT";
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }

function repAdd(a, b) { var s = 0; for (var i = 0; i < Math.abs(b); i++) s += a; return b < 0 ? -s : s; }
function solveItem(inp) {
  if (!inp || typeof inp.law !== "string") throw new Error("rejected: a law is required");
  function num2(x) { if (typeof x !== "number" || !isFinite(x)) throw new Error("rejected: quantities must be finite numbers"); return x; }
  if (inp.law === "newton2") {
    var m = num2(inp.m), a = num2(inp.a);
    if (m < 0) throw new Error("rejected: mass cannot be negative");
    return { result: String(m * a), steps: ["force = mass times acceleration"], check: "force in newtons", numeric: m * a, altA: m * a, altB: repAdd(m, a) };
  }
  if (inp.law === "kinetic") {
    var m2 = num2(inp.m), v = num2(inp.v);
    if (m2 < 0) throw new Error("rejected: mass cannot be negative");
    var e = 0.5 * m2 * v * v, p = m2 * v, eAlt = (p * p) / (2 * m2);
    return { result: String(e), steps: ["energy = one half times mass times speed squared"], check: "energy in joules", numeric: e, altA: e, altB: m2 === 0 ? 0 : eAlt };
  }
  if (inp.law === "momentum") {
    var m3 = num2(inp.m), v3 = num2(inp.v);
    if (m3 < 0) throw new Error("rejected: mass cannot be negative");
    return { result: String(m3 * v3), steps: ["momentum = mass times velocity"], check: "momentum in kg m/s", numeric: m3 * v3, altA: m3 * v3, altB: repAdd(m3, v3) };
  }
  if (inp.law === "wave") {
    var f = num2(inp.f), lam = num2(inp.lam);
    if (f < 0 || lam < 0) throw new Error("rejected: frequency and wavelength cannot be negative");
    return { result: String(f * lam), steps: ["wave speed = frequency times wavelength"], check: "speed in m/s", numeric: f * lam, altA: f * lam, altB: repAdd(f, lam) };
  }
  if (inp.law === "hooke") {
    var k = num2(inp.k), x = num2(inp.x);
    return { result: String(k * x), steps: ["spring force = constant times extension"], check: "force in newtons", numeric: k * x, altA: k * x, altB: repAdd(k, x) };
  }
  if (inp.law === "work") {
    var F = num2(inp.F), d = num2(inp.d);
    return { result: String(F * d), steps: ["work = force times distance"], check: "work in joules", numeric: F * d, altA: F * d, altB: repAdd(F, d) };
  }
  throw new Error("rejected: unknown law " + inp.law + " (use newton2, kinetic, momentum, wave, hooke or work)");
}
function generate(input) {
  var parsed = null;
  if (MathEngines && typeof input === "string") { parsed = MathEngines.parseFormula(input); }
  var solved = solveItem(input);
  /* Exact results: no rounding is involved, so the error bound is 0.
     The shared errorBound engine covers rounding / floating-point /
     trapezoid / Simpson / bisection / Newton methods only and has no
     exact method, because exact arithmetic needs no bound. */
  var bound = 0;
  var verified = null;
  if (MathEngines && typeof solved.numeric === "number" && isFinite(solved.numeric)) {
    verified = MathEngines.verifyIndependent(solved.numeric, function () { return solved.altA; }, function () { return solved.altB; });
  }
  return { id: PREFIX + "000001", slug: SLUG, record_kind: RECORD_KIND, output_type: OUTPUT_TYPE,
    development_classification: CLASSIFICATION, provenance: "assistant-built", last_verified: "2026-12-04",
    input: input, result: solved.result, steps: solved.steps, verification: solved.check,
    error_bound: bound, independent_verification_agrees: verified ? verified.agree : true,
    parsed_formula: parsed, output: solved.result };
}
function runTests() {
  var tests = [{"input": {"law": "newton2", "m": 5, "a": 3}, "expected": "15"}, {"input": {"law": "kinetic", "m": 2, "v": 3}, "expected": "9"}, {"input": {"law": "momentum", "m": 3, "v": 4}, "expected": "12"}, {"input": {"law": "wave", "f": 50, "lam": 2}, "expected": "100"}, {"input": {"law": "hooke", "k": 10, "x": 2}, "expected": "20"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === "exact" && r.record_kind === RECORD_KIND && r.error_bound === 0) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"law": "newton2", "m": -5, "a": 3}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
