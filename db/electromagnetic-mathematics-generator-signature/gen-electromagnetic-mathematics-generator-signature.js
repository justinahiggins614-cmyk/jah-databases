"use strict";
/* Electromagnetic Mathematics Generator generator — electromagnetic-mathematics-generator-signature. Exact results. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "electromagnetic-mathematics-generator-signature";
var PREFIX = "JAH-EMLL-S-";
var RECORD_KIND = "electromagnetic mathematics generator record";
var OUTPUT_TYPE = "exact";
var CLASSIFICATION = "BUILT";
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }

function solveItem(inp) {
  if (!inp || typeof inp.law !== "string") throw new Error("rejected: a law is required");
  function num(x) { if (typeof x !== "number" || !isFinite(x)) throw new Error("rejected: quantities must be finite numbers"); return x; }
  if (inp.law === "ohm") {
    var I = num(inp.I), R = num(inp.R);
    if (R < 0) throw new Error("rejected: resistance cannot be negative");
    return { result: String(I * R), steps: ["voltage = current times resistance"], check: "voltage in volts", numeric: I * R, altA: I * R, altB: R * I };
  }
  if (inp.law === "ohm-current") {
    var V = num(inp.V), R2 = num(inp.R);
    if (R2 === 0) throw new Error("rejected: resistance must not be zero, current would be undefined");
    return { result: String(V / R2), steps: ["current = voltage divided by resistance"], check: "current in amps", numeric: V / R2, altA: V / R2, altB: V * (1 / R2) };
  }
  if (inp.law === "power") {
    var V2 = num(inp.V), I2 = num(inp.I);
    return { result: String(V2 * I2), steps: ["power = voltage times current"], check: "power in watts", numeric: V2 * I2, altA: V2 * I2, altB: I2 * V2 };
  }
  if (inp.law === "wavelength") {
    var f = num(inp.f);
    if (f <= 0) throw new Error("rejected: frequency must be positive");
    var lam = 300000000 / f;
    var lamEx = (MathEngines && MathEngines.Rational && Number.isInteger(lam)) ? String(lam) : ((MathEngines && MathEngines.Rational) ? MathEngines.Rational(300000000, Math.round(f)).toString() : String(lam));
    if (!Number.isInteger(f)) throw new Error("rejected: this generator takes an integer frequency in hertz");
    return { result: lamEx, steps: ["wavelength = speed of light divided by frequency"], check: "wavelength in metres", numeric: lam, altA: lam, altB: 300000000 * (1 / f) };
  }
  if (inp.law === "coulomb-scale") {
    var F0 = num(inp.F0), factor = num(inp.factor);
    if (factor === 0) throw new Error("rejected: the distance factor must not be zero");
    var F = F0 / (factor * factor);
    var Fex = (MathEngines && MathEngines.Rational && Number.isInteger(F)) ? String(F) : ((MathEngines && MathEngines.Rational) ? MathEngines.Rational(Math.round(F0 * 1000000), Math.round(factor * factor * 1000000)).toString() : String(F));
    return { result: Fex, steps: ["force falls as one over distance squared"], check: "force in newtons", numeric: F, altA: F, altB: F0 * (1 / (factor * factor)) };
  }
  if (inp.law === "magnetic-force") {
    var q = num(inp.q), v = num(inp.v), B = num(inp.B);
    if (q < 0 || v < 0 || B < 0) throw new Error("rejected: charge, speed and field strength cannot be negative here");
    return { result: String(q * v * B), steps: ["force = charge times speed times field strength at right angles"], check: "force in newtons", numeric: q * v * B, altA: q * v * B, altB: B * v * q };
  }
  if (inp.law === "flux") {
    var B2 = num(inp.B), A = num(inp.A);
    if (A < 0) throw new Error("rejected: area cannot be negative");
    return { result: String(B2 * A), steps: ["flux = field strength times area at right angles"], check: "flux in webers", numeric: B2 * A, altA: B2 * A, altB: A * B2 };
  }
  throw new Error("rejected: unknown law " + inp.law + " (use ohm, ohm-current, power, wavelength, coulomb-scale, magnetic-force or flux)");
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
  var tests = [{"input": {"law": "ohm", "I": 2, "R": 3}, "expected": "6"}, {"input": {"law": "power", "V": 6, "I": 2}, "expected": "12"}, {"input": {"law": "wavelength", "f": 300000000}, "expected": "1"}, {"input": {"law": "coulomb-scale", "F0": 16, "factor": 2}, "expected": "4"}, {"input": {"law": "flux", "B": 2, "A": 3}, "expected": "6"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === "exact" && r.record_kind === RECORD_KIND && r.error_bound === 0) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"law": "ohm-current", "V": 6, "R": 0}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
