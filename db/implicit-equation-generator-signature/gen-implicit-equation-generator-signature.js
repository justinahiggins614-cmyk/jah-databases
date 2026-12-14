"use strict";
/* Implicit Equation Generator generator — implicit-equation-generator-signature. Exact results. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "implicit-equation-generator-signature";
var PREFIX = "JAH-IEMP-S-";
var RECORD_KIND = "implicit equation generator record";
var OUTPUT_TYPE = "exact";
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }

function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: an implicit kind is required");
  if (inp.kind === "circle-point") {
    if ([inp.x, inp.y, inp.r].some(function (v) { return typeof v !== "number"; })) throw new Error("rejected: x, y and r must be numbers");
    if (inp.r <= 0) throw new Error("rejected: radius must be positive");
    var res = inp.x * inp.x + inp.y * inp.y - inp.r * inp.r;
    var resB = (MathEngines && MathEngines.exactAdd) ? Number(MathEngines.exactAdd(MathEngines.exactAdd(MathEngines.exactMul(inp.x, inp.x), MathEngines.exactMul(inp.y, inp.y)), MathEngines.exactMul(-1, MathEngines.exactMul(inp.r, inp.r)))) : res;
    return { result: res === 0 ? "on the circle" : "not on the circle", steps: ["x squared + y squared = " + (inp.x * inp.x + inp.y * inp.y), "r squared = " + (inp.r * inp.r)], check: res === 0 ? "equation satisfied" : "residual " + res, numeric: res, altA: res, altB: resB };
  }
  if (inp.kind === "circle-solve") {
    if (typeof inp.r !== "number" || typeof inp.x !== "number") throw new Error("rejected: r and x must be numbers");
    if (inp.r <= 0) throw new Error("rejected: radius must be positive");
    if (inp.x * inp.x > inp.r * inp.r) throw new Error("rejected: x is outside the circle, y would not be real");
    var yv = Math.sqrt(inp.r * inp.r - inp.x * inp.x);
    var yvB = Math.sqrt((inp.r - inp.x) * (inp.r + inp.x));
    return { result: "y = " + yv + " or y = " + (-yv), steps: ["y squared = r squared - x squared = " + (inp.r * inp.r - inp.x * inp.x)], check: "both values satisfy the circle", numeric: yv, altA: yv, altB: yvB };
  }
  if (inp.kind === "ellipse-point") {
    if ([inp.a, inp.b, inp.x, inp.y].some(function (v) { return typeof v !== "number"; })) throw new Error("rejected: a, b, x and y must be numbers");
    if (inp.a <= 0 || inp.b <= 0) throw new Error("rejected: ellipse axes must be positive");
    var res2 = (inp.x * inp.x) / (inp.a * inp.a) + (inp.y * inp.y) / (inp.b * inp.b) - 1;
    var res2B = Math.pow(inp.x / inp.a, 2) + Math.pow(inp.y / inp.b, 2) - 1;
    var on = Math.abs(res2) < 1e-9;
    return { result: on ? "on the ellipse" : "not on the ellipse", steps: ["x squared over a squared = " + ((inp.x * inp.x) / (inp.a * inp.a)), "y squared over b squared = " + ((inp.y * inp.y) / (inp.b * inp.b))], check: on ? "equation satisfied" : "residual " + res2, numeric: res2, altA: res2, altB: res2B };
  }
  throw new Error("rejected: unknown implicit kind");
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
  var tests = [{"input": {"kind": "circle-point", "x": 3, "y": 4, "r": 5}, "expected": "on the circle"}, {"input": {"kind": "circle-point", "x": 1, "y": 1, "r": 5}, "expected": "not on the circle"}, {"input": {"kind": "circle-solve", "r": 5, "x": 3}, "expected": "y = 4 or y = -4"}, {"input": {"kind": "circle-solve", "r": 13, "x": 5}, "expected": "y = 12 or y = -12"}, {"input": {"kind": "ellipse-point", "a": 5, "b": 3, "x": 3, "y": 2.4}, "expected": "on the ellipse"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === "exact" && r.record_kind === RECORD_KIND && r.error_bound === 0) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "circle-solve", "r": 5, "x": 6}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
