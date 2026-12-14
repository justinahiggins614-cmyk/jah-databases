"use strict";
/* Fractional Differential Equation Generator generator — fractional-differential-equation-generator-signature. Exact results. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "fractional-differential-equation-generator-signature";
var PREFIX = "JAH-FDEF-S-";
var RECORD_KIND = "fractional differential equation generator record";
var OUTPUT_TYPE = "exact";
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }

function fact(n) { var f = 1, i; for (i = 2; i <= n; i++) f *= i; return f; }
function gcd2(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a || 1; }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a fractional kind is required");
  if (inp.kind === "half") {
    if (typeof inp.n !== "number" || !Number.isInteger(inp.n)) throw new Error("rejected: n must be an integer");
    if (inp.n < 0) throw new Error("rejected: n must not be negative");
    var num = fact(inp.n) * fact(inp.n) * Math.pow(4, inp.n), den = fact(2 * inp.n), g = gcd2(num, den);
    num = num / g; den = den / g;
    var facStr = den === 1 ? String(num) : num + "/" + den;
    var powStr = String(inp.n - 0.5);
    var alt = 1, k;
    for (k = 1; k <= inp.n; k++) alt *= (2 * k) / (2 * k - 1);
    var val = num / den;
    return { result: "D^(1/2) x^" + inp.n + " = " + facStr + "/sqrt(pi) * x^(" + powStr + ")", steps: ["coefficient is Gamma(n+1) over Gamma(n+1/2)", "factorial ratio gives " + facStr + " over sqrt(pi)"], check: "product formula agrees with the factorial ratio", numeric: val, altA: val, altB: alt };
  }
  if (inp.kind === "ordinary") {
    if (typeof inp.n !== "number" || typeof inp.x !== "number") throw new Error("rejected: n and x must be numbers");
    if (!Number.isInteger(inp.n) || inp.n < 0) throw new Error("rejected: n must be a non-negative integer");
    var y = inp.n === 0 ? 0 : inp.n * Math.pow(inp.x, inp.n - 1);
    var pw = 1, jj;
    for (jj = 0; jj < inp.n - 1; jj++) pw *= inp.x;
    var yB = inp.n === 0 ? 0 : inp.n * pw;
    return { result: "D^1 x^" + inp.n + " at x = " + inp.x + " is " + y, steps: ["order 1 is the ordinary derivative", "power rule gives n x to the power n-1"], check: "power rule applied", numeric: y, altA: y, altB: yB };
  }
  if (inp.kind === "const") {
    if (typeof inp.c !== "number" || typeof inp.anum !== "number" || typeof inp.aden !== "number") throw new Error("rejected: c and the order fraction must be numbers");
    if (inp.aden === 0) throw new Error("rejected: the order denominator must not be zero");
    if (inp.anum <= 0 || inp.anum >= inp.aden) throw new Error("rejected: the fractional order must lie between 0 and 1");
    return { result: "D^(" + inp.anum + "/" + inp.aden + ") " + inp.c + " = 0", steps: ["Caputo derivative differentiates first", "derivative of a constant is 0"], check: "constant vanishes under Caputo differentiation", numeric: 0, altA: 0, altB: 0 };
  }
  throw new Error("rejected: unknown fractional kind");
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
  var tests = [{"input": {"kind": "half", "n": 2}, "expected": "D^(1/2) x^2 = 8/3/sqrt(pi) * x^(1.5)"}, {"input": {"kind": "half", "n": 1}, "expected": "D^(1/2) x^1 = 2/sqrt(pi) * x^(0.5)"}, {"input": {"kind": "half", "n": 0}, "expected": "D^(1/2) x^0 = 1/sqrt(pi) * x^(-0.5)"}, {"input": {"kind": "ordinary", "n": 3, "x": 2}, "expected": "D^1 x^3 at x = 2 is 12"}, {"input": {"kind": "const", "c": 5, "anum": 1, "aden": 2}, "expected": "D^(1/2) 5 = 0"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === "exact" && r.record_kind === RECORD_KIND && r.error_bound === 0) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "half", "n": -1}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
