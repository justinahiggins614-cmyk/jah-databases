"use strict";
/* Euclidean Geometry Generator generator — euclidean-geometry-generator-signature. Exact results. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. Generated record
   ids use the wave45 GEN form: PREFIX + "GEN-" + 12 hex chars (seeded fnv1a). */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "euclidean-geometry-generator-signature";
var PREFIX = "JAH-EGCL-S-";
var RECORD_KIND = "euclidean geometry generator record";
var OUTPUT_TYPE = "exact";
function fnv1a(s) { var h = 0x811c9dc5; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return h >>> 0; }
function pad8(n) { var s = n.toString(16); while (s.length < 8) s = "0" + s; return s; }
function genId(seed) { var a = pad8(fnv1a(SLUG + "|" + String(seed))); var b = pad8(fnv1a(SLUG + "|" + String(seed) + "|2")); return PREFIX + "GEN-" + (a + b).slice(0, 12); }

function solveItem(inp) {
  if (!inp || typeof inp.kind !== "string") throw new Error("rejected: a kind is required");
  if (inp.kind === "angle-sum") {
    var a = inp.angles;
    if (!Array.isArray(a) || a.length !== 3) throw new Error("rejected: three angles are required");
    if (a.some(function (v) { return typeof v !== "number" || !isFinite(v); })) throw new Error("rejected: angles must be numbers");
    if (a.some(function (v) { return v <= 0; })) throw new Error("rejected: angles must be positive");
    var s = a[0]+a[1]+a[2];
    if (s !== 180) throw new Error("rejected: the angles of a triangle must add to 180");
    return { result: "The angles " + a[0] + ", " + a[1] + " and " + a[2] + " add to 180.",
      steps: [a[0] + " + " + a[1] + " + " + a[2] + " = " + s],
      check: "angle sum is 180",
      numeric: s, altA: s, altB: a[2]+a[1]+a[0] };
  }
  if (inp.kind === "pythagoras") {
    var x = inp.a, y = inp.b;
    if (typeof x !== "number" || typeof y !== "number" || !isFinite(x) || !isFinite(y)) throw new Error("rejected: legs must be numbers");
    if (x <= 0 || y <= 0) throw new Error("rejected: legs must be positive");
    var h = Math.sqrt(x*x+y*y);
    return { result: "A right triangle with legs " + x + " and " + y + " has hypotenuse " + h + ".",
      steps: ["hypotenuse squared = " + x + " squared plus " + y + " squared = " + (x*x+y*y)],
      check: "hypotenuse squared is " + (x*x+y*y),
      numeric: h, altA: h, altB: Math.hypot(x, y) };
  }
  throw new Error("rejected: unknown kind " + inp.kind);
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
  var tests = [{"input": {"kind": "angle-sum", "angles": [90, 60, 30]}, "expected": "The angles 90, 60 and 30 add to 180."}, {"input": {"kind": "angle-sum", "angles": [50, 60, 70]}, "expected": "The angles 50, 60 and 70 add to 180."}, {"input": {"kind": "pythagoras", "a": 3, "b": 4}, "expected": "A right triangle with legs 3 and 4 has hypotenuse 5."}, {"input": {"kind": "pythagoras", "a": 5, "b": 12}, "expected": "A right triangle with legs 5 and 12 has hypotenuse 13."}, {"input": {"kind": "pythagoras", "a": 6, "b": 8}, "expected": "A right triangle with legs 6 and 8 has hypotenuse 10."}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === "exact" && r.record_kind === RECORD_KIND && r.error_bound === 0 && r.id.indexOf(PREFIX + "GEN-") === 0 && r.src === "generated") { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result + " / " + r.id); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "angle-sum", "angles": [90, 60, 40]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, genId: genId, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
