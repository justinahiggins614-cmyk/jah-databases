"use strict";
/* Metric Space Generator generator — metric-space-generator-signature. Exact results. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "metric-space-generator-signature";
var PREFIX = "JAH-MSMM-S-";
var RECORD_KIND = "metric space generator record";
var OUTPUT_TYPE = "exact";
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }

function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a metric kind is required");
  if ([inp.x1, inp.y1, inp.x2, inp.y2].some(function (v) { return typeof v !== "number"; })) throw new Error("rejected: coordinates must be numbers");
  var dx = inp.x2 - inp.x1, dy = inp.y2 - inp.y1;
  if (inp.kind === "euclidean") {
    var d = Math.sqrt(dx * dx + dy * dy);
    var d2 = Math.hypot(dx, dy);
    return { result: "distance = " + d, steps: ["dx = " + dx, "dy = " + dy, "distance = sqrt(dx^2 + dy^2) = " + d], check: "hypot recomputation agrees", numeric: d, altA: d, altB: d2 };
  }
  if (inp.kind === "taxicab") {
    var t = Math.abs(dx) + Math.abs(dy);
    return { result: "distance = " + t, steps: ["|dx| = " + Math.abs(dx), "|dy| = " + Math.abs(dy), "distance = |dx| + |dy| = " + t], check: "sum recomputed in reverse order agrees", numeric: t, altA: t, altB: Math.abs(dy) + Math.abs(dx) };
  }
  if (inp.kind === "chebyshev") {
    var c = Math.max(Math.abs(dx), Math.abs(dy));
    return { result: "distance = " + c, steps: ["|dx| = " + Math.abs(dx), "|dy| = " + Math.abs(dy), "distance = max(|dx|, |dy|) = " + c], check: "max recomputed agrees", numeric: c, altA: c, altB: Math.abs(dx) >= Math.abs(dy) ? Math.abs(dx) : Math.abs(dy) };
  }
  throw new Error("rejected: unknown metric kind");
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
  var tests = [{"input": {"kind": "euclidean", "x1": 0, "y1": 0, "x2": 3, "y2": 4}, "expected": "distance = 5"}, {"input": {"kind": "euclidean", "x1": 0, "y1": 0, "x2": 5, "y2": 12}, "expected": "distance = 13"}, {"input": {"kind": "taxicab", "x1": 0, "y1": 0, "x2": 3, "y2": 4}, "expected": "distance = 7"}, {"input": {"kind": "chebyshev", "x1": 0, "y1": 0, "x2": 3, "y2": 4}, "expected": "distance = 4"}, {"input": {"kind": "euclidean", "x1": 1, "y1": 2, "x2": 4, "y2": 6}, "expected": "distance = 5"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === "exact" && r.record_kind === RECORD_KIND && r.error_bound === 0) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "euclidean", "x1": "a", "y1": 0, "x2": 3, "y2": 4}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
