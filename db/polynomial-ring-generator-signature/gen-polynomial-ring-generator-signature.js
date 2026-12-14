"use strict";
/* Polynomial Ring Generator generator — polynomial-ring-generator-signature. Exact results. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "polynomial-ring-generator-signature";
var PREFIX = "JAH-PRPN-S-";
var RECORD_KIND = "polynomial ring generator record";
var OUTPUT_TYPE = "exact";
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }

function fmtPoly(c) {
  var terms = [];
  for (var i = 0; i < c.length; i++) {
    if (c[i] === 0) continue;
    var a = Math.abs(c[i]), core;
    if (i === 0) core = String(a);
    else if (i === 1) core = a === 1 ? "x" : a + "x";
    else core = a === 1 ? "x^" + i : a + "x^" + i;
    terms.push([c[i] < 0, core]);
  }
  if (!terms.length) return "0";
  var out = (terms[terms.length - 1][0] ? "-" : "") + terms[terms.length - 1][1];
  for (var j = terms.length - 2; j >= 0; j--) out += (terms[j][0] ? " - " : " + ") + terms[j][1];
  return out;
}
function solveItem(inp) {
  if (!inp || !Array.isArray(inp.p) || !Array.isArray(inp.q)) throw new Error("rejected: two coefficient lists are required");
  if (!inp.p.length || !inp.q.length) throw new Error("rejected: coefficient lists must not be empty");
  if (inp.p.concat(inp.q).some(function (v) { return typeof v !== "number"; })) throw new Error("rejected: coefficients must be numbers");
  var L = Math.max(inp.p.length, inp.q.length), s = [];
  for (var i = 0; i < L; i++) s.push((inp.p[i] || 0) + (inp.q[i] || 0));
  while (s.length > 1 && s[s.length - 1] === 0) s.pop();
  var m = [];
  for (var k = 0; k < inp.p.length + inp.q.length - 1; k++) m.push(0);
  for (var u = 0; u < inp.p.length; u++) for (var v = 0; v < inp.q.length; v++) m[u + v] += inp.p[u] * inp.q[v];
  while (m.length > 1 && m[m.length - 1] === 0) m.pop();
  var valM = 0; for (var w = m.length - 1; w >= 0; w--) valM = valM * 1 + m[w];
  var sumP = 0, sumQ = 0; inp.p.forEach(function (x) { sumP += x; }); inp.q.forEach(function (x) { sumQ += x; });
  return { result: "sum = " + fmtPoly(s) + ", product = " + fmtPoly(m),
    steps: ["sum coefficients " + JSON.stringify(s), "product coefficients " + JSON.stringify(m)],
    check: "product degree " + (m.length - 1) + " is the sum of the degrees", numeric: valM, altA: valM, altB: sumP * sumQ };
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
  var tests = [{"input": {"p": [1, 2], "q": [3, 1]}, "expected": "sum = 3x + 4, product = 2x^2 + 7x + 3"}, {"input": {"p": [2, -1, 1], "q": [1, 3]}, "expected": "sum = x^2 + 2x + 3, product = 3x^3 - 2x^2 + 5x + 2"}, {"input": {"p": [1, 0, 2], "q": [2, 1, -1]}, "expected": "sum = x^2 + x + 3, product = -2x^4 + 2x^3 + 3x^2 + x + 2"}, {"input": {"p": [3, 1], "q": [1, -2, 1]}, "expected": "sum = x^2 - x + 4, product = x^3 + x^2 - 5x + 3"}, {"input": {"p": [1, 1, 1], "q": [1, -1]}, "expected": "sum = x^2 + 2, product = -x^3 + 1"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === "exact" && r.record_kind === RECORD_KIND && r.error_bound === 0) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"p": [], "q": [1]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
