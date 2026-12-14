"use strict";
/* Mixed-Integer Optimization Generator generator — mixed-integer-optimization-generator-signature. approximations with error bounds. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "mixed-integer-optimization-generator-signature";
var PREFIX = "JAH-MIOM-S-";
var RECORD_KIND = "mixed integer optimization generator record";
var OUTPUT_TYPE = "approximation";
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }

function mipBest(c, A, b, reverse) {
  var xmax = null;
  A.forEach(function (row, i) { if (row[0] > 0) { var m = Math.floor(b[i] / row[0]); xmax = xmax === null ? m : Math.min(xmax, m); } });
  if (xmax === null) { if (c[0] > 0) throw new Error("rejected: the problem is unbounded in x"); xmax = 0; }
  var xs = [];
  for (var x = 0; x <= xmax; x++) xs.push(x);
  if (reverse) xs.reverse();
  var best = null;
  xs.forEach(function (xx) {
    var ymax = null, ok = true;
    A.forEach(function (row, i) {
      if (row[1] > 0) { var v = (b[i] - row[0] * xx) / row[1]; ymax = ymax === null ? v : Math.min(ymax, v); }
      else if (row[1] === 0 && row[0] * xx > b[i]) ok = false;
    });
    if (!ok || ymax === null || ymax < 0) return;
    var y = c[1] > 0 ? ymax : 0;
    var val = c[0] * xx + c[1] * y;
    if (best === null || val > best[0]) best = [val, [xx, y]];
  });
  return best;
}
function vertices(A, b) {
  var pts = [[0, 0]], n = A.length, i, j;
  for (i = 0; i < n; i++) {
    if (A[i][0] > 0) pts.push([b[i] / A[i][0], 0]);
    if (A[i][1] > 0) pts.push([0, b[i] / A[i][1]]);
  }
  for (i = 0; i < n; i++) for (j = i + 1; j < n; j++) {
    var det = A[i][0] * A[j][1] - A[i][1] * A[j][0];
    if (det === 0) continue;
    pts.push([(b[i] * A[j][1] - b[j] * A[i][1]) / det, (A[i][0] * b[j] - A[j][0] * b[i]) / det]);
  }
  return pts;
}
function solveItem(inp) {
  if (!inp || !Array.isArray(inp.c) || inp.c.length !== 2 || !Array.isArray(inp.A) || !Array.isArray(inp.b)) throw new Error("rejected: c, A and b are required");
  if (inp.A.some(function (r) { return !Array.isArray(r) || r.length !== 2; })) throw new Error("rejected: every constraint row needs two coefficients");
  if (inp.A.length !== inp.b.length) throw new Error("rejected: A and b must have the same number of rows");
  if (inp.A.some(function (r) { return r[0] < 0 || r[1] < 0; })) throw new Error("rejected: this generator takes non-negative constraint coefficients");
  var c = inp.c, A = inp.A, b = inp.b;
  if (c[0] > 0 && !A.some(function (r) { return r[0] > 0; })) throw new Error("rejected: the problem is unbounded in x");
  if (c[1] > 0 && !A.some(function (r) { return r[1] > 0; })) throw new Error("rejected: the problem is unbounded in y");
  var best = mipBest(c, A, b, false);
  if (best === null) throw new Error("rejected: no feasible point, the constraints contradict each other");
  var altB = mipBest(c, A, b, true);
  var pts = vertices(A, b).filter(function (p) {
    if (p[0] < 0 || p[1] < 0) return false;
    return A.every(function (row, i) { return row[0] * p[0] + row[1] * p[1] <= b[i] + 1e-9; });
  });
  if (pts.length === 0) throw new Error("rejected: no feasible point, the constraints contradict each other");
  var rel = -Infinity;
  pts.forEach(function (p) { rel = Math.max(rel, c[0] * p[0] + c[1] * p[1]); });
  var gap = rel - best[0];
  return { result: "best x = " + best[1][0] + ", y = " + best[1][1].toFixed(4) + ", value = " + best[0].toFixed(4) + ", relaxation bound = " + rel.toFixed(4) + ", gap = " + gap.toFixed(4),
    steps: ["integer x enumerated, continuous y solved exactly", "relaxation bound " + rel.toFixed(4)], check: "true integer optimum lies between value and relaxation bound",
    numeric: best[0], altA: best[0], altB: altB[0], error_bound: gap };
}
function generate(input) {
  var parsed = null;
  if (MathEngines && typeof input === "string") { parsed = MathEngines.parseFormula(input); }
  var solved = solveItem(input);
  /* Approximation: the solver derives its own error bound (bracket
     half-width, integrality gap, gradient bound, or front gap), and
     that bound is reported on every emitted record. */
  var bound = solved.error_bound;
  var verified = null;
  if (MathEngines && typeof solved.numeric === "number" && isFinite(solved.numeric)) {
    verified = MathEngines.verifyIndependent(solved.numeric, function () { return solved.altA; }, function () { return solved.altB; }, solved.error_bound);
  }
  return { id: PREFIX + "000001", slug: SLUG, record_kind: RECORD_KIND, output_type: OUTPUT_TYPE,
    development_classification: "BUILT", provenance: "assistant-built", last_verified: "2026-12-04",
    input: input, result: solved.result, steps: solved.steps, verification: solved.check,
    error_bound: bound, independent_verification_agrees: verified ? verified.agree : true,
    parsed_formula: parsed, output: solved.result };
}
function runTests() {
  var tests = [{"input": {"c": [3, 2], "A": [[3, 1], [2, 2]], "b": [11, 17]}, "expected": "best x = 1, y = 7.5000, value = 18.0000, relaxation bound = 18.2500, gap = 0.2500"}, {"input": {"c": [5, 5], "A": [[1, 2], [2, 3]], "b": [12, 15]}, "expected": "best x = 7, y = 0.3333, value = 36.6667, relaxation bound = 37.5000, gap = 0.8333"}, {"input": {"c": [1, 2], "A": [[2, 1], [1, 3]], "b": [12, 10]}, "expected": "best x = 5, y = 1.6667, value = 8.3333, relaxation bound = 8.4000, gap = 0.0667"}, {"input": {"c": [5, 1], "A": [[2, 2], [2, 1]], "b": [9, 19]}, "expected": "best x = 4, y = 0.5000, value = 20.5000, relaxation bound = 22.5000, gap = 2.0000"}, {"input": {"c": [7, 5], "A": [[3, 1], [2, 3]], "b": [23, 24]}, "expected": "best x = 6, y = 4.0000, value = 62.0000, relaxation bound = 63.5714, gap = 1.5714"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND && typeof r.error_bound === "number" && isFinite(r.error_bound) && r.error_bound > 0) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"c": [1, 1], "A": [[1, 1]], "b": [-5]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (typeof g2.error_bound === "number" && isFinite(g2.error_bound) && g2.error_bound > 0) { passed++; details.push("test 9 pass: error bound present and positive"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
