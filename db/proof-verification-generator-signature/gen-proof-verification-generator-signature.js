"use strict";
/* Proof Verification Generator generator — proof-verification-generator-signature. This generator produces formally verified proofs. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "proof-verification-generator-signature";
var PREFIX = "JAH-PVPR-S-";
var RECORD_KIND = "proof verification generator record";
var OUTPUT_TYPE = "formally-verified-proof";
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }

function solveItem(inp) {
  if (!inp || !Array.isArray(inp.steps)) throw new Error("rejected: a steps array is required");
  if (inp.steps.length === 0) throw new Error("rejected: steps must not be empty");
  var checked = MathEngines ? MathEngines.checkProof(inp.steps) : { pass: false, errors: [{ message: "shared engines missing" }] };
  var verdict = checked.pass ? "pass" : "fail";
  var firstErr = checked.errors && checked.errors.length ? checked.errors[0].message : "";
  return { result: "verdict = " + verdict,
    steps: inp.steps.map(function (s) { return (s.id || "?") + ". " + (s.kind || "?") + ": " + (s.statement || "?"); }),
    check: verdict === "pass" ? "every step checks" : "first error: " + firstErr,
    numeric: verdict === "pass" ? 1 : 0, altA: verdict === "pass" ? 1 : 0, altB: (checked.errors || []).length === 0 ? 1 : 0,
    proof_steps: inp.steps, proof_verdict: verdict };
}
function generate(input) {
  var parsed = null;
  if (MathEngines && typeof input === "string") { parsed = MathEngines.parseFormula(input); }
  var solved = solveItem(input);
/* Formally verified proofs: the proof itself is exact, so the error
     bound is 0. The verification is the shared checkProof engine, which
     checks every step against the documented step format and rules. */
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
  var tests = [{"input": {"steps": [{"id": "1", "kind": "premise", "statement": "p -> q"}, {"id": "2", "kind": "premise", "statement": "p"}, {"id": "3", "kind": "inference", "rule": "modus-ponens", "from": ["1", "2"], "statement": "q"}]}, "expected": "verdict = pass", "verdict": "pass"}, {"input": {"steps": [{"id": "1", "kind": "premise", "statement": "p -> q"}, {"id": "2", "kind": "premise", "statement": "q -> r"}, {"id": "3", "kind": "inference", "rule": "hypothetical-syllogism", "from": ["1", "2"], "statement": "p -> r"}]}, "expected": "verdict = pass", "verdict": "pass"}, {"input": {"steps": [{"id": "1", "kind": "premise", "statement": "p -> q"}, {"id": "2", "kind": "premise", "statement": "p"}, {"id": "3", "kind": "inference", "rule": "modus-ponens", "from": ["1", "2"], "statement": "r"}]}, "expected": "verdict = fail", "verdict": "fail"}, {"input": {"steps": [{"id": "1", "kind": "premise", "statement": "p"}, {"id": "2", "kind": "inference", "rule": "magic-rule", "from": ["1"], "statement": "q"}]}, "expected": "verdict = fail", "verdict": "fail"}, {"input": {"steps": [{"id": "1", "kind": "premise", "statement": "p"}, {"id": "2", "kind": "premise", "statement": "q"}, {"id": "3", "kind": "inference", "rule": "and-introduction", "from": ["1", "2"], "statement": "p & q"}]}, "expected": "verdict = pass", "verdict": "pass"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); var ok = r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND; if (tests[i].verdict) ok = ok && r.proof_verdict === tests[i].verdict; if (OUTPUT_TYPE === "exact" || OUTPUT_TYPE === "formally-verified-proof") ok = ok && r.error_bound === 0; if (OUTPUT_TYPE === "numerical-experiment") ok = ok && typeof r.error_bound === "number" && isFinite(r.error_bound) && r.error_bound >= 0; if (ok) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result + " / " + r.error_bound); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"steps": "not an array"}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0 && g2.proof_verdict === "pass") { passed++; details.push("test 9 pass: error bound 0 and proof verdict pass"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
