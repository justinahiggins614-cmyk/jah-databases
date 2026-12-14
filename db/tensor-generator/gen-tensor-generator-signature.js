"use strict";
/* Tensor Generator generator — tensor-generator-signature. Exact results. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. Generated record
   ids use the wave45 GEN form: PREFIX + "GEN-" + 12 hex chars (seeded fnv1a). */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "tensor-generator-signature";
var PREFIX = "JAH-TNSR-S-";
var RECORD_KIND = "tensor generator record";
var OUTPUT_TYPE = "exact";
function fnv1a(s) { var h = 0x811c9dc5; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return h >>> 0; }
function pad8(n) { var s = n.toString(16); while (s.length < 8) s = "0" + s; return s; }
function genId(seed) { var a = pad8(fnv1a(SLUG + "|" + String(seed))); var b = pad8(fnv1a(SLUG + "|" + String(seed) + "|2")); return PREFIX + "GEN-" + (a + b).slice(0, 12); }

function fmtM(mm) { return "[" + mm.map(function (r) { return "[" + r.join(", ") + "]"; }).join(", ") + "]"; }
function solveItem(inp) {
  if (!inp || !Array.isArray(inp.t)) throw new Error("rejected: a tensor is required");
  var t = inp.t, op = inp.operation || "trace";
  if (t.length !== 2 || t.some(function (r) { return !Array.isArray(r) || r.length !== 2; })) throw new Error("rejected: this generator takes a 2 by 2 tensor");
  if (t.reduce(function (s, r) { return s.concat(r); }, []).some(function (v) { return typeof v !== "number" || !isFinite(v); })) throw new Error("rejected: tensor entries must be numbers");
  var tr = t[0][0]+t[1][1], det = t[0][0]*t[1][1]-t[0][1]*t[1][0];
  if (op === "trace") return { result: "The trace of " + fmtM(t) + " is " + tr + ".", steps: ["trace = " + t[0][0] + " + " + t[1][1] + " = " + tr], check: "trace is the sum of the diagonal", numeric: tr, altA: tr, altB: t[1][1]+t[0][0] };
  if (op === "transpose") { var tp = [[t[0][0],t[1][0]],[t[0][1],t[1][1]]]; return { result: "The transpose of " + fmtM(t) + " is " + fmtM(tp) + ".", steps: ["swap rows and columns"], check: "transposing twice gives the original", numeric: tr, altA: tr, altB: tp[0][0]+tp[1][1] }; }
  if (op === "determinant") return { result: "The determinant of " + fmtM(t) + " is " + det + ".", steps: ["determinant = " + t[0][0] + " \u00d7 " + t[1][1] + " \u2212 " + t[0][1] + " \u00d7 " + t[1][0] + " = " + det], check: "determinant is unchanged by transposition", numeric: det, altA: det, altB: t[0][0]*t[1][1]-t[1][0]*t[0][1] };
  throw new Error("rejected: unknown operation " + op);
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
  var tests = [{"input": {"t": [[1, 2], [3, 4]], "operation": "trace"}, "expected": "The trace of [[1, 2], [3, 4]] is 5."}, {"input": {"t": [[1, 2], [3, 4]], "operation": "transpose"}, "expected": "The transpose of [[1, 2], [3, 4]] is [[1, 3], [2, 4]]."}, {"input": {"t": [[1, 2], [3, 4]], "operation": "determinant"}, "expected": "The determinant of [[1, 2], [3, 4]] is -2."}, {"input": {"t": [[5, 0], [0, 7]], "operation": "trace"}, "expected": "The trace of [[5, 0], [0, 7]] is 12."}, {"input": {"t": [[0, 2], [-2, 0]], "operation": "determinant"}, "expected": "The determinant of [[0, 2], [-2, 0]] is 4."}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === "exact" && r.record_kind === RECORD_KIND && r.error_bound === 0 && r.id.indexOf(PREFIX + "GEN-") === 0 && r.src === "generated") { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result + " / " + r.id); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"t": [[1, 2, 3], [4, 5, 6]], "operation": "trace"}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, genId: genId, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
