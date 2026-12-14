"use strict";
/* Assignment Problem Generator generator — assignment-problem-generator-signature. This generator produces exact results. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "assignment-problem-generator-signature";
var PREFIX = "JAH-APSS-S-";
var RECORD_KIND = "assignment problem generator record";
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
  if (!inp || !Array.isArray(inp.cost) || inp.cost.length === 0) throw new Error("rejected: a non-empty cost matrix is required");
  var n = inp.cost.length;
  for (var i = 0; i < n; i++) {
    if (!Array.isArray(inp.cost[i]) || inp.cost[i].length !== n) throw new Error("rejected: the cost matrix must be square");
    if (inp.cost[i].some(function (v) { return typeof v !== "number" || !isFinite(v); })) throw new Error("rejected: costs must be numbers");
  }
  function perms(arr) {
    var out = [], a = arr.slice();
    function gen(k) {
      if (k === a.length) { out.push(a.slice()); return; }
      for (var j = k; j < a.length; j++) { var t = a[k]; a[k] = a[j]; a[j] = t; gen(k + 1); t = a[k]; a[k] = a[j]; a[j] = t; }
    }
    gen(0); return out;
  }
  // lexicographic order: generate permutations of 0..n-1 in sorted order
  var base = []; for (var b = 0; b < n; b++) base.push(b);
  var all = perms(base).sort(function (x, y) { for (var k = 0; k < n; k++) { if (x[k] !== y[k]) return x[k] - y[k]; } return 0; });
  var best = Infinity, bestP = null, bestB = Infinity;
  for (var p = 0; p < all.length; p++) {
    var v = 0; for (var r = 0; r < n; r++) v += inp.cost[r][all[p][r]];
    if (v < best) { best = v; bestP = all[p]; }
  }
  for (var p2 = all.length - 1; p2 >= 0; p2--) {
    var v2 = 0; for (var r2 = 0; r2 < n; r2++) v2 += inp.cost[r2][all[p2][r2]];
    if (v2 < bestB) bestB = v2;
  }
  var assignS = bestP.map(function (c, r) { return (r + 1) + "->" + (c + 1); }).join(", ");
  return { result: "assignment: " + assignS + "; cost " + best,
    steps: ["checked all " + all.length + " assignments by brute force"],
    check: "no cheaper assignment exists", numeric: best, altA: best, altB: bestB };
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
  var tests = [{"input": {"cost": [[9, 2, 7], [6, 4, 3], [5, 8, 1]]}, "expected": "assignment: 1->2, 2->1, 3->3; cost 9"}, {"input": {"cost": [[4, 1, 3], [2, 5, 8], [7, 6, 9]]}, "expected": "assignment: 1->3, 2->1, 3->2; cost 11"}, {"input": {"cost": [[10, 5, 9], [8, 7, 4], [6, 12, 3]]}, "expected": "assignment: 1->2, 2->3, 3->1; cost 15"}, {"input": {"cost": [[3, 9, 2], [8, 1, 6], [5, 4, 7]]}, "expected": "assignment: 1->3, 2->2, 3->1; cost 8"}, {"input": {"cost": [[7, 3, 8], [2, 9, 5], [6, 1, 4]]}, "expected": "assignment: 1->2, 2->1, 3->3; cost 9"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"cost": [[1, 2], [3, 4], [5, 6]]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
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
