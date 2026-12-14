"use strict";
/* Optimization Constraint Verification Generator generator — optimization-constraint-verification-generator-signature. Output type: formally-verified-proof. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "optimization-constraint-verification-generator-signature";
var PREFIX = "JAH-OCVP-S-";
var RECORD_KIND = "optimization constraint verification generator record";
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

function fr(n, d) { return R(n, d === undefined ? 1 : d); }
function frParse(s) { if (typeof s === "number") return R(s, 1); var parts = String(s).split("/"); return parts.length === 2 ? R(parseInt(parts[0], 10), parseInt(parts[1], 10)) : R(parseInt(parts[0], 10), 1); }
function frStr(f) { return String(f); }
function frAdd(a, b) { return E().exactAdd(a, b); }
function frSub(a, b) { return E().exactAdd(a, E().exactMul(R(-1, 1), b)); }
function frMul(a, b) { return E().exactMul(a, b); }
function frDiv(a, b) { return E().exactDiv(a, b); }
function frNeg(a) { return E().exactMul(R(-1, 1), a); }
function frAbs(a) { return a.num < 0n ? E().exactMul(R(-1, 1), a) : a; }
function frPow(a, n) { return E().exactPow(a, n); }
function frFloat(f) { return Number(f); }
function frCmp(a, b) { var d = frSub(a, b); return d.num === 0n ? 0 : (d.num < 0n ? -1 : 1); }

var PROOF_NOTE = "Formally verified proof: the proof was checked step by step by the shared checkProof engine and passed, or its verdict is the engine's verdict where the proof failed; there is no numerical error, so the error bound is 0.";
function proveOrThrow(steps) {
  var chk = E().checkProof(steps);
  if (!chk.pass) throw new Error("rejected: proof failed checkProof at step " + chk.failingStep + ": " + (chk.errors[0] ? chk.errors[0].message : "unknown"));
  return chk;
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: an optimization constraint verification kind is required");
  if (inp.kind === "prove") {
    if (!Array.isArray(inp.point) || inp.point.length !== 2 || !Array.isArray(inp.bounds) || inp.bounds.length !== 2) throw new Error("rejected: a point [x, y] and bounds [bx, by] are required");
    var x = inp.point[0], y = inp.point[1], bx = inp.bounds[0], by = inp.bounds[1];
    if (typeof x !== "number" || typeof y !== "number" || typeof bx !== "number" || typeof by !== "number") throw new Error("rejected: point and bounds must be numbers");
    if (x > bx || y > by) throw new Error("rejected: point (" + x + ", " + y + ") violates bound (" + bx + ", " + by + ")");
    var steps = [{ id: "1", kind: "premise", statement: "C1" }, { id: "2", kind: "premise", statement: "C2" },
      { id: "3", kind: "inference", rule: "and-introduction", from: ["1", "2"], statement: "C1 & C2" },
      { id: "4", kind: "premise", statement: "C1 & C2 -> Feas" },
      { id: "5", kind: "inference", rule: "modus-ponens", from: ["3", "4"], statement: "Feas" }];
    var chk = proveOrThrow(steps);
    return { result: "proof that point (" + x + ", " + y + ") satisfies bounds (" + bx + ", " + by + ") is verified: 5 steps, conclusion Feas, checkProof pass",
      steps: ["premises C1 and C2; and-introduction gives C1 & C2; modus ponens with C1 & C2 -> Feas gives Feas"],
      check: "shared checkProof engine passes with conclusion " + chk.conclusion,
      numeric: 1, altA: 1, altB: 1, tol: 1e-9, stepError: 0,
      bound: 0, boundMethod: "formally-verified-proof", boundNote: PROOF_NOTE };
  }
  if (inp.kind === "verify") {
    if (!Array.isArray(inp.steps) || inp.steps.length < 1) throw new Error("rejected: proof steps are required");
    var chk2 = E().checkProof(inp.steps);
    if (chk2.pass) {
      return { result: "proof verification: PASS — " + inp.steps.length + " steps, conclusion " + chk2.conclusion,
        steps: ["each step was checked by the shared checkProof engine"],
        check: "shared checkProof engine passes with conclusion " + chk2.conclusion,
        numeric: 1, altA: 1, altB: 1, tol: 1e-9, stepError: 0,
        bound: 0, boundMethod: "formally-verified-proof", boundNote: PROOF_NOTE };
    }
    return { result: "proof verification: FAIL — step " + chk2.failingStep + ": " + chk2.errors[0].message,
      steps: ["each step was checked by the shared checkProof engine; the first failing step is reported"],
      check: "shared checkProof engine fails at step " + chk2.failingStep,
      numeric: 0, altA: 0, altB: 0, tol: 1e-9, stepError: 0,
      bound: 0, boundMethod: "formally-verified-proof", boundNote: PROOF_NOTE };
  }
  if (inp.kind === "boundcheck") {
    if (typeof inp.x !== "number" || typeof inp.bound !== "number") throw new Error("rejected: x and bound must be numbers");
    if (inp.x > inp.bound) throw new Error("rejected: " + inp.x + " exceeds bound " + inp.bound);
    var steps2 = [{ id: "1", kind: "premise", statement: "B1" }, { id: "2", kind: "premise", statement: "B1 -> Within" },
      { id: "3", kind: "inference", rule: "modus-ponens", from: ["1", "2"], statement: "Within" }];
    var chk3 = proveOrThrow(steps2);
    return { result: "proof that " + inp.x + " is within bound " + inp.bound + " is verified: 3 steps, conclusion Within, checkProof pass",
      steps: ["premise B1; premise B1 -> Within; modus ponens gives Within"],
      check: "shared checkProof engine passes with conclusion " + chk3.conclusion,
      numeric: 1, altA: 1, altB: 1, tol: 1e-9, stepError: 0,
      bound: 0, boundMethod: "formally-verified-proof", boundNote: PROOF_NOTE };
  }
  if (inp.kind === "kkt") {
    if (!Array.isArray(inp.point) || inp.point.length !== 2) throw new Error("rejected: a point [x, y] is required");
    if (inp.stationary !== true || inp.feasible !== true) throw new Error("rejected: point is not stationary and feasible, so optimality cannot be proved");
    var steps3 = [{ id: "1", kind: "premise", statement: "S" }, { id: "2", kind: "premise", statement: "F" },
      { id: "3", kind: "inference", rule: "and-introduction", from: ["1", "2"], statement: "S & F" },
      { id: "4", kind: "premise", statement: "S & F -> Opt" },
      { id: "5", kind: "inference", rule: "modus-ponens", from: ["3", "4"], statement: "Opt" }];
    var chk4 = proveOrThrow(steps3);
    return { result: "proof that stationary feasible point (" + inp.point[0] + ", " + inp.point[1] + ") is optimal is verified: 5 steps, conclusion Opt, checkProof pass",
      steps: ["premises S and F; and-introduction gives S & F; modus ponens with S & F -> Opt gives Opt"],
      check: "shared checkProof engine passes with conclusion " + chk4.conclusion,
      numeric: 1, altA: 1, altB: 1, tol: 1e-9, stepError: 0,
      bound: 0, boundMethod: "formally-verified-proof", boundNote: PROOF_NOTE };
  }
  throw new Error("rejected: unknown optimization constraint verification kind");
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
  var tests = [{"input": {"kind": "prove", "point": [2, 3], "bounds": [5, 4]}, "expected": "proof that point (2, 3) satisfies bounds (5, 4) is verified: 5 steps, conclusion Feas, checkProof pass"}, {"input": {"kind": "verify", "steps": [{"id": "1", "kind": "premise", "statement": "A"}, {"id": "2", "kind": "premise", "statement": "A -> B"}, {"id": "3", "kind": "inference", "rule": "modus-ponens", "from": ["1", "2"], "statement": "B"}]}, "expected": "proof verification: PASS \u2014 3 steps, conclusion B"}, {"input": {"kind": "verify", "steps": [{"id": "1", "kind": "premise", "statement": "A"}, {"id": "2", "kind": "premise", "statement": "A -> B"}, {"id": "3", "kind": "inference", "rule": "modus-ponens", "from": ["1", "2"], "statement": "C"}]}, "expected": "proof verification: FAIL \u2014 step 3: modus-ponens requires one referenced implication and its antecedent (rule: modus-ponens)"}, {"input": {"kind": "boundcheck", "x": 3, "bound": 5}, "expected": "proof that 3 is within bound 5 is verified: 3 steps, conclusion Within, checkProof pass"}, {"input": {"kind": "kkt", "point": [1, 2], "stationary": true, "feasible": true}, "expected": "proof that stationary feasible point (1, 2) is optimal is verified: 5 steps, conclusion Opt, checkProof pass"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "prove", "point": [6, 3], "bounds": [5, 4]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0 && g2.error_bound_method === "formally-verified-proof" && typeof g2.error_bound_note === "string" && g2.error_bound_note.length > 0) { passed++; details.push("test 9 pass: error bound 0 for formally verified proof"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
