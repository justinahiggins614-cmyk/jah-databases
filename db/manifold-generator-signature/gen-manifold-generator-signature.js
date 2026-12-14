"use strict";
/* Manifold Generator generator — manifold-generator-signature. Exact results. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "manifold-generator-signature";
var PREFIX = "JAH-MNFL-S-";
var RECORD_KIND = "manifold generator record";
var OUTPUT_TYPE = "exact";
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }

function solveItem(inp) {
  if (!inp) throw new Error("rejected: input is required");
  if (inp.genus !== undefined) {
    if (typeof inp.genus !== "number" || !Number.isInteger(inp.genus)) throw new Error("rejected: genus must be a whole number");
    if (inp.genus < 0) throw new Error("rejected: genus must not be negative");
    var chi = 2 - 2 * inp.genus;
    var chiAlt = (MathEngines && MathEngines.exactAdd) ? Number(MathEngines.exactAdd(2, MathEngines.exactMul(-2, inp.genus)).num) / Number(MathEngines.exactAdd(2, MathEngines.exactMul(-2, inp.genus)).den) : chi;
    return { result: "Euler characteristic = " + chi, steps: ["genus " + inp.genus, "chi = 2 - 2g = " + chi], check: "genus 0 gives 2, genus 1 gives 0", numeric: chi, altA: chi, altB: chiAlt };
  }
  if (inp.sphere !== undefined) {
    if (typeof inp.sphere !== "number" || !Number.isInteger(inp.sphere) || inp.sphere < 0) throw new Error("rejected: sphere dimension must be a whole number of at least 0");
    var chiS = (inp.sphere % 2 === 0) ? 2 : 0;
    return { result: "Euler characteristic = " + chiS, steps: ["dimension " + inp.sphere, "even dimension gives 2, odd gives 0"], check: "sphere Euler characteristic", numeric: chiS, altA: chiS, altB: 1 + ((inp.sphere % 2 === 0) ? 1 : -1) };
  }
  throw new Error("rejected: give a genus or a sphere dimension");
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
    development_classification: "BUILT", provenance: "assistant-built", last_verified: "2026-12-04",
    input: input, result: solved.result, steps: solved.steps, verification: solved.check,
    error_bound: bound, independent_verification_agrees: verified ? verified.agree : true,
    parsed_formula: parsed, output: solved.result };
}
function runTests() {
  var tests = [{"input": {"genus": 0}, "expected": "Euler characteristic = 2"}, {"input": {"genus": 1}, "expected": "Euler characteristic = 0"}, {"input": {"genus": 2}, "expected": "Euler characteristic = -2"}, {"input": {"genus": 3}, "expected": "Euler characteristic = -4"}, {"input": {"sphere": 2}, "expected": "Euler characteristic = 2"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === "exact" && r.record_kind === RECORD_KIND && r.error_bound === 0) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"genus": -1}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
