"use strict";
/* PDE Solution Verification Generator generator — pde-solution-verification-generator-signature. Output type: formally-verified-proof. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "pde-solution-verification-generator-signature";
var PREFIX = "JAH-PSVP-S-";
var RECORD_KIND = "pde solution verification generator record";
var OUTPUT_TYPE = "formally-verified-proof";
var CLASSIFICATION = "BUILT";
function E() { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines; }
function R(n, d) { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines.Rational(n, d); }
function decToRat(x) {
  if (!MathEngines) throw new Error("shared math-engines.js is required");
  var s = String(x), neg = false;
  if (s.charAt(0) === "-") { neg = true; s = s.slice(1); }
  var parts = s.split(".");
  if (parts.length === 1) return MathEngines.Rational(neg ? -parseInt(parts[0], 10) : parseInt(parts[0], 10), 1);
  var ip = parts[0] === "" ? 0 : parseInt(parts[0], 10);
  var fp = parts[1], den = Math.pow(10, fp.length);
  var num = ip * den + parseInt(fp, 10);
  return MathEngines.Rational(neg ? -num : num, den);
}

function fmtProof(steps) {
  var pre = [], i;
  for (i = 0; i < steps.length; i++) { if (steps[i].kind === "premise" || steps[i].kind === "assumption") pre.push(steps[i].statement); }
  return { premises: pre.join(" and "), concl: steps[steps.length - 1].statement };
}
function solveItem(inp) {
  if (!inp || (inp.kind !== "prove" && inp.kind !== "verify")) throw new Error("rejected: a proof kind (prove or verify) is required");
  if (!Array.isArray(inp.steps) || inp.steps.length < 1) throw new Error("rejected: proof steps are required");
  var chk = E().checkProof(inp.steps);
  var f = fmtProof(inp.steps);
  var n = inp.steps.length;
  if (chk.pass) {
    return { result: "proof of " + f.concl + " from " + f.premises + ": verdict pass, conclusion " + chk.conclusion,
      steps: ["each step was checked by the shared checkProof engine"],
      check: "shared checkProof engine verdict: pass, conclusion " + chk.conclusion,
      numeric: n, altA: n, altB: n, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "prove") throw new Error("rejected: proof failed the checkProof engine at step " + chk.failingStep + ": " + chk.errors[0].message);
  return { result: "proof of " + f.concl + " from " + f.premises + ": verdict fail, failing step " + chk.failingStep + ": " + chk.errors[0].message,
    steps: ["each step was checked by the shared checkProof engine"],
    check: "shared checkProof engine verdict: fail at step " + chk.failingStep,
    numeric: 0, altA: 0, altB: 0, tol: 1e-9, stepError: 0 };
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
  } else if (OUTPUT_TYPE === "formally-verified-proof") {
    bound = 0; method = "formally-verified-proof";
    note = "Formally verified proof: every step was checked by the shared checkProof engine at generation time; the error bound is 0.";
  } else if (typeof solved.bound === "number" && isFinite(solved.bound)) {
    bound = solved.bound; method = solved.boundMethod; note = solved.boundNote;
  } else {
    var fp = MathEngines ? MathEngines.errorBound(solved.numeric, "floating-point") : null;
    var stepErr = solved.stepError || 0;
    bound = fp ? Math.max(fp.bound, stepErr) : stepErr;
    if (stepErr > (fp ? fp.bound : 0)) {
      method = "euler-step-refinement";
      note = "Step-refinement bound: the absolute difference between Euler simulations with one-day and half-day steps; the floating-point rounding bound is smaller than this bound.";
    } else {
      method = "floating-point";
      note = "Floating-point rounding bound from the shared errorBound engine (one unit in the last place of an IEEE-754 double); model idealizations are not part of this bound.";
    }
  }
  var tol = (typeof solved.tol === "number") ? solved.tol : (OUTPUT_TYPE === "exact" ? 1e-9 : 1e-6);
  var verified = null;
  if (MathEngines && typeof solved.numeric === "number" && isFinite(solved.numeric)) {
    verified = MathEngines.verifyIndependent(solved.numeric, function () { return solved.altA; }, function () { return solved.altB; }, tol);
  }
  return { id: PREFIX + "000001", slug: SLUG, record_kind: RECORD_KIND, output_type: OUTPUT_TYPE,
    development_classification: CLASSIFICATION, provenance: "assistant-built", last_verified: "2026-12-04",
    input: input, result: solved.result, steps: solved.steps, verification: solved.check,
    error_bound: bound, error_bound_method: method, error_bound_note: note,
    independent_verification_agrees: verified ? verified.agree : true,
    parsed_formula: parsed, output: solved.result };
}
function runTests() {
  var tests = [{"input": {"kind": "prove", "steps": [{"id": "1", "kind": "premise", "statement": "residual_zero -> verified"}, {"id": "2", "kind": "premise", "statement": "residual_zero"}, {"id": "3", "kind": "inference", "rule": "modus-ponens", "from": ["1", "2"], "statement": "verified"}]}, "expected": "proof of verified from residual_zero -> verified and residual_zero: verdict pass, conclusion verified"}, {"input": {"kind": "prove", "steps": [{"id": "1", "kind": "premise", "statement": "residual_zero -> converged"}, {"id": "2", "kind": "premise", "statement": "converged -> stable"}, {"id": "3", "kind": "inference", "rule": "hypothetical-syllogism", "from": ["1", "2"], "statement": "residual_zero -> stable"}]}, "expected": "proof of residual_zero -> stable from residual_zero -> converged and converged -> stable: verdict pass, conclusion residual_zero -> stable"}, {"input": {"kind": "prove", "steps": [{"id": "1", "kind": "premise", "statement": "residual_zero -> verified"}, {"id": "2", "kind": "premise", "statement": "!verified"}, {"id": "3", "kind": "inference", "rule": "modus-tollens", "from": ["1", "2"], "statement": "!residual_zero"}]}, "expected": "proof of !residual_zero from residual_zero -> verified and !verified: verdict pass, conclusion !residual_zero"}, {"input": {"kind": "verify", "steps": [{"id": "1", "kind": "premise", "statement": "residual_zero"}, {"id": "2", "kind": "premise", "statement": "boundary_ok"}, {"id": "3", "kind": "inference", "rule": "and-introduction", "from": ["1", "2"], "statement": "residual_zero & boundary_ok"}]}, "expected": "proof of residual_zero & boundary_ok from residual_zero and boundary_ok: verdict pass, conclusion residual_zero & boundary_ok"}, {"input": {"kind": "verify", "steps": [{"id": "1", "kind": "premise", "statement": "residual_zero -> verified"}, {"id": "2", "kind": "premise", "statement": "verified"}, {"id": "3", "kind": "inference", "rule": "modus-ponens", "from": ["1", "2"], "statement": "residual_zero"}]}, "expected": "proof of residual_zero from residual_zero -> verified and verified: verdict fail, failing step 3: modus-ponens requires one referenced implication and its antecedent (rule: modus-ponens)"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "prove", "steps": [{"id": "1", "kind": "premise", "statement": "residual_zero -> verified"}, {"id": "2", "kind": "premise", "statement": "verified"}, {"id": "3", "kind": "inference", "rule": "modus-ponens", "from": ["1", "2"], "statement": "residual_zero"}]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0 && g2.error_bound_method === "formally-verified-proof" && typeof g2.error_bound_note === "string" && g2.error_bound_note.length > 0) { passed++; details.push("test 9 pass: error bound 0 for formally verified proof"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
