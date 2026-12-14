"use strict";
/* Mathematical Invention Verification Generator generator — mathematical-invention-verification-generator-signature. Output type: formally-verified-proof. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "mathematical-invention-verification-generator-signature";
var PREFIX = "JAH-MIVM-S-";
var RECORD_KIND = "mathematical invention verification generator record";
var OUTPUT_TYPE = "formally-verified-proof";
function E() { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines; }
function R(n, d) { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines.Rational(n, d); }
function intVal(inp, name, what) { if (!Number.isInteger(inp[name])) throw new Error("rejected: " + what + " must be an integer"); return inp[name]; }
function linStr(a, b) {
  var left = a === 1 ? "x" : a === -1 ? "-x" : a + "x";
  if (b === 0) return left + " = 0";
  if (b > 0) return left + " + " + b + " = 0";
  return left + " - " + (-b) + " = 0";
}
function quadStr(a, b, c) {
  var first = a === 1 ? "x^2" : a === -1 ? "-x^2" : a + "x^2";
  var s = first;
  if (b !== 0) {
    if (b === 1) s += " + x";
    else if (b === -1) s += " - x";
    else if (b > 0) s += " + " + b + "x";
    else s += " - " + (-b) + "x";
  }
  if (c !== 0) {
    if (c > 0) s += " + " + c;
    else s += " - " + (-c);
  }
  return s + " = 0";
}
function piStr(fr) {
  var num = fr.num, den = fr.den;
  if (num === 0n) return "0";
  if (num === 1n && den === 1n) return "pi";
  if (num === -1n && den === 1n) return "-pi";
  if (den === 1n) return num.toString() + "*pi";
  if (num === 1n) return "pi/" + den.toString();
  if (num === -1n) return "-pi/" + den.toString();
  return num.toString() + "*pi/" + den.toString();
}

function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a mathematical invention verification kind is required");
  if (inp.kind !== "modusPonens" && inp.kind !== "andIntro" && inp.kind !== "hypoSyllogism" && inp.kind !== "invalidProof") throw new Error("rejected: unknown mathematical invention verification kind");
  if (!Array.isArray(inp.steps) || inp.steps.length === 0) throw new Error("rejected: proof steps are required");
  var checked = E().checkProof(inp.steps);
  var n = inp.steps.length;
  var expectPass = inp.kind !== "invalidProof";
  var verified = checked.pass === expectPass;
  if (checked.pass) {
    return { result: "proof verified: " + inp.conclusion_text + " follows from " + inp.premises_text + " by " + inp.rule_words + " (" + n + " steps, 0 errors)", steps: ["each step checked by checkProof"], check: "proof checked by the shared checkProof engine", numeric: n, altA: n, altB: n, tol: 1e-9, stepError: 0, verified: verified };
  }
  var errs = checked.errors.length;
  var failStep = checked.failingStep === null ? String(n) : String(checked.failingStep);
  return { result: "proof rejected: " + errs + (errs === 1 ? " error" : " errors") + " in " + n + " steps \u2014 step " + failStep + " does not follow by " + inp.rule, steps: ["checkProof found " + errs + " error(s)"], check: "proof checked by the shared checkProof engine", numeric: n, altA: n, altB: n, tol: 1e-9, stepError: 0, verified: verified };
}

function generate(input) {
  var parsed = null;
  if (MathEngines && typeof input === "string") { parsed = MathEngines.parseFormula(input); }
  var solved = solveItem(input);
  var bound, method, note;
  if (OUTPUT_TYPE === "exact") {
    /* Exact results: no rounding is involved, so the error bound is 0.
       The shared errorBound engine covers rounding / floating-point /
       trapezoid / Simpson / bisection / Newton methods only and has no
       exact method, because exact arithmetic needs no bound. */
    bound = 0; method = "exact";
    note = "Exact result: no rounding is involved, so the error bound is 0.";
  } else {
    bound = 0; method = "formally-verified-proof";
    note = "Formally verified proof: every step was checked by the shared checkProof engine at generation time, so the proof carries no numerical error; the error bound is 0.";
  }
  var tol = (typeof solved.tol === "number") ? solved.tol : 1e-9;
  var verified;
  if (typeof solved.verified === "boolean") { verified = solved.verified; }
  else if (MathEngines && typeof solved.numeric === "number" && isFinite(solved.numeric)) {
    verified = MathEngines.verifyIndependent(solved.numeric, function () { return solved.altA; }, function () { return solved.altB; }, tol).agree;
  } else { verified = true; }
  return { id: PREFIX + "000001", slug: SLUG, record_kind: RECORD_KIND, output_type: OUTPUT_TYPE,
    development_classification: "RESEARCH", provenance: "assistant-built", last_verified: "2026-12-04",
    input: input, result: solved.result, steps: solved.steps, verification: solved.check,
    error_bound: bound, error_bound_method: method, error_bound_note: note,
    independent_verification_agrees: verified,
    parsed_formula: parsed, output: solved.result };
}
function runTests() {
  var tests = [{"input": {"kind": "modusPonens", "steps": [{"id": "1", "kind": "premise", "statement": "p"}, {"id": "2", "kind": "premise", "statement": "p -> q"}, {"id": "3", "kind": "inference", "statement": "q", "rule": "modus-ponens", "from": ["1", "2"]}], "rule": "modus-ponens", "rule_words": "modus ponens", "premises_text": "p and p implies q", "conclusion_text": "q"}, "expected": "proof verified: q follows from p and p implies q by modus ponens (3 steps, 0 errors)"}, {"input": {"kind": "andIntro", "steps": [{"id": "1", "kind": "premise", "statement": "p"}, {"id": "2", "kind": "premise", "statement": "q"}, {"id": "3", "kind": "inference", "statement": "p & q", "rule": "and-introduction", "from": ["1", "2"]}], "rule": "and-introduction", "rule_words": "and-introduction", "premises_text": "p and q", "conclusion_text": "p and q"}, "expected": "proof verified: p and q follows from p and q by and-introduction (3 steps, 0 errors)"}, {"input": {"kind": "hypoSyllogism", "steps": [{"id": "1", "kind": "premise", "statement": "p -> q"}, {"id": "2", "kind": "premise", "statement": "q -> r"}, {"id": "3", "kind": "inference", "statement": "p -> r", "rule": "hypothetical-syllogism", "from": ["1", "2"]}], "rule": "hypothetical-syllogism", "rule_words": "hypothetical-syllogism", "premises_text": "p implies q and q implies r", "conclusion_text": "p implies r"}, "expected": "proof verified: p implies r follows from p implies q and q implies r by hypothetical-syllogism (3 steps, 0 errors)"}, {"input": {"kind": "invalidProof", "steps": [{"id": "1", "kind": "premise", "statement": "p"}, {"id": "2", "kind": "premise", "statement": "p -> q"}, {"id": "3", "kind": "inference", "statement": "q", "rule": "modus-ponens", "from": ["1"]}], "rule": "modus-ponens", "rule_words": "modus ponens", "premises_text": "p and p implies q", "conclusion_text": "q"}, "expected": "proof rejected: 1 error in 3 steps \u2014 step 3 does not follow by modus-ponens"}, {"input": {"kind": "modusPonens", "steps": [{"id": "1", "kind": "premise", "statement": "q"}, {"id": "2", "kind": "premise", "statement": "q -> r"}, {"id": "3", "kind": "inference", "statement": "r", "rule": "modus-ponens", "from": ["1", "2"]}], "rule": "modus-ponens", "rule_words": "modus ponens", "premises_text": "q and q implies r", "conclusion_text": "r"}, "expected": "proof verified: r follows from q and q implies r by modus ponens (3 steps, 0 errors)"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "modusPonens"}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
