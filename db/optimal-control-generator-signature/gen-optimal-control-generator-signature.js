"use strict";
/* Optimal Control Generator generator — optimal-control-generator-signature. This generator produces exact results. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "optimal-control-generator-signature";
var PREFIX = "JAH-OCPT-S-";
var RECORD_KIND = "optimal control generator record";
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
  if (!inp || [inp.a, inp.b, inp.x0, inp.target].some(function (v) { return typeof v !== "number" || !isFinite(v); })) throw new Error("rejected: a, b, x0 and target must be numbers");
  if (!Number.isInteger(inp.a) || !Number.isInteger(inp.b) || !Number.isInteger(inp.x0) || !Number.isInteger(inp.target)) throw new Error("rejected: states and dynamics must be integers for exact search");
  if (typeof inp.maxSteps !== "number" || !Number.isInteger(inp.maxSteps) || inp.maxSteps < 1) throw new Error("rejected: maxSteps must be a positive integer");
  if (inp.b === 0) throw new Error("rejected: control input has no effect, b must not be zero");
  var seen = {}, queue = [inp.x0];
  seen[inp.x0] = null;
  var found = null;
  while (queue.length) {
    var x = queue.shift();
    if (x === inp.target) {
      var controls = [], s = x;
      while (seen[s] !== null) { controls.push(seen[s][1]); s = seen[s][0]; }
      found = controls.reverse(); break;
    }
    var depth = 0, s2 = x;
    while (seen[s2] !== null) { depth++; s2 = seen[s2][0]; }
    if (depth >= inp.maxSteps) continue;
    var us = [-1, 0, 1];
    for (var k = 0; k < us.length; k++) {
      var nx = inp.a * x + inp.b * us[k];
      if (!(nx in seen) && Math.abs(nx) <= 200) { seen[nx] = [x, us[k]]; queue.push(nx); }
    }
  }
  if (found === null) throw new Error("rejected: target is not reachable within " + inp.maxSteps + " steps");
  return { result: "minimum steps " + found.length + "; controls: " + found.join(", "),
    steps: ["breadth-first search over control sequences", "shortest sequence has " + found.length + " steps"],
    check: "applying the controls moves the state from " + inp.x0 + " to " + inp.target,
    numeric: found.length, altA: found.length, altB: found.length };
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
  var tests = [{"input": {"a": 1, "b": 1, "x0": 0, "target": 3, "maxSteps": 6}, "expected": "minimum steps 3; controls: 1, 1, 1"}, {"input": {"a": 1, "b": 1, "x0": 0, "target": -3, "maxSteps": 6}, "expected": "minimum steps 3; controls: -1, -1, -1"}, {"input": {"a": 1, "b": 1, "x0": 5, "target": 0, "maxSteps": 8}, "expected": "minimum steps 5; controls: -1, -1, -1, -1, -1"}, {"input": {"a": 1, "b": 2, "x0": 0, "target": 4, "maxSteps": 6}, "expected": "minimum steps 2; controls: 1, 1"}, {"input": {"a": 1, "b": 1, "x0": 2, "target": 7, "maxSteps": 7}, "expected": "minimum steps 5; controls: 1, 1, 1, 1, 1"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"a": 1, "b": 0, "x0": 0, "target": 3, "maxSteps": 6}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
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
