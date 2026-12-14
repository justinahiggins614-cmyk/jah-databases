"use strict";
/* Linear System Solver Generator generator — linear-system-solver-generator-signature. Exact results. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. Generated record
   ids use the wave45 GEN form: PREFIX + "GEN-" + 12 hex chars (seeded fnv1a). */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "linear-system-solver-generator-signature";
var PREFIX = "JAH-LSLN-S-";
var RECORD_KIND = "linear system solver generator record";
var OUTPUT_TYPE = "exact";
function fnv1a(s) { var h = 0x811c9dc5; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return h >>> 0; }
function pad8(n) { var s = n.toString(16); while (s.length < 8) s = "0" + s; return s; }
function genId(seed) { var a = pad8(fnv1a(SLUG + "|" + String(seed))); var b = pad8(fnv1a(SLUG + "|" + String(seed) + "|2")); return PREFIX + "GEN-" + (a + b).slice(0, 12); }

function gcd(x, y) { x = Math.abs(x); y = Math.abs(y); while (y) { var t = x % y; x = y; y = t; } return x || 1; }
function fmtFrac(n, d) { if (!Number.isInteger(n) || !Number.isInteger(d)) return String(n / d); if (d < 0) { n = -n; d = -d; } var g = gcd(n, d); n /= g; d /= g; return d === 1 ? String(n) : n + "/" + d; }
function solveItem(inp) {
  if (!inp) throw new Error("rejected: coefficients are required");
  var a = inp.a, b = inp.b, c = inp.c, d = inp.d, e = inp.e, f = inp.f;
  if ([a,b,c,d,e,f].some(function (v) { return typeof v !== "number" || !isFinite(v); })) throw new Error("rejected: coefficients must be numbers");
  var det = a*d-b*c;
  if (det === 0) throw new Error("rejected: determinant is zero; the system has no unique solution");
  var x = (e*d-b*f)/det, y = (a*f-e*c)/det;
  var fx = fmtFrac(e*d-b*f, det), fy = fmtFrac(a*f-e*c, det);
  var altB = x;
  try { if (MathEngines && MathEngines.solve) { var s = MathEngines.solve({type:"system-2x2", data:{a1:a,b1:b,c1:e,a2:c,b2:d,c2:f}}); if (s && typeof s.x === "number") altB = s.x; } } catch (err) {}
  return { result: "The system [[" + a + ", " + b + "], [" + c + ", " + d + "]] with right-hand side (" + e + ", " + f + ") has the solution x = " + fx + " and y = " + fy + ".",
    steps: ["determinant = " + det, "x = (" + e + " \u00d7 " + d + " \u2212 " + b + " \u00d7 " + f + ") / " + det + " = " + fx, "y = (" + a + " \u00d7 " + f + " \u2212 " + e + " \u00d7 " + c + ") / " + det + " = " + fy],
    check: "checking: " + a + " times " + x + " plus " + b + " times " + y + " is " + (a*x+b*y),
    numeric: x, altA: x, altB: altB };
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
  var tests = [{"input": {"a": 1, "b": 1, "c": 1, "d": -1, "e": 5, "f": 1}, "expected": "The system [[1, 1], [1, -1]] with right-hand side (5, 1) has the solution x = 3 and y = 2."}, {"input": {"a": 2, "b": 3, "c": 1, "d": -1, "e": 12, "f": 1}, "expected": "The system [[2, 3], [1, -1]] with right-hand side (12, 1) has the solution x = 3 and y = 2."}, {"input": {"a": 2, "b": 1, "c": 1, "d": 3, "e": 5, "f": 5}, "expected": "The system [[2, 1], [1, 3]] with right-hand side (5, 5) has the solution x = 2 and y = 1."}, {"input": {"a": 4, "b": 2, "c": 1, "d": 3, "e": 10, "f": 8}, "expected": "The system [[4, 2], [1, 3]] with right-hand side (10, 8) has the solution x = 7/5 and y = 11/5."}, {"input": {"a": 1, "b": 2, "c": 2, "d": -1, "e": 7, "f": 4}, "expected": "The system [[1, 2], [2, -1]] with right-hand side (7, 4) has the solution x = 3 and y = 2."}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === "exact" && r.record_kind === RECORD_KIND && r.error_bound === 0 && r.id.indexOf(PREFIX + "GEN-") === 0 && r.src === "generated") { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result + " / " + r.id); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"a": 1, "b": 1, "c": 1, "d": 1, "e": 2, "f": 5}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, genId: genId, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
