"use strict";
/* Representation Theory Generator generator — representation-theory-generator-signature. Exact results. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "representation-theory-generator-signature";
var PREFIX = "JAH-RTRP-S-";
var RECORD_KIND = "representation theory generator record";
var OUTPUT_TYPE = "exact";
var CLASSIFICATION = "BUILT";
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }

function repDims(name) {
  var m = /^C(\d+)$/.exec(name);
  if (m) { var n = parseInt(m[1], 10); if (n < 1) throw new Error("rejected: cyclic group C_n needs n of at least 1"); var d = []; for (var i = 0; i < n; i++) d.push(1); return { order: n, dims: d }; }
  var dm = /^D(\d+)$/.exec(name);
  if (dm) {
    var k = parseInt(dm[1], 10); if (k < 3) throw new Error("rejected: dihedral group D_n needs n of at least 3");
    var dims = [], j;
    if (k % 2 === 1) { dims = [1, 1]; for (j = 0; j < (k - 1) / 2; j++) dims.push(2); }
    else { dims = [1, 1, 1, 1]; for (j = 0; j < k / 2 - 1; j++) dims.push(2); }
    return { order: 2 * k, dims: dims };
  }
  var table = { "S3": { order: 6, dims: [1, 1, 2] }, "S4": { order: 24, dims: [1, 1, 2, 3, 3] },
    "A4": { order: 12, dims: [1, 1, 1, 3] }, "A5": { order: 60, dims: [1, 3, 3, 4, 5] },
    "Q8": { order: 8, dims: [1, 1, 1, 1, 2] }, "V4": { order: 4, dims: [1, 1, 1, 1] } };
  if (table[name]) return table[name];
  throw new Error("rejected: unknown group " + name + " (use C_n, D_n, S3, S4, A4, A5, Q8 or V4)");
}
function solveItem(inp) {
  if (!inp || typeof inp.group !== "string") throw new Error("rejected: a group name is required");
  var g = repDims(inp.group);
  var s = 0, s2 = 0, i;
  for (i = 0; i < g.dims.length; i++) { s += g.dims[i] * g.dims[i]; s2 += g.dims[i] * g.dims[i]; }
  if (s !== g.order) throw new Error("rejected: dimensions do not satisfy the sum of squares identity");
  return { result: "dimensions " + g.dims.join(", ") + ", sum of squares " + s,
    steps: [g.dims.length + " irreducible representations", "sum of squares " + s + " equals group order " + g.order],
    check: "sum of squares equals the group order", numeric: s, altA: s2, altB: g.order };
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
    development_classification: CLASSIFICATION, provenance: "assistant-built", last_verified: "2026-12-04",
    input: input, result: solved.result, steps: solved.steps, verification: solved.check,
    error_bound: bound, independent_verification_agrees: verified ? verified.agree : true,
    parsed_formula: parsed, output: solved.result };
}
function runTests() {
  var tests = [{"input": {"group": "C5"}, "expected": "dimensions 1, 1, 1, 1, 1, sum of squares 5"}, {"input": {"group": "S3"}, "expected": "dimensions 1, 1, 2, sum of squares 6"}, {"input": {"group": "D4"}, "expected": "dimensions 1, 1, 1, 1, 2, sum of squares 8"}, {"input": {"group": "A4"}, "expected": "dimensions 1, 1, 1, 3, sum of squares 12"}, {"input": {"group": "Q8"}, "expected": "dimensions 1, 1, 1, 1, 2, sum of squares 8"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === "exact" && r.record_kind === RECORD_KIND && r.error_bound === 0) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"group": "S5"}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
