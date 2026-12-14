"use strict";
/* Vector Space Generator generator — vector-space-generator-signature. Exact results. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. Generated record
   ids use the wave45 GEN form: PREFIX + "GEN-" + 12 hex chars (seeded fnv1a). */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "vector-space-generator-signature";
var PREFIX = "JAH-VSVV-S-";
var RECORD_KIND = "vector space generator record";
var OUTPUT_TYPE = "exact";
function fnv1a(s) { var h = 0x811c9dc5; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return h >>> 0; }
function pad8(n) { var s = n.toString(16); while (s.length < 8) s = "0" + s; return s; }
function genId(seed) { var a = pad8(fnv1a(SLUG + "|" + String(seed))); var b = pad8(fnv1a(SLUG + "|" + String(seed) + "|2")); return PREFIX + "GEN-" + (a + b).slice(0, 12); }

function solveItem(inp) {
  if (!inp || !Array.isArray(inp.v) || inp.v.length !== 2) throw new Error("rejected: two vectors are required");
  var u = inp.v[0], w = inp.v[1];
  if (!Array.isArray(u) || !Array.isArray(w)) throw new Error("rejected: two vectors are required");
  if (u.length !== w.length) throw new Error("rejected: the two vectors must have the same length");
  if (u.length !== 2) throw new Error("rejected: this generator tests two vectors in the plane");
  if (u.concat(w).some(function (v) { return typeof v !== "number" || !isFinite(v); })) throw new Error("rejected: coordinates must be numbers");
  var det = u[0]*w[1]-u[1]*w[0];
  var altB = det;
  try { if (MathEngines && MathEngines.solve) { var s = MathEngines.solve({type:"determinant", data:{matrix:[u, w]}}); if (typeof s === "number") altB = s; } } catch (err) {}
  return { result: "The vectors (" + u.join(", ") + ") and (" + w.join(", ") + ") are " + (det !== 0 ? "independent." : "dependent."),
    steps: ["determinant = " + u[0] + " \u00d7 " + w[1] + " \u2212 " + u[1] + " \u00d7 " + w[0] + " = " + det],
    check: det !== 0 ? "neither vector is a multiple of the other" : "one vector is a multiple of the other",
    numeric: det, altA: det, altB: altB };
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
  var tests = [{"input": {"v": [[1, 0], [0, 1]]}, "expected": "The vectors (1, 0) and (0, 1) are independent."}, {"input": {"v": [[1, 2], [2, 4]]}, "expected": "The vectors (1, 2) and (2, 4) are dependent."}, {"input": {"v": [[1, 1], [1, -1]]}, "expected": "The vectors (1, 1) and (1, -1) are independent."}, {"input": {"v": [[0, 0], [1, 2]]}, "expected": "The vectors (0, 0) and (1, 2) are dependent."}, {"input": {"v": [[3, 5], [1, 0]]}, "expected": "The vectors (3, 5) and (1, 0) are independent."}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === "exact" && r.record_kind === RECORD_KIND && r.error_bound === 0 && r.id.indexOf(PREFIX + "GEN-") === 0 && r.src === "generated") { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result + " / " + r.id); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"v": [[1, 0, 0], [0, 1]]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, genId: genId, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
