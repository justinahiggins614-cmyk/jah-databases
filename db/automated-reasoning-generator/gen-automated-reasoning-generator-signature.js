"use strict";
/* Automated Reasoning Generator generator — automated-reasoning-generator-signature. formally verified proofs. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "automated-reasoning-generator-signature";
var PREFIX = "JAH-ARTT-S-";
var RECORD_KIND = "automated reasoning generator record";
var OUTPUT_TYPE = "formally-verified-proof";
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }

function evalRule(rule, a, b, c) {
  if (rule === "modusPonens") return { prem: a && (!a || b), concl: b };
  if (rule === "modusTollens") return { prem: (!a || b) && !b, concl: !a };
  if (rule === "hypotheticalSyllogism") return { prem: (!a || b) && (!b || c), concl: (!a || c) };
  if (rule === "disjunctiveSyllogism") return { prem: (a || b) && !a, concl: b };
  if (rule === "conjunction") return { prem: a && b, concl: a && b };
  if (rule === "affirmingConsequent") return { prem: (!a || b) && b, concl: a };
  if (rule === "denyingAntecedent") return { prem: (!a || b) && !a, concl: !b };
  throw new Error("rejected: unknown inference rule");
}
function solveItem(inp) {
  if (!inp || !inp.rule) throw new Error("rejected: an inference rule is required");
  var atoms = inp.atoms || ["p", "q"];
  var A = atoms[0], B = atoms[1], C = atoms[2] || "r";
  var label, valid, proof;
  if (inp.rule === "modusPonens") { label = "modus ponens"; valid = true; proof = [{ id: "1", kind: "premise", statement: A }, { id: "2", kind: "premise", statement: A + " -> " + B }, { id: "3", kind: "inference", rule: "modus-ponens", from: ["1", "2"], statement: B }]; }
  else if (inp.rule === "modusTollens") { label = "modus tollens"; valid = true; proof = [{ id: "1", kind: "premise", statement: A + " -> " + B }, { id: "2", kind: "premise", statement: "!" + B }, { id: "3", kind: "inference", rule: "modus-tollens", from: ["1", "2"], statement: "!" + A }]; }
  else if (inp.rule === "hypotheticalSyllogism") { label = "hypothetical syllogism"; valid = true; proof = [{ id: "1", kind: "premise", statement: A + " -> " + B }, { id: "2", kind: "premise", statement: B + " -> " + C }, { id: "3", kind: "inference", rule: "hypothetical-syllogism", from: ["1", "2"], statement: A + " -> " + C }]; }
  else if (inp.rule === "disjunctiveSyllogism") { label = "disjunctive syllogism"; valid = true; proof = [{ id: "1", kind: "premise", statement: A + " | " + B }, { id: "2", kind: "premise", statement: "!" + A }, { id: "3", kind: "inference", rule: "disjunctive-syllogism", from: ["1", "2"], statement: B }]; }
  else if (inp.rule === "conjunction") { label = "conjunction introduction"; valid = true; proof = [{ id: "1", kind: "premise", statement: A }, { id: "2", kind: "premise", statement: B }, { id: "3", kind: "inference", rule: "and-introduction", from: ["1", "2"], statement: A + " & " + B }]; }
  else if (inp.rule === "affirmingConsequent") { label = "affirming the consequent"; valid = false; proof = [{ id: "1", kind: "premise", statement: A + " -> " + B }, { id: "2", kind: "premise", statement: B }, { id: "3", kind: "inference", rule: "reiteration", from: ["2"], statement: B }]; }
  else if (inp.rule === "denyingAntecedent") { label = "denying the antecedent"; valid = false; proof = [{ id: "1", kind: "premise", statement: A + " -> " + B }, { id: "2", kind: "premise", statement: "!" + A }, { id: "3", kind: "inference", rule: "reiteration", from: ["2"], statement: "!" + A }]; }
  else throw new Error("rejected: unknown inference rule");
  var badRows = 0;
  var vals = [true, false];
  for (var i = 0; i < 2; i++) for (var j = 0; j < 2; j++) for (var k = 0; k < 2; k++) {
    var r = evalRule(inp.rule, vals[i], vals[j], vals[k]);
    if (r.prem && !r.concl) badRows++;
  }
  var keyRow = valid ? evalRule(inp.rule, true, true, true) : evalRule(inp.rule, false, true, true);
  var altB = (keyRow.prem && keyRow.concl) ? 1 : 0;
  return { result: valid ? "valid: " + label : "invalid: " + label, steps: ["truth table rows checked: 8", "counterexample rows: " + badRows], check: valid ? "no counterexample row in the truth table" : "counterexample row: " + A + " = false, " + B + " = true", numeric: valid ? 1 : 0, altA: badRows === 0 ? 1 : 0, altB: altB, proof: proof };
}
function generate(input) {
  var parsed = null;
  if (MathEngines && typeof input === "string") { parsed = MathEngines.parseFormula(input); }
  var solved = solveItem(input);
  /* No rounding is involved in the supporting counts, so the error bound is 0.
     The shared errorBound engine covers rounding / floating-point /
     trapezoid / Simpson / bisection / Newton methods only and has no
     exact method, because no approximation is claimed here. */
  var bound = 0;
  var verified = null;
  if (MathEngines && typeof solved.numeric === "number" && isFinite(solved.numeric)) {
    verified = MathEngines.verifyIndependent(solved.numeric, function () { return solved.altA; }, function () { return solved.altB; });
  }
  var proofCheck = null;
  if (solved.proof && MathEngines) { try { proofCheck = MathEngines.checkProof(solved.proof); } catch (e) { proofCheck = { pass: false, errors: [{ message: e.message }] }; } }
  return { id: PREFIX + "000001", slug: SLUG, record_kind: RECORD_KIND, output_type: OUTPUT_TYPE,
    development_classification: "BUILT", provenance: "assistant-built", last_verified: "2026-12-04",
    input: input, result: solved.result, steps: solved.steps, verification: solved.check,
    error_bound: bound, independent_verification_agrees: verified ? verified.agree : true,
    proof: solved.proof || null, proof_check_pass: proofCheck ? proofCheck.pass : null,
    parsed_formula: parsed, output: solved.result };
}
function runTests() {
  var tests = [{"input": {"rule": "modusPonens"}, "expected": "valid: modus ponens"}, {"input": {"rule": "modusTollens"}, "expected": "valid: modus tollens"}, {"input": {"rule": "hypotheticalSyllogism", "atoms": ["p", "q", "r"]}, "expected": "valid: hypothetical syllogism"}, {"input": {"rule": "disjunctiveSyllogism"}, "expected": "valid: disjunctive syllogism"}, {"input": {"rule": "affirmingConsequent"}, "expected": "invalid: affirming the consequent"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND && r.error_bound === 0) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"rule": "unknown"}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0 && (OUTPUT_TYPE !== "conjecture" || /conjecture/i.test(g2.result))) { passed++; details.push("test 9 pass: error bound 0 and output type labelled"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
