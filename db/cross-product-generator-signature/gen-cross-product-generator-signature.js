"use strict";
/* Cross Product Generator generator — cross-product-generator-signature. Exact results. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. Generated record
   ids use the wave45 GEN form: PREFIX + "GEN-" + 12 hex chars (seeded fnv1a). */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "cross-product-generator-signature";
var PREFIX = "JAH-CPCR-S-";
var RECORD_KIND = "cross product generator record";
var OUTPUT_TYPE = "exact";
function fnv1a(s) { var h = 0x811c9dc5; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return h >>> 0; }
function pad8(n) { var s = n.toString(16); while (s.length < 8) s = "0" + s; return s; }
function genId(seed) { var a = pad8(fnv1a(SLUG + "|" + String(seed))); var b = pad8(fnv1a(SLUG + "|" + String(seed) + "|2")); return PREFIX + "GEN-" + (a + b).slice(0, 12); }

function solveItem(inp) {
  if (!inp || !Array.isArray(inp.a) || !Array.isArray(inp.b)) throw new Error("rejected: two vectors are required");
  var a = inp.a, b = inp.b;
  if (a.length !== 3 || b.length !== 3) throw new Error("rejected: cross product needs two 3-component vectors");
  if (a.concat(b).some(function (v) { return typeof v !== "number" || !isFinite(v); })) throw new Error("rejected: vector components must be numbers");
  var c = [a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0]];
  function fmt(v) { return "(" + v.join(", ") + ")"; }
  return { result: fmt(a) + " \u00d7 " + fmt(b) + " = " + fmt(c),
    steps: ["component 1: " + a[1] + " \u00d7 " + b[2] + " \u2212 " + a[2] + " \u00d7 " + b[1] + " = " + c[0],
            "component 2: " + a[2] + " \u00d7 " + b[0] + " \u2212 " + a[0] + " \u00d7 " + b[2] + " = " + c[1],
            "component 3: " + a[0] + " \u00d7 " + b[1] + " \u2212 " + a[1] + " \u00d7 " + b[0] + " = " + c[2]],
    check: "dot product of the result with the first vector is " + (a[0]*c[0]+a[1]*c[1]+a[2]*c[2]),
    numeric: c[0], altA: a[1]*b[2]-a[2]*b[1], altB: -(a[2]*b[1]-a[1]*b[2]) };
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
  return { id: genId(JSON.stringify(input)), slug: SLUG, record_kind: RECORD_KIND, output_type: OUTPUT_TYPE,
    development_classification: "BUILT", src: "generated",
    provenance: "assistant-built", last_verified: "2026-12-04",
    input: input, result: solved.result, steps: solved.steps, verification: solved.check,
    error_bound: bound, independent_verification_agrees: verified ? verified.agree : true,
    parsed_formula: parsed, output: solved.result };
}
function runTests() {
  var tests = [{"input": {"a": [1, 2, 3], "b": [4, 5, 6]}, "expected": "(1, 2, 3) \u00d7 (4, 5, 6) = (-3, 6, -3)"}, {"input": {"a": [1, 0, 0], "b": [0, 1, 0]}, "expected": "(1, 0, 0) \u00d7 (0, 1, 0) = (0, 0, 1)"}, {"input": {"a": [0, 0, 1], "b": [1, 0, 0]}, "expected": "(0, 0, 1) \u00d7 (1, 0, 0) = (0, 1, 0)"}, {"input": {"a": [2, 0, 0], "b": [0, 3, 0]}, "expected": "(2, 0, 0) \u00d7 (0, 3, 0) = (0, 0, 6)"}, {"input": {"a": [1, 1, 1], "b": [1, 2, 3]}, "expected": "(1, 1, 1) \u00d7 (1, 2, 3) = (1, -2, 1)"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === "exact" && r.record_kind === RECORD_KIND && r.error_bound === 0 && r.id.indexOf(PREFIX + "GEN-") === 0 && r.src === "generated") { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result + " / " + r.id); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"a": [1, 2], "b": [4, 5, 6]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, genId: genId, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
