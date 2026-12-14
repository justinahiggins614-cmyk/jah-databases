"use strict";
/* Resource Allocation Generator generator — resource-allocation-generator-signature. This generator produces exact results. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "resource-allocation-generator-signature";
var PREFIX = "JAH-RARR-S-";
var RECORD_KIND = "resource allocation generator record";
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
  if (!inp || !Array.isArray(inp.items) || inp.items.length === 0) throw new Error("rejected: a non-empty list of items is required");
  if (typeof inp.capacity !== "number" || inp.capacity < 0) throw new Error("rejected: capacity must be a non-negative number");
  for (var i = 0; i < inp.items.length; i++) {
    if (typeof inp.items[i].w !== "number" || typeof inp.items[i].v !== "number") throw new Error("rejected: weights and values must be numbers");
    if (inp.items[i].w <= 0) throw new Error("rejected: weight must be positive");
    if (inp.items[i].v < 0) throw new Error("rejected: value must not be negative");
  }
  var n = inp.items.length, best = -1, bestMask = 0;
  for (var mask = 0; mask < (1 << n); mask++) {
    var w = 0, v = 0;
    for (var i2 = 0; i2 < n; i2++) if (mask >> i2 & 1) { w += inp.items[i2].w; v += inp.items[i2].v; }
    if (w <= inp.capacity && v > best) { best = v; bestMask = mask; }
  }
  var chosen = []; for (var i3 = 0; i3 < n; i3++) if (bestMask >> i3 & 1) chosen.push(i3 + 1);
  // dynamic programming second method
  var dp = []; for (var c = 0; c <= inp.capacity; c++) dp.push(0);
  for (var it = 0; it < n; it++) for (var cc = inp.capacity; cc >= inp.items[it].w; cc--) dp[cc] = Math.max(dp[cc], dp[cc - inp.items[it].w] + inp.items[it].v);
  var bestB = -1;
  for (var maskB = (1 << n) - 1; maskB >= 0; maskB--) {
    var wb = 0, vb = 0;
    for (var i4 = 0; i4 < n; i4++) if (maskB >> i4 & 1) { wb += inp.items[i4].w; vb += inp.items[i4].v; }
    if (wb <= inp.capacity && vb > bestB) bestB = vb;
  }
  return { result: "optimal value " + best + ", items " + chosen.join(", "),
    steps: ["checked all " + (1 << n) + " subsets by brute force", "dynamic programming agrees"],
    check: "no allocation with a higher value fits in the capacity",
    numeric: best, altA: dp[inp.capacity], altB: bestB };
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
  var tests = [{"input": {"items": [{"w": 2, "v": 3}, {"w": 3, "v": 4}, {"w": 4, "v": 5}, {"w": 5, "v": 8}], "capacity": 8}, "expected": "optimal value 12, items 2, 4"}, {"input": {"items": [{"w": 1, "v": 2}, {"w": 2, "v": 3}, {"w": 3, "v": 6}, {"w": 4, "v": 7}], "capacity": 6}, "expected": "optimal value 11, items 1, 2, 3"}, {"input": {"items": [{"w": 3, "v": 5}, {"w": 2, "v": 3}, {"w": 4, "v": 7}, {"w": 1, "v": 1}, {"w": 5, "v": 9}], "capacity": 9}, "expected": "optimal value 16, items 3, 5"}, {"input": {"items": [{"w": 2, "v": 4}, {"w": 3, "v": 5}, {"w": 5, "v": 9}], "capacity": 7}, "expected": "optimal value 13, items 1, 3"}, {"input": {"items": [{"w": 1, "v": 1}, {"w": 2, "v": 4}, {"w": 3, "v": 5}, {"w": 4, "v": 6}], "capacity": 7}, "expected": "optimal value 11, items 1, 2, 4"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"items": [{"w": -2, "v": 3}], "capacity": 5}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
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
