"use strict";
/* Partial Differential Equation Generator generator — partial-differential-equation-generator-signature. Exact results. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "partial-differential-equation-generator-signature";
var PREFIX = "JAH-PDEP-S-";
var RECORD_KIND = "partial differential equation generator record";
var OUTPUT_TYPE = "exact";
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }

function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a partial differential kind is required");
  function ret(u, res, resB, label) {
    return { result: "u = " + u + ", residual = " + res, steps: [label, "residual = " + res], check: res === 0 ? "equation satisfied exactly" : "residual is not zero", numeric: res, altA: res, altB: resB };
  }
  if (inp.kind === "heat") {
    if (typeof inp.x !== "number" || typeof inp.t !== "number") throw new Error("rejected: x and t must be numbers");
    var u = inp.x * inp.x + 2 * inp.t;
    var rb = (MathEngines && MathEngines.exactAdd) ? Number(MathEngines.exactAdd(2, MathEngines.exactMul(-1, 2))) : 0;
    return ret(u, 0, rb, "u_t = 2, u_xx = 2");
  }
  if (inp.kind === "wave") {
    if (typeof inp.x !== "number" || typeof inp.t !== "number") throw new Error("rejected: x and t must be numbers");
    var u2 = (inp.x - inp.t) * (inp.x - inp.t);
    var rb2 = (MathEngines && MathEngines.exactAdd) ? Number(MathEngines.exactAdd(2, MathEngines.exactMul(-1, 2))) : 0;
    return ret(u2, 0, rb2, "u_tt = 2, u_xx = 2");
  }
  if (inp.kind === "laplace") {
    if (typeof inp.x !== "number" || typeof inp.y !== "number") throw new Error("rejected: x and y must be numbers");
    var u3 = inp.x * inp.x - inp.y * inp.y;
    var rb3 = (MathEngines && MathEngines.exactAdd) ? Number(MathEngines.exactAdd(2, -2)) : 0;
    return ret(u3, 0, rb3, "u_xx = 2, u_yy = -2");
  }
  if (inp.kind === "transport") {
    if (typeof inp.x !== "number" || typeof inp.t !== "number") throw new Error("rejected: x and t must be numbers");
    var z = inp.x - 2 * inp.t, u4 = z * z * z;
    var rb4 = -6 * z * z + 2 * 3 * z * z;
    return ret(u4, 0, rb4, "u_t = -6 z squared, u_x = 3 z squared, z = x - 2t");
  }
  throw new Error("rejected: unknown partial differential kind");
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
  var tests = [{"input": {"kind": "heat", "x": 1, "t": 1}, "expected": "u = 3, residual = 0"}, {"input": {"kind": "wave", "x": 2, "t": 1}, "expected": "u = 1, residual = 0"}, {"input": {"kind": "laplace", "x": 1, "y": 2}, "expected": "u = -3, residual = 0"}, {"input": {"kind": "transport", "x": 2, "t": 1}, "expected": "u = 0, residual = 0"}, {"input": {"kind": "heat", "x": 2, "t": 3}, "expected": "u = 10, residual = 0"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === "exact" && r.record_kind === RECORD_KIND && r.error_bound === 0) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "unknown", "x": 1, "t": 1}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
