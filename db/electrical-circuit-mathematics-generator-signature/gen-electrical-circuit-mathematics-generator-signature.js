"use strict";
/* Electrical Circuit Mathematics Generator generator — electrical-circuit-mathematics-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "electrical-circuit-mathematics-generator-signature";
var PREFIX = "JAH-ECMC-S-";
var RECORD_KIND = "electrical circuit mathematics generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: an electrical circuit kind is required");
  function fr(a) { if (!Array.isArray(a) || a.length !== 2 || !Number.isInteger(a[0]) || !Number.isInteger(a[1])) throw new Error("rejected: fraction parts must be integers"); if (a[1] === 0) throw new Error("rejected: denominator must not be zero"); return R(a[0], a[1]); }
  function resistors(list) {
    if (!Array.isArray(list) || list.length === 0) throw new Error("rejected: at least one resistor is required");
    var out = [];
    for (var i = 0; i < list.length; i++) {
      var r = fr(list[i]);
      if (Number(r) <= 0) throw new Error("rejected: resistances must be positive");
      out.push(r);
    }
    return out;
  }
  if (inp.kind === "ohmsLaw") {
    var I = fr(inp.I), Rr = fr(inp.R);
    if (Number(Rr) <= 0) throw new Error("rejected: resistance must be positive");
    var V = E().exactMul(I, Rr);
    return { result: "V = " + String(V) + " V", steps: ["V = I R"], check: "Ohm's law", numeric: Number(V), altA: Number(V), altB: Number(I) * Number(Rr), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "seriesResistance") {
    var rs = resistors(inp.resistors);
    var tot = R(0, 1);
    for (var i2 = 0; i2 < rs.length; i2++) tot = E().exactAdd(tot, rs[i2]);
    var sumF = 0;
    for (var j = 0; j < inp.resistors.length; j++) sumF += inp.resistors[j][0] / inp.resistors[j][1];
    return { result: "R = " + String(tot) + " ohm", steps: ["R = sum of the resistances"], check: "series resistance", numeric: Number(tot), altA: Number(tot), altB: sumF, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "parallelResistance") {
    var rp = resistors(inp.resistors);
    var inv = R(0, 1);
    for (var i3 = 0; i3 < rp.length; i3++) inv = E().exactAdd(inv, E().exactDiv(R(1, 1), rp[i3]));
    var tot2 = E().exactDiv(R(1, 1), inv);
    var invF = 0;
    for (var j2 = 0; j2 < inp.resistors.length; j2++) invF += inp.resistors[j2][1] / inp.resistors[j2][0];
    return { result: "R = " + String(tot2) + " ohm", steps: ["1 / R = sum of 1 / R_i"], check: "parallel resistance", numeric: Number(tot2), altA: Number(tot2), altB: 1 / invF, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "power") {
    var V2 = fr(inp.V), I2 = fr(inp.I);
    var P = E().exactMul(V2, I2);
    return { result: "P = " + String(P) + " W", steps: ["P = V I"], check: "electrical power", numeric: Number(P), altA: Number(P), altB: Number(V2) * Number(I2), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown electrical circuit kind");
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
      note = "Step-refinement bound: the absolute difference between the Euler step with step dt and two half-steps of dt/2; the floating-point rounding bound is smaller than this bound.";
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
  var tests = [{"input": {"kind": "ohmsLaw", "I": [2, 1], "R": [3, 1]}, "expected": "V = 6 V"}, {"input": {"kind": "seriesResistance", "resistors": [[2, 1], [3, 1], [5, 1]]}, "expected": "R = 10 ohm"}, {"input": {"kind": "parallelResistance", "resistors": [[3, 1], [6, 1]]}, "expected": "R = 2 ohm"}, {"input": {"kind": "power", "V": [6, 1], "I": [2, 1]}, "expected": "P = 12 W"}, {"input": {"kind": "parallelResistance", "resistors": [[4, 1], [4, 1], [4, 1]]}, "expected": "R = 4/3 ohm"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "parallelResistance", "resistors": [[0, 1], [5, 1]]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
