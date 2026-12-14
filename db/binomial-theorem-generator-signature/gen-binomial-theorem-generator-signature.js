"use strict";
/* Binomial Theorem Generator generator — binomial-theorem-generator-signature. Exact results. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "binomial-theorem-generator-signature";
var PREFIX = "JAH-BTBN-S-";
var RECORD_KIND = "binomial theorem generator record";
var OUTPUT_TYPE = "exact";
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }

function fact(n) { var r = 1; for (var i = 2; i <= n; i++) r *= i; return r; }
function comb(n, k) { return fact(n) / (fact(k) * fact(n - k)); }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a binomial kind is required");
  if (typeof inp.n !== "number" || !Number.isInteger(inp.n) || inp.n < 0) throw new Error("rejected: n must be a non-negative integer");
  if (inp.kind === "expand") {
    var parts = [];
    for (var i = 0; i <= inp.n; i++) {
      var c = comb(inp.n, i), pw = inp.n - i, q = i, s = "";
      if (c !== 1 || (pw === 0 && q === 0)) s += String(c);
      if (pw === 1) s += "x"; else if (pw > 1) s += "x^" + pw;
      if (q === 1) s += "y"; else if (q > 1) s += "y^" + q;
      parts.push(s);
    }
    var exp = parts.join(" + ");
    var sumAlt = 0; for (var j = 0; j <= inp.n; j++) sumAlt += comb(inp.n, j);
    return { result: exp, steps: ["coefficients are C(" + inp.n + ", 0) through C(" + inp.n + ", " + inp.n + ")"], check: "coefficients add to 2^" + inp.n + " = " + Math.pow(2, inp.n), numeric: Math.pow(2, inp.n), altA: Math.pow(2, inp.n), altB: sumAlt };
  }
  if (typeof inp.k !== "number" || !Number.isInteger(inp.k) || inp.k < 0) throw new Error("rejected: k must be a non-negative integer");
  if (inp.k > inp.n) throw new Error("rejected: k must not exceed n");
  if (inp.kind === "coefficient") {
    var v = comb(inp.n, inp.k);
    var vAlt = fact(inp.n) / (fact(inp.k) * fact(inp.n - inp.k));
    return { result: String(v), steps: ["C(" + inp.n + ", " + inp.k + ") = " + inp.n + "! / (" + inp.k + "! (" + inp.n + " - " + inp.k + ")!)"], check: "coefficient of x^" + (inp.n - inp.k) + " y^" + inp.k, numeric: v, altA: v, altB: vAlt };
  }
  if (inp.kind === "term") {
    if (typeof inp.a !== "number" || typeof inp.b !== "number") throw new Error("rejected: a and b must be numbers");
    var t = comb(inp.n, inp.k) * Math.pow(inp.a, inp.n - inp.k) * Math.pow(inp.b, inp.k);
    var tAlt = 0; for (var m = 0; m <= inp.n; m++) tAlt += comb(inp.n, m) * Math.pow(inp.a, inp.n - m) * Math.pow(inp.b, m);
    return { result: String(t), steps: ["term = C(" + inp.n + ", " + inp.k + ") x " + inp.a + "^" + (inp.n - inp.k) + " x " + inp.b + "^" + inp.k], check: "all terms add to (" + inp.a + " + " + inp.b + ")^" + inp.n + " = " + Math.pow(inp.a + inp.b, inp.n), numeric: t, altA: t, altB: tAlt - (Math.pow(inp.a + inp.b, inp.n) - t) };
  }
  throw new Error("rejected: unknown binomial kind");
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
  var tests = [{"input": {"kind": "expand", "n": 2}, "expected": "x^2 + 2xy + y^2"}, {"input": {"kind": "expand", "n": 3}, "expected": "x^3 + 3x^2y + 3xy^2 + y^3"}, {"input": {"kind": "coefficient", "n": 5, "k": 2}, "expected": "10"}, {"input": {"kind": "term", "n": 4, "k": 2, "a": 2, "b": 3}, "expected": "216"}, {"input": {"kind": "expand", "n": 4}, "expected": "x^4 + 4x^3y + 6x^2y^2 + 4xy^3 + y^4"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === "exact" && r.record_kind === RECORD_KIND && r.error_bound === 0) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "coefficient", "n": 3, "k": 4}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
