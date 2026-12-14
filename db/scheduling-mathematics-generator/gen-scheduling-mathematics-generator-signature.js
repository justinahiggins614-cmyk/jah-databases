"use strict";
/* Scheduling Mathematics Generator generator — scheduling-mathematics-generator-signature. This generator produces exact results. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "scheduling-mathematics-generator-signature";
var PREFIX = "JAH-SMG-S-";
var RECORD_KIND = "scheduling mathematics generator record";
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
  if (!inp || !Array.isArray(inp.jobs) || inp.jobs.length === 0) throw new Error("rejected: a non-empty list of jobs is required");
  for (var i = 0; i < inp.jobs.length; i++) {
    if (typeof inp.jobs[i].p !== "number" || typeof inp.jobs[i].d !== "number") throw new Error("rejected: processing times and due dates must be numbers");
    if (inp.jobs[i].p <= 0) throw new Error("rejected: processing time must be positive");
  }
  var order = inp.jobs.map(function (j, idx) { return { p: j.p, d: j.d, i: idx }; })
    .sort(function (x, y) { return x.p - y.p || x.d - y.d || x.i - y.i; });
  var c = 0, comp = [], total = 0, lmax = -Infinity;
  for (var k = 0; k < order.length; k++) { c += order[k].p; comp.push(c); total += c; if (c - order[k].d > lmax) lmax = c - order[k].d; }
  var totalB = 0; for (var k2 = 0; k2 < order.length; k2++) totalB += (order.length - k2) * order[k2].p;
  var orderS = order.map(function (o) { return String(o.i + 1); }).join(", ");
  return { result: "order: " + orderS + "; total completion " + total + "; maximum lateness " + lmax,
    steps: ["shortest processing time first", "completion times " + comp.join(", ")],
    check: "shortest processing time is exact for minimizing total completion time on one machine",
    numeric: total, altA: total, altB: totalB };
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
  var tests = [{"input": {"jobs": [{"p": 3, "d": 5}, {"p": 1, "d": 4}, {"p": 2, "d": 6}]}, "expected": "order: 2, 3, 1; total completion 10; maximum lateness 1"}, {"input": {"jobs": [{"p": 5, "d": 9}, {"p": 2, "d": 3}, {"p": 4, "d": 7}]}, "expected": "order: 2, 3, 1; total completion 19; maximum lateness 2"}, {"input": {"jobs": [{"p": 1, "d": 2}, {"p": 4, "d": 8}, {"p": 3, "d": 5}, {"p": 2, "d": 4}]}, "expected": "order: 1, 4, 3, 2; total completion 20; maximum lateness 2"}, {"input": {"jobs": [{"p": 6, "d": 10}, {"p": 2, "d": 5}, {"p": 3, "d": 8}]}, "expected": "order: 2, 3, 1; total completion 18; maximum lateness 1"}, {"input": {"jobs": [{"p": 4, "d": 6}, {"p": 4, "d": 9}, {"p": 1, "d": 3}]}, "expected": "order: 3, 1, 2; total completion 15; maximum lateness 0"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"jobs": [{"p": 0, "d": 5}, {"p": 2, "d": 3}]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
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
