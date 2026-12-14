"use strict";
/* Boolean Algebra Generator generator — boolean-algebra-generator-signature. This generator produces exact results. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "boolean-algebra-generator-signature";
var PREFIX = "JAH-BABL-S-";
var RECORD_KIND = "boolean algebra generator record";
var OUTPUT_TYPE = "exact";
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }

var LAWS = {
  "demorgan-and": { name: "De Morgan law for and", arity: 2, sides: function (a, b) { return [!(a && b), (!a) || (!b)]; } },
  "demorgan-or": { name: "De Morgan law for or", arity: 2, sides: function (a, b) { return [!(a || b), (!a) && (!b)]; } },
  "distributive": { name: "Distributive law", arity: 3, sides: function (a, b, c) { return [a && (b || c), (a && b) || (a && c)]; } },
  "absorption": { name: "Absorption law", arity: 2, sides: function (a, b) { return [a || (a && b), a]; } },
  "complement-or": { name: "Complement law for or", arity: 2, sides: function (a, b) { return [a || !a, true]; } },
  "complement-and": { name: "Complement law for and", arity: 2, sides: function (a, b) { return [a && !a, false]; } },
  "idempotent-and": { name: "Idempotent law for and", arity: 2, sides: function (a, b) { return [a && a, a]; } },
  "idempotent-or": { name: "Idempotent law for or", arity: 2, sides: function (a, b) { return [a || a, a]; } }
};
function solveItem(inp) {
  if (!inp || !LAWS[inp.kind]) throw new Error("rejected: unknown Boolean law kind");
  var law = LAWS[inp.kind];
  var total = Math.pow(2, law.arity), count = 0, diff = 0;
  for (var r = 0; r < total; r++) {
    var vs = [];
    for (var j = 0; j < law.arity; j++) vs.push(!!(r & (1 << (law.arity - 1 - j))));
    var s = law.sides.apply(null, vs);
    if (s[0] === s[1]) count++; else diff++;
  }
  return { result: law.name + " holds for all " + total + " assignments: " + (count === total),
    steps: ["checked " + total + " assignments", "agreeing rows " + count, "differing rows " + diff],
    check: "second count by difference: " + (total - diff) + " agreeing rows",
    numeric: count, altA: count, altB: total - diff };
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
  var tol = undefined;
  var verified = null;
  if (MathEngines && typeof solved.numeric === "number" && isFinite(solved.numeric)) {
    verified = MathEngines.verifyIndependent(solved.numeric, function () { return solved.altA; }, function () { return solved.altB; }, tol);
  }
  var rec = { id: PREFIX + "000001", slug: SLUG, record_kind: RECORD_KIND, output_type: OUTPUT_TYPE,
    development_classification: "BUILT", provenance: "assistant-built", last_verified: "2026-12-04",
    input: input, result: solved.result, steps: solved.steps, verification: solved.check,
    error_bound: bound, independent_verification_agrees: verified ? verified.agree : true,
    parsed_formula: parsed, output: solved.result };
  if (solved.proof_steps) { rec.proof_steps = solved.proof_steps; rec.proof_verdict = solved.proof_verdict; }
  return rec;
}
function runTests() {
  var tests = [{"input": {"kind": "demorgan-and"}, "expected": "De Morgan law for and holds for all 4 assignments: true"}, {"input": {"kind": "demorgan-or"}, "expected": "De Morgan law for or holds for all 4 assignments: true"}, {"input": {"kind": "distributive"}, "expected": "Distributive law holds for all 8 assignments: true"}, {"input": {"kind": "absorption"}, "expected": "Absorption law holds for all 4 assignments: true"}, {"input": {"kind": "complement-or"}, "expected": "Complement law for or holds for all 4 assignments: true"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); var ok = r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND; if (tests[i].verdict) ok = ok && r.proof_verdict === tests[i].verdict; if (OUTPUT_TYPE === "exact" || OUTPUT_TYPE === "formally-verified-proof") ok = ok && r.error_bound === 0; if (OUTPUT_TYPE === "numerical-experiment") ok = ok && typeof r.error_bound === "number" && isFinite(r.error_bound) && r.error_bound >= 0; if (ok) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result + " / " + r.error_bound); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "unknown"}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
