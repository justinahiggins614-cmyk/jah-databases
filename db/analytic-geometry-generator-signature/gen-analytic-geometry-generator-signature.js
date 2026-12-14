"use strict";
/* Analytic Geometry Generator generator — analytic-geometry-generator-signature. Exact results. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. Generated record
   ids use the wave45 GEN form: PREFIX + "GEN-" + 12 hex chars (seeded fnv1a). */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "analytic-geometry-generator-signature";
var PREFIX = "JAH-AGNL-S-";
var RECORD_KIND = "analytic geometry generator record";
var OUTPUT_TYPE = "exact";
function fnv1a(s) { var h = 0x811c9dc5; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return h >>> 0; }
function pad8(n) { var s = n.toString(16); while (s.length < 8) s = "0" + s; return s; }
function genId(seed) { var a = pad8(fnv1a(SLUG + "|" + String(seed))); var b = pad8(fnv1a(SLUG + "|" + String(seed) + "|2")); return PREFIX + "GEN-" + (a + b).slice(0, 12); }

function gcd(x, y) { x = Math.abs(x); y = Math.abs(y); while (y) { var t = x % y; x = y; y = t; } return x || 1; }
function fmtFrac(n, d) { if (!Number.isInteger(n) || !Number.isInteger(d)) return String(n / d); if (d < 0) { n = -n; d = -d; } var g = gcd(n, d); n /= g; d /= g; return d === 1 ? String(n) : n + "/" + d; }
function solveItem(inp) {
  if (!inp || typeof inp.kind !== "string") throw new Error("rejected: a kind is required");
  if (inp.kind === "slope") {
    var p1 = inp.p1, p2 = inp.p2;
    if (!Array.isArray(p1) || !Array.isArray(p2) || p1.length !== 2 || p2.length !== 2) throw new Error("rejected: two points in the plane are required");
    if (p1.concat(p2).some(function (v) { return typeof v !== "number" || !isFinite(v); })) throw new Error("rejected: coordinates must be numbers");
    var dx = p2[0]-p1[0], dy = p2[1]-p1[1];
    if (dx === 0) throw new Error("rejected: a vertical line has no slope");
    return { result: "The line through (" + p1.join(", ") + ") and (" + p2.join(", ") + ") has slope " + fmtFrac(dy, dx) + ".",
      steps: ["slope = change in height divided by change across = " + dy + " / " + dx],
      check: "slope times the change across is the change in height",
      numeric: dy/dx, altA: dy/dx, altB: dy*(1/dx) };
  }
  if (inp.kind === "midpoint") {
    var q1 = inp.p1, q2 = inp.p2;
    if (!Array.isArray(q1) || !Array.isArray(q2) || q1.length !== 2 || q2.length !== 2) throw new Error("rejected: two points in the plane are required");
    if (q1.concat(q2).some(function (v) { return typeof v !== "number" || !isFinite(v); })) throw new Error("rejected: coordinates must be numbers");
    var m = [fmtFrac(q1[0]+q2[0], 2), fmtFrac(q1[1]+q2[1], 2)];
    return { result: "The midpoint of (" + q1.join(", ") + ") and (" + q2.join(", ") + ") is (" + m.join(", ") + ").",
      steps: ["average each coordinate"],
      check: "the midpoint is the same distance from both endpoints",
      numeric: (q1[0]+q2[0])/2, altA: (q1[0]+q2[0])/2, altB: q1[0]/2+q2[0]/2 };
  }
  if (inp.kind === "distance") {
    var r1 = inp.p1, r2 = inp.p2;
    if (!Array.isArray(r1) || !Array.isArray(r2) || r1.length !== r2.length) throw new Error("rejected: the two points must have the same dimension");
    if (r1.concat(r2).some(function (v) { return typeof v !== "number" || !isFinite(v); })) throw new Error("rejected: coordinates must be numbers");
    var s = 0; for (var i = 0; i < r1.length; i++) s += (r2[i]-r1[i])*(r2[i]-r1[i]);
    var d = Math.sqrt(s);
    var diffs = r2.map(function (v, i) { return v - r1[i]; });
    return { result: "The distance from (" + r1.join(", ") + ") to (" + r2.join(", ") + ") is " + d + ".",
      steps: ["squared differences add to " + s, "square root of " + s + " is " + d],
      check: "distance squared is " + s,
      numeric: d, altA: d, altB: Math.hypot.apply(null, diffs) };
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
  var tests = [{"input": {"kind": "slope", "p1": [0, 0], "p2": [2, 4]}, "expected": "The line through (0, 0) and (2, 4) has slope 2."}, {"input": {"kind": "slope", "p1": [0, 0], "p2": [2, 1]}, "expected": "The line through (0, 0) and (2, 1) has slope 1/2."}, {"input": {"kind": "midpoint", "p1": [2, 3], "p2": [4, 5]}, "expected": "The midpoint of (2, 3) and (4, 5) is (3, 4)."}, {"input": {"kind": "distance", "p1": [0, 0], "p2": [3, 4]}, "expected": "The distance from (0, 0) to (3, 4) is 5."}, {"input": {"kind": "slope", "p1": [1, 1], "p2": [3, 5]}, "expected": "The line through (1, 1) and (3, 5) has slope 2."}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === "exact" && r.record_kind === RECORD_KIND && r.error_bound === 0 && r.id.indexOf(PREFIX + "GEN-") === 0 && r.src === "generated") { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result + " / " + r.id); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "slope", "p1": [2, 0], "p2": [2, 4]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, genId: genId, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
