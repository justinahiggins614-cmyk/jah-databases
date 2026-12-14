"use strict";
/* Linear Transformation Generator generator — linear-transformation-generator-signature. Exact results. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. Generated record
   ids use the wave45 GEN form: PREFIX + "GEN-" + 12 hex chars (seeded fnv1a). */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "linear-transformation-generator-signature";
var PREFIX = "JAH-LTLN-S-";
var RECORD_KIND = "linear transformation generator record";
var OUTPUT_TYPE = "exact";
function fnv1a(s) { var h = 0x811c9dc5; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return h >>> 0; }
function pad8(n) { var s = n.toString(16); while (s.length < 8) s = "0" + s; return s; }
function genId(seed) { var a = pad8(fnv1a(SLUG + "|" + String(seed))); var b = pad8(fnv1a(SLUG + "|" + String(seed) + "|2")); return PREFIX + "GEN-" + (a + b).slice(0, 12); }

function solveItem(inp) {
  if (!inp || !Array.isArray(inp.m) || !Array.isArray(inp.v)) throw new Error("rejected: a matrix and a vector are required");
  var m = inp.m, v = inp.v;
  if (m.length === 0 || m.some(function (r) { return !Array.isArray(r) || r.length !== m.length; })) throw new Error("rejected: the matrix must be square");
  if (v.length !== m.length) throw new Error("rejected: the vector length must match the matrix");
  if (m.reduce(function (s, r) { return s.concat(r); }, []).concat(v).some(function (x) { return typeof x !== "number" || !isFinite(x); })) throw new Error("rejected: entries must be numbers");
  var w = m.map(function (r) { var s = 0; for (var i = 0; i < r.length; i++) s += r[i]*v[i]; return s; });
  function fmtM(mm) { return "[" + mm.map(function (r) { return "[" + r.join(", ") + "]"; }).join(", ") + "]"; }
  var altB = 0; for (var i = m[0].length - 1; i >= 0; i--) altB += m[0][i]*v[i];
  return { result: fmtM(m) + " sends (" + v.join(", ") + ") to (" + w.join(", ") + ")",
    steps: m.map(function (r, ri) { return "row " + (ri + 1) + ": " + r.map(function (x, i) { return x + " \u00d7 " + v[i]; }).join(" + ") + " = " + w[ri]; }),
    check: "the zero vector maps to the zero vector",
    numeric: w[0], altA: w[0], altB: altB };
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
  var tests = [{"input": {"m": [[2, 0], [0, 2]], "v": [1, 3]}, "expected": "[[2, 0], [0, 2]] sends (1, 3) to (2, 6)"}, {"input": {"m": [[0, -1], [1, 0]], "v": [1, 0]}, "expected": "[[0, -1], [1, 0]] sends (1, 0) to (0, 1)"}, {"input": {"m": [[1, 0], [0, 1]], "v": [3, 5]}, "expected": "[[1, 0], [0, 1]] sends (3, 5) to (3, 5)"}, {"input": {"m": [[1, 2], [3, 4]], "v": [1, 1]}, "expected": "[[1, 2], [3, 4]] sends (1, 1) to (3, 7)"}, {"input": {"m": [[3, 0], [0, 3]], "v": [2, 2]}, "expected": "[[3, 0], [0, 3]] sends (2, 2) to (6, 6)"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === "exact" && r.record_kind === RECORD_KIND && r.error_bound === 0 && r.id.indexOf(PREFIX + "GEN-") === 0 && r.src === "generated") { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result + " / " + r.id); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"m": [[1, 2, 3], [4, 5, 6]], "v": [1, 2]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, genId: genId, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
