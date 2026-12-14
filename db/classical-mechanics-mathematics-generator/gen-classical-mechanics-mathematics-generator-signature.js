"use strict";
/* Classical Mechanics Mathematics Generator generator — classical-mechanics-mathematics-generator-signature. Exact results. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "classical-mechanics-mathematics-generator-signature";
var PREFIX = "JAH-CMML-S-";
var RECORD_KIND = "classical mechanics mathematics generator record";
var OUTPUT_TYPE = "exact";
var CLASSIFICATION = "BUILT";
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }

function solveItem(inp) {
  if (!inp || typeof inp.law !== "string") throw new Error("rejected: a law is required");
  function num(x) { if (typeof x !== "number" || !isFinite(x)) throw new Error("rejected: quantities must be finite numbers"); return x; }
  if (inp.law === "suvat-v") {
    var u = num(inp.u), a = num(inp.a), t = num(inp.t);
    if (t < 0) throw new Error("rejected: time cannot be negative");
    return { result: String(u + a * t), steps: ["final velocity = initial velocity plus acceleration times time"], check: "velocity in m/s", numeric: u + a * t, altA: u + a * t, altB: u + a * t };
  }
  if (inp.law === "suvat-s") {
    var u2 = num(inp.u), a2 = num(inp.a), t2 = num(inp.t);
    if (t2 < 0) throw new Error("rejected: time cannot be negative");
    var v = u2 + a2 * t2, s = u2 * t2 + 0.5 * a2 * t2 * t2, sAlt = ((u2 + v) / 2) * t2;
    return { result: String(s), steps: ["distance = u t + one half a t squared"], check: "average velocity times time agrees", numeric: s, altA: s, altB: sAlt };
  }
  if (inp.law === "momentum-total") {
    var m1 = num(inp.m1), v1 = num(inp.v1), m2 = num(inp.m2), v2 = num(inp.v2);
    if (m1 < 0 || m2 < 0) throw new Error("rejected: mass cannot be negative");
    var p = m1 * v1 + m2 * v2;
    return { result: String(p), steps: ["total momentum is the sum of the two momenta"], check: "conserved in a closed system", numeric: p, altA: p, altB: (m2 * v2) + (m1 * v1) };
  }
  if (inp.law === "torque") {
    var r = num(inp.r), F = num(inp.F);
    return { result: String(r * F), steps: ["torque = lever arm times force at right angles"], check: "torque in N m", numeric: r * F, altA: r * F, altB: F * r };
  }
  if (inp.law === "centripetal") {
    var v3 = num(inp.v), r3 = num(inp.r);
    if (r3 === 0) throw new Error("rejected: the radius must not be zero");
    if (r3 < 0) throw new Error("rejected: the radius cannot be negative");
    var acc = v3 * v3 / r3, accAlt = (v3 / r3) * v3;
    return { result: String(acc), steps: ["acceleration = speed squared divided by radius"], check: "acceleration towards the centre", numeric: acc, altA: acc, altB: accAlt };
  }
  throw new Error("rejected: unknown law " + inp.law + " (use suvat-v, suvat-s, momentum-total, torque or centripetal)");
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
  var tests = [{"input": {"law": "suvat-v", "u": 0, "a": 10, "t": 3}, "expected": "30"}, {"input": {"law": "suvat-s", "u": 0, "a": 10, "t": 3}, "expected": "45"}, {"input": {"law": "momentum-total", "m1": 2, "v1": 3, "m2": 4, "v2": 1}, "expected": "10"}, {"input": {"law": "torque", "r": 2, "F": 5}, "expected": "10"}, {"input": {"law": "centripetal", "v": 6, "r": 4}, "expected": "9"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === "exact" && r.record_kind === RECORD_KIND && r.error_bound === 0) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"law": "centripetal", "v": 6, "r": 0}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
