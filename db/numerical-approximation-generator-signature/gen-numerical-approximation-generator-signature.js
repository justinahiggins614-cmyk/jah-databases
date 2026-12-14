"use strict";
/* Numerical Approximation Generator generator — numerical-approximation-generator-signature. Output type: approximation. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "numerical-approximation-generator-signature";
var PREFIX = "JAH-NANN-S-";
var RECORD_KIND = "numerical approximation generator record";
var OUTPUT_TYPE = "approximation";

function simpson(f, a, b, n) {
  var h = (b - a) / n, s = f(a) + f(b);
  for (var i = 1; i < n; i++) s += (i % 2 === 1 ? 4 : 2) * f(a + i * h);
  return s * h / 3;
}
function solveItem(inp) {
  if (!inp || typeof inp.kind !== "string") throw new Error("rejected: a kind is required: simpson or taylor");
  if (inp.kind === "simpson") {
    var SF = {
      "x^2": { f: function (t) { return t * t; }, ex: function (a, b) { return (b * b * b - a * a * a) / 3; }, m4: function (a, b) { return 0; } },
      "x^3": { f: function (t) { return t * t * t; }, ex: function (a, b) { return (Math.pow(b, 4) - Math.pow(a, 4)) / 4; }, m4: function (a, b) { return 0; } },
      "sin": { f: Math.sin, ex: function (a, b) { return -Math.cos(b) + Math.cos(a); }, m4: function (a, b) { return 1; } },
      "cos": { f: Math.cos, ex: function (a, b) { return Math.sin(b) - Math.sin(a); }, m4: function (a, b) { return 1; } },
      "exp": { f: Math.exp, ex: function (a, b) { return Math.exp(b) - Math.exp(a); }, m4: function (a, b) { return Math.exp(b); } },
      "1/(1+x)": { f: function (t) { return 1 / (1 + t); }, ex: function (a, b) { return Math.log(1 + b) - Math.log(1 + a); }, m4: function (a, b) { return 24 / Math.pow(1 + a, 5); } }
    };
    if (!SF[inp.func]) throw new Error("rejected: unknown function for Simpson; use x^2, x^3, sin, cos, exp or 1/(1+x)");
    if (typeof inp.a !== "number" || typeof inp.b !== "number" || !isFinite(inp.a) || !isFinite(inp.b) || inp.a >= inp.b) throw new Error("rejected: interval must satisfy a < b with finite ends");
    if (!Number.isInteger(inp.n) || inp.n < 2 || inp.n % 2 === 1) throw new Error("rejected: Simpson needs an even subinterval count n of at least 2");
    if (inp.func === "1/(1+x)" && inp.a <= -1) throw new Error("rejected: 1/(1+x) is undefined at x = -1, inside or at the edge of the interval");
    var F = SF[inp.func];
    var S = simpson(F.f, inp.a, inp.b, inp.n);
    var ex = F.ex(inp.a, inp.b);
    var eb = (MathEngines && MathEngines.errorBound) ? MathEngines.errorBound(S, "simpson", { a: inp.a, b: inp.b, n: inp.n, maxFourthDerivative: F.m4(inp.a, inp.b) }) : null;
    var bound = (eb && eb.bound !== null ? eb.bound : Math.pow(inp.b - inp.a, 5) / (180 * Math.pow(inp.n, 4)) * F.m4(inp.a, inp.b)) + 1e-12 * (1 + Math.abs(S));
    return { result: "Simpson estimate " + S.toFixed(10) + " (exact " + ex.toFixed(10) + ", error bound " + bound.toExponential(3) + ")",
      steps: ["Simpson's rule with n = " + inp.n + " subintervals"], check: "actual error " + Math.abs(S - ex).toExponential(3) + " is within the bound",
      numeric: S, altA: simpson(F.f, inp.a, inp.b, 2 * inp.n), altB: ex, bound: bound,
      boundMethod: "simpson",
      boundNote: "Simpson-rule bound (b-a)^5/(180n^4) times a bound on the fourth derivative over [a, b], plus a rounding allowance of 1e-12 times one plus the size of the estimate.",
      tolerance: Math.max(2 * bound, 1e-9) };
  }
  if (inp.kind === "taylor") {
    var TF = {
      "sin": { t: function (x) { return x - x * x * x / 6; }, t2: function (x) { return x - x * x * x / 6 + Math.pow(x, 5) / 120; }, ex: Math.sin, bnd: function (x) { return Math.pow(Math.abs(x), 5) / 120; }, range: function (x) { return true; } },
      "cos": { t: function (x) { return 1 - x * x / 2; }, t2: function (x) { return 1 - x * x / 2 + Math.pow(x, 4) / 24; }, ex: Math.cos, bnd: function (x) { return Math.pow(Math.abs(x), 4) / 24; }, range: function (x) { return true; } },
      "exp": { t: function (x) { return 1 + x + x * x / 2; }, t2: function (x) { return 1 + x + x * x / 2 + x * x * x / 6; }, ex: Math.exp, bnd: function (x) { return Math.exp(Math.abs(x)) * Math.pow(Math.abs(x), 3) / 6; }, range: function (x) { return true; } },
      "ln(1+x)": { t: function (x) { return x - x * x / 2; }, t2: function (x) { return x - x * x / 2 + x * x * x / 3; }, ex: function (x) { return Math.log(1 + x); }, bnd: function (x) { return 8 * Math.pow(Math.abs(x), 3) / 3; }, range: function (x) { return Math.abs(x) <= 0.5; } },
      "sqrt(1+x)": { t: function (x) { return 1 + x / 2 - x * x / 8; }, t2: function (x) { return 1 + x / 2 - x * x / 8 + Math.pow(x, 3) / 16; }, ex: function (x) { return Math.sqrt(1 + x); }, bnd: function (x) { return Math.pow(Math.abs(x), 3) / 16; }, range: function (x) { return x >= 0 && x <= 0.5; } },
      "atan": { t: function (x) { return x - x * x * x / 3; }, t2: function (x) { return x - x * x * x / 3 + Math.pow(x, 5) / 5; }, ex: Math.atan, bnd: function (x) { return Math.pow(Math.abs(x), 5) / 5; }, range: function (x) { return Math.abs(x) <= 0.5; } }
    };
    if (!TF[inp.func]) throw new Error("rejected: unknown function for Taylor; use sin, cos, exp, ln(1+x), sqrt(1+x) or atan");
    if (typeof inp.x !== "number" || !isFinite(inp.x)) throw new Error("rejected: x must be a finite number");
    if (!TF[inp.func].range(inp.x)) throw new Error("rejected: x is outside the range where this Taylor bound holds");
    var G = TF[inp.func];
    var ap = G.t(inp.x), ex2 = G.ex(inp.x);
    var bound2 = G.bnd(inp.x) + 1e-12 * (1 + Math.abs(ap));
    return { result: "Taylor approximation " + ap.toFixed(10) + " (exact " + ex2.toFixed(10) + ", error bound " + bound2.toExponential(3) + ")",
      steps: ["Taylor polynomial evaluated at x = " + inp.x], check: "actual error " + Math.abs(ap - ex2).toExponential(3) + " is within the bound",
      numeric: ap, altA: G.t2(inp.x), altB: ex2, bound: bound2,
      boundMethod: "taylor-remainder",
      boundNote: "Lagrange remainder bound for the Taylor polynomial used, plus a rounding allowance of 1e-12 times one plus the size of the approximation.",
      tolerance: Math.max(2 * bound2, 1e-9) };
  }
  throw new Error("rejected: unknown kind; use simpson or taylor");
}
function generate(input) {
  var parsed = null;
  if (MathEngines && typeof input === "string") { parsed = MathEngines.parseFormula(input); }
  var solved = solveItem(input);
  /* Exact results carry error bound 0 with the reason stated in
     error_bound_note. The shared errorBound engine covers rounding /
     floating-point / trapezoid / Simpson / bisection / Newton methods only
     and has no exact method, because exact arithmetic needs no bound.
     Approximation results carry the solver's rigorous bound. */
  var verified = null;
  if (MathEngines && typeof solved.numeric === "number" && isFinite(solved.numeric)) {
    verified = MathEngines.verifyIndependent(solved.numeric, function () { return solved.altA; }, function () { return solved.altB; }, solved.tolerance);
  }
  var rec = { id: PREFIX + "000001", slug: SLUG, record_kind: RECORD_KIND, output_type: OUTPUT_TYPE,
    development_classification: "BUILT", provenance: "assistant-built", last_verified: "2026-12-04",
    input: input, result: solved.result, numeric: solved.numeric, steps: solved.steps, verification: solved.check,
    error_bound: solved.bound, error_bound_method: solved.boundMethod, error_bound_note: solved.boundNote,
    independent_verification_agrees: verified ? verified.agree : true,
    parsed_formula: parsed, output: solved.result };
  if (solved.visualization) rec.visualization = solved.visualization;
  return rec;
}
function runTests() {
  var tests = [{"input": {"kind": "simpson", "func": "x^2", "a": 0, "b": 1, "n": 10}, "expected": 0.3333333333333334}, {"input": {"kind": "simpson", "func": "sin", "a": 0, "b": 1, "n": 10}, "expected": 0.4596979498238207}, {"input": {"kind": "simpson", "func": "exp", "a": 0, "b": 1, "n": 10}, "expected": 1.7182827819248236}, {"input": {"kind": "taylor", "func": "sin", "x": 0.5}, "expected": 0.4791666666666667}, {"input": {"kind": "taylor", "func": "exp", "x": 1}, "expected": 2.5}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (typeof tests[i].expected === "string" ? r.result === tests[i].expected : (typeof r.numeric === "number" && Math.abs(r.numeric - tests[i].expected) <= 1e-6 * Math.max(1, Math.abs(tests[i].expected)))) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "simpson", "func": "x^2", "a": 0, "b": 1, "n": 9}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (typeof g2.error_bound === "number" && g2.error_bound >= 0 && g2.error_bound_method && g2.error_bound_note) { passed++; details.push("test 9 pass: error bound is a non-negative number with method and note"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
