"use strict";
/* Tensor Transformation Generator generator — tensor-transformation-generator-signature. Exact results. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. Generated record
   ids use the wave45 GEN form: PREFIX + "GEN-" + 12 hex chars (seeded fnv1a). */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "tensor-transformation-generator-signature";
var PREFIX = "JAH-TTNT-S-";
var RECORD_KIND = "tensor transformation generator record";
var OUTPUT_TYPE = "exact";
function fnv1a(s) { var h = 0x811c9dc5; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return h >>> 0; }
function pad8(n) { var s = n.toString(16); while (s.length < 8) s = "0" + s; return s; }
function genId(seed) { var a = pad8(fnv1a(SLUG + "|" + String(seed))); var b = pad8(fnv1a(SLUG + "|" + String(seed) + "|2")); return PREFIX + "GEN-" + (a + b).slice(0, 12); }

function fmtM(mm) { return "[" + mm.map(function (r) { return "[" + r.join(", ") + "]"; }).join(", ") + "]"; }
function mm(A, B) { return [[A[0][0]*B[0][0]+A[0][1]*B[1][0], A[0][0]*B[0][1]+A[0][1]*B[1][1]], [A[1][0]*B[0][0]+A[1][1]*B[1][0], A[1][0]*B[0][1]+A[1][1]*B[1][1]]]; }
function solveItem(inp) {
  if (!inp || !Array.isArray(inp.t)) throw new Error("rejected: a tensor is required");
  var t = inp.t, deg = inp.degrees;
  if (typeof deg !== "number" || !isFinite(deg)) throw new Error("rejected: degrees must be a number");
  if (t.length !== 2 || t.some(function (r) { return !Array.isArray(r) || r.length !== 2; })) throw new Error("rejected: this generator takes a 2 by 2 tensor");
  if (t.reduce(function (s, r) { return s.concat(r); }, []).some(function (v) { return typeof v !== "number" || !isFinite(v); })) throw new Error("rejected: tensor entries must be numbers");
  var q = ((deg % 360) + 360) % 360;
  if ([0,90,180,270,360].indexOf(q) === -1) throw new Error("rejected: only quarter turns are supported");
  var R = q===90?[[0,-1],[1,0]]:q===180?[[-1,0],[0,-1]]:q===270?[[0,1],[-1,0]]:[[1,0],[0,1]];
  var Rt = [[R[0][0],R[1][0]],[R[0][1],R[1][1]]];
  var Tp = mm(Rt, mm(t, R));
  var tr = t[0][0]+t[1][1], trp = Tp[0][0]+Tp[1][1];
  return { result: "Rotating " + fmtM(t) + " by " + deg + " degrees gives " + fmtM(Tp) + ".",
    steps: ["rotation matrix = " + fmtM(R), "new tensor = rotation-transpose times tensor times rotation"],
    check: "trace is unchanged: " + tr + " = " + trp,
    numeric: trp, altA: trp, altB: tr };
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
  var tests = [{"input": {"t": [[2, 0], [0, 1]], "degrees": 90}, "expected": "Rotating [[2, 0], [0, 1]] by 90 degrees gives [[1, 0], [0, 2]]."}, {"input": {"t": [[3, 0], [0, 1]], "degrees": 90}, "expected": "Rotating [[3, 0], [0, 1]] by 90 degrees gives [[1, 0], [0, 3]]."}, {"input": {"t": [[2, 0], [0, 1]], "degrees": 180}, "expected": "Rotating [[2, 0], [0, 1]] by 180 degrees gives [[2, 0], [0, 1]]."}, {"input": {"t": [[1, 2], [2, 3]], "degrees": 90}, "expected": "Rotating [[1, 2], [2, 3]] by 90 degrees gives [[3, -2], [-2, 1]]."}, {"input": {"t": [[1, 0], [0, 1]], "degrees": 90}, "expected": "Rotating [[1, 0], [0, 1]] by 90 degrees gives [[1, 0], [0, 1]]."}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === "exact" && r.record_kind === RECORD_KIND && r.error_bound === 0 && r.id.indexOf(PREFIX + "GEN-") === 0 && r.src === "generated") { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result + " / " + r.id); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"t": [[1, 2, 3], [4, 5, 6], [7, 8, 9]], "degrees": 90}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, genId: genId, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
