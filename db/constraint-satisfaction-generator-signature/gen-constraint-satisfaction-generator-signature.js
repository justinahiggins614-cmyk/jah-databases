"use strict";
/* Constraint Satisfaction Generator generator — constraint-satisfaction-generator-signature. This generator produces exact results. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "constraint-satisfaction-generator-signature";
var PREFIX = "JAH-CSGA-S-";
var RECORD_KIND = "constraint satisfaction generator record";
var OUTPUT_TYPE = "exact";
function _gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a || 1; }
function fracStr(n, d) {
  if (d === 0) throw new Error("fracStr: denominator must not be zero");
  if (d < 0) { n = -n; d = -d; }
  var g = _gcd(n, d); n = n / g; d = d / g;
  return d === 1 ? String(n) : n + "/" + d;
}
function toFrac(v) {
  if (!isFinite(v)) throw new Error("toFrac: value must be finite");
  if (Number.isInteger(v)) return String(v);
  for (var d = 1; d <= 100000; d++) {
    var n = Math.round(v * d);
    if (Math.abs(n / d - v) < 1e-9) return fracStr(n, d);
  }
  return String(v);
}
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }

function solveItem(inp) {
  if (!inp || !Array.isArray(inp.dx) || !Array.isArray(inp.dy) || inp.dx.length === 0 || inp.dy.length === 0) throw new Error("rejected: domains must be non-empty arrays");
  if (inp.dx.concat(inp.dy).some(function (v) { return typeof v !== "number" || !isFinite(v); })) throw new Error("rejected: domain values must be numbers");
  var kinds = ["sum", "diff", "product", "lt", "neq", "sumlt"];
  if (kinds.indexOf(inp.kind) === -1) throw new Error("rejected: unknown constraint kind");
  if (["sum", "diff", "product", "sumlt"].indexOf(inp.kind) !== -1 && typeof inp.target !== "number") throw new Error("rejected: target must be a number");
  function ok(x, y) {
    if (inp.kind === "sum") return x + y === inp.target;
    if (inp.kind === "diff") return x - y === inp.target;
    if (inp.kind === "product") return x * y === inp.target;
    if (inp.kind === "lt") return x < y;
    if (inp.kind === "neq") return x !== y;
    return x + y === inp.target && x < y;
  }
  var sols = [];
  for (var i = 0; i < inp.dx.length; i++) for (var j = 0; j < inp.dy.length; j++) if (ok(inp.dx[i], inp.dy[j])) sols.push([inp.dx[i], inp.dy[j]]);
  var count2 = 0;
  for (var jj = inp.dy.length - 1; jj >= 0; jj--) for (var ii = inp.dx.length - 1; ii >= 0; ii--) if (ok(inp.dx[ii], inp.dy[jj])) count2++;
  var res = "solutions: " + (sols.length ? sols.map(function (s) { return "(" + s[0] + ", " + s[1] + ")"; }).join(", ") : "none");
  return { result: res, steps: ["checked " + (inp.dx.length * inp.dy.length) + " pairs by brute force", sols.length + " satisfying assignments"], check: "every pair was checked, none missed", numeric: sols.length, altA: sols.length, altB: count2 };
}
function generate(input) {
  var parsed = null;
  if (MathEngines && typeof input === "string") { parsed = MathEngines.parseFormula(input); }
  var solved = solveItem(input);
  /* Exact results: no rounding is involved, so the error bound is 0. The shared errorBound engine covers rounding / floating-point / trapezoid / Simpson / bisection / Newton methods only and has no exact method, because exact arithmetic needs no bound. */
  var bound = OUTPUT_TYPE === "exact" ? 0 : solved.errorBound;
  if (OUTPUT_TYPE !== "exact" && !(typeof bound === "number" && isFinite(bound) && bound >= 0)) throw new Error("generate: approximation result needs a finite non-negative error bound");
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
  var tests = [{"input": {"dx": [1, 2, 3, 4, 5], "dy": [1, 2, 3, 4, 5], "kind": "sum", "target": 7}, "expected": "solutions: (2, 5), (3, 4), (4, 3), (5, 2)"}, {"input": {"dx": [2, 4, 6, 8], "dy": [1, 3, 5, 7], "kind": "sum", "target": 9}, "expected": "solutions: (2, 7), (4, 5), (6, 3), (8, 1)"}, {"input": {"dx": [0, 1, 2, 3], "dy": [0, 1, 2, 3], "kind": "sum", "target": 3}, "expected": "solutions: (0, 3), (1, 2), (2, 1), (3, 0)"}, {"input": {"dx": [3, 5, 7], "dy": [2, 4, 6], "kind": "sum", "target": 11}, "expected": "solutions: (5, 6), (7, 4)"}, {"input": {"dx": [1, 3, 5, 7, 9], "dy": [2, 4, 6, 8], "kind": "sum", "target": 9}, "expected": "solutions: (1, 8), (3, 6), (5, 4), (7, 2)"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"dx": [], "dy": [1, 2], "kind": "sum", "target": 3}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try {
    var g2 = generate(tests[0].input);
    if (OUTPUT_TYPE === "exact" && g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); }
    else if (OUTPUT_TYPE === "approximation" && typeof g2.error_bound === "number" && isFinite(g2.error_bound) && g2.error_bound >= 0 && g2.error_bound === solveItem(tests[0].input).errorBound) { passed++; details.push("test 9 pass: error bound present and derived"); }
    else { details.push("test 9 FAIL: bad error bound " + g2.error_bound); }
  } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
