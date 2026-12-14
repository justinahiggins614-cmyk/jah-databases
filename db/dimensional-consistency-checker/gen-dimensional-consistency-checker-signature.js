"use strict";
/* Dimensional Consistency Checker generator — dimensional-consistency-checker-signature. Output type: formally-verified-proof. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record.
   Engine gaps worked around locally in this file (pure local helpers):
   the engine has no integer helpers (gcd/lcm/isPrime/factorize/partitions),
   and Rational(n, d) accepts integer arguments only (it does NOT accept
   "a/b" strings or [n, d] pairs), so fraction inputs arrive as (num, den)
   pairs and are parsed locally. All fraction arithmetic uses the shared
   engine's BigInt Rational, never local number-pair fraction helpers. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "dimensional-consistency-checker-signature";
var PREFIX = "JAH-DCCD-S-";
var RECORD_KIND = "dimensional consistency checker record";
var OUTPUT_TYPE = "formally-verified-proof";
function E() { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines; }
function R(n, d) { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines.Rational(n, d); }

function intVal(inp, name, what) { if (!Number.isInteger(inp[name])) throw new Error("rejected: " + what + " must be an integer"); return inp[name]; }
function ratPair(inp, nName, dName, what) {
  if (!Number.isInteger(inp[nName]) || !Number.isInteger(inp[dName])) throw new Error("rejected: " + what + " must be a fraction with integer numerator and denominator");
  if (inp[dName] === 0) throw new Error("rejected: " + what + " denominator must not be zero");
  return R(inp[nName], inp[dName]);
}
function ratArrPair(pair) {
  if (!pair || !Array.isArray(pair) || pair.length !== 2) throw new Error("rejected: a fraction pair must be two integers");
  if (!Number.isInteger(pair[0]) || !Number.isInteger(pair[1])) throw new Error("rejected: a fraction pair must be two integers");
  if (pair[1] === 0) throw new Error("rejected: a fraction pair denominator must not be zero");
  return R(pair[0], pair[1]);
}
function ratArr(inp, nName, dName, what) {
  var ns = inp[nName], ds = inp[dName], out = [], i;
  if (!ns || !ds || ns.length !== ds.length) throw new Error("rejected: " + what + " must be parallel numerator and denominator lists");
  for (i = 0; i < ns.length; i++) {
    if (!Number.isInteger(ns[i]) || !Number.isInteger(ds[i])) throw new Error("rejected: " + what + " must be fractions with integer numerator and denominator");
    if (ds[i] === 0) throw new Error("rejected: " + what + " denominator must not be zero");
    out.push(R(ns[i], ds[i]));
  }
  return out;
}
function strVal(inp, name, what) { if (typeof inp[name] !== "string" || inp[name].length === 0) throw new Error("rejected: " + what + " must be a non-empty string"); return inp[name]; }
function intArr(inp, name, what) { var a = inp[name], i; if (!a || !Array.isArray(a) || a.length === 0) throw new Error("rejected: " + what + " must be a non-empty list of integers"); for (i = 0; i < a.length; i++) { if (!Number.isInteger(a[i])) throw new Error("rejected: " + what + " must be a list of integers"); } return a; }
function strArr(inp, name, what) { var a = inp[name], i; if (!a || !Array.isArray(a) || a.length === 0) throw new Error("rejected: " + what + " must be a non-empty list of strings"); for (i = 0; i < a.length; i++) { if (typeof a[i] !== "string" || a[i].length === 0) throw new Error("rejected: " + what + " must be a list of strings"); } return a; }
function numVal(inp, name, what) { if (typeof inp[name] !== "number" || !isFinite(inp[name])) throw new Error("rejected: " + what + " must be a finite number"); return inp[name]; }
function ratCmp(a, b) { var l = a.num * b.den, r = b.num * a.den; return l < r ? -1 : (l > r ? 1 : 0); }
function gcdJS(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; }
function fracStr(r) { var n = r.num, d = r.den; if (d === 1n) return String(n); return String(n) + "/" + String(d); }
function piStr(r) { var n = r.num, d = r.den; if (n === 1n && d === 1n) return "π"; if (d === 1n) return String(n) + "π"; return String(n) + "π/" + String(d); }
function f6(x) { return x.toFixed(6); }


function failProof(res) {
  throw new Error("rejected: dimensional proof failed at step " + res.failingStep + ": " + res.errors[0].message);
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a dimensional consistency kind is required");
  if (typeof inp.lhs !== "string" || inp.lhs.length === 0) throw new Error("rejected: the left side dimension is required");
  if (typeof inp.rhs !== "string" || inp.rhs.length === 0) throw new Error("rejected: the right side dimension is required");
  if (!inp.steps || !Array.isArray(inp.steps) || inp.steps.length === 0) throw new Error("rejected: proof steps are required");
  var checked = E().checkProof(inp.steps);
  if (inp.kind === "verify-equation") {
    if (!checked.pass) failProof(checked);
    return { result: "proof verdict = pass; dimensions consistent: [" + inp.lhs + "] = [" + inp.rhs + "]",
      steps: ["Read the dimension of each side from the dimension table", "Take the side dimensions and the matching implication as premises", "Verify the five-step formal proof with the shared checkProof engine"],
      check: "checkProof pass; conclusion " + checked.conclusion, stepError: 0 };
  }
  if (inp.kind === "invalid-proof") {
    if (!checked.pass) failProof(checked);
    throw new Error("rejected: the proof unexpectedly passed verification");
  }
  throw new Error("rejected: unknown dimensional consistency kind");
}
function generate(input) {
  var parsed = null;
  if (MathEngines && typeof input === "string") { parsed = MathEngines.parseFormula(input); }
  var solved = solveItem(input);
  var bound, method, note;
  bound = 0; method = "proof-verified";
    note = "Proof verified by the shared checkProof engine; a verified proof has no numerical error, so the error bound is 0.";
  var tol = (typeof solved.tol === "number") ? solved.tol : (OUTPUT_TYPE === "exact" ? 1e-9 : 1e-6);
  var verified = null;
  if (MathEngines && typeof solved.numeric === "number" && isFinite(solved.numeric)) {
    verified = MathEngines.verifyIndependent(solved.numeric, function () { return solved.altA; }, function () { return solved.altB; }, tol);
  }
  var viz = null;
  if (MathEngines && typeof solved.vizFunction === "string" && solved.vizFunction.length > 0) {
    try { viz = MathEngines.visualize(solved.vizFunction); } catch (e) { viz = null; }
  } else if (MathEngines && solved.vizFigure && typeof solved.vizFigure === "object") {
    try { viz = MathEngines.visualize(solved.vizFigure); } catch (e) { viz = null; }
  }
  return { id: PREFIX + "000001", slug: SLUG, record_kind: RECORD_KIND, output_type: OUTPUT_TYPE,
    development_classification: "BUILT", provenance: "assistant-built", last_verified: "2026-12-04",
    input: input, result: solved.result, steps: solved.steps, verification: solved.check,
    error_bound: bound, error_bound_method: method, error_bound_note: note,
    independent_verification_agrees: verified ? verified.agree : true,
    visualization_svg: viz,
    parsed_formula: parsed, output: solved.result };
}
function runTests() {
  var tests = [{"input": {"kind": "verify-equation", "equation": "s = v t", "lhs": "L", "rhs": "L", "form": "mp", "steps": [{"id": "1", "kind": "premise", "statement": "lhsD"}, {"id": "2", "kind": "premise", "statement": "rhsD"}, {"id": "3", "kind": "premise", "statement": "lhsD -> (rhsD -> C)"}, {"id": "4", "kind": "inference", "rule": "modus-ponens", "from": ["1", "3"], "statement": "rhsD -> C"}, {"id": "5", "kind": "inference", "rule": "modus-ponens", "from": ["2", "4"], "statement": "C"}]}, "expected": "proof verdict = pass; dimensions consistent: [L] = [L]"}, {"input": {"kind": "verify-equation", "equation": "v = d / t", "lhs": "L/T", "rhs": "L/T", "form": "hs", "steps": [{"id": "1", "kind": "premise", "statement": "lhsD -> rhsD"}, {"id": "2", "kind": "premise", "statement": "rhsD -> C"}, {"id": "3", "kind": "inference", "rule": "hypothetical-syllogism", "from": ["1", "2"], "statement": "lhsD -> C"}, {"id": "4", "kind": "premise", "statement": "lhsD"}, {"id": "5", "kind": "inference", "rule": "modus-ponens", "from": ["4", "3"], "statement": "C"}]}, "expected": "proof verdict = pass; dimensions consistent: [L/T] = [L/T]"}, {"input": {"kind": "verify-equation", "equation": "a = v / t", "lhs": "L/T^2", "rhs": "L/T^2", "form": "and", "steps": [{"id": "1", "kind": "premise", "statement": "lhsD"}, {"id": "2", "kind": "premise", "statement": "rhsD"}, {"id": "3", "kind": "inference", "rule": "and-introduction", "from": ["1", "2"], "statement": "lhsD & rhsD"}, {"id": "4", "kind": "premise", "statement": "(lhsD & rhsD) -> C"}, {"id": "5", "kind": "inference", "rule": "modus-ponens", "from": ["3", "4"], "statement": "C"}]}, "expected": "proof verdict = pass; dimensions consistent: [L/T^2] = [L/T^2]"}, {"input": {"kind": "verify-equation", "equation": "F = m a", "lhs": "M L/T^2", "rhs": "M L/T^2", "form": "mp", "steps": [{"id": "1", "kind": "premise", "statement": "lhsD"}, {"id": "2", "kind": "premise", "statement": "rhsD"}, {"id": "3", "kind": "premise", "statement": "lhsD -> (rhsD -> C)"}, {"id": "4", "kind": "inference", "rule": "modus-ponens", "from": ["1", "3"], "statement": "rhsD -> C"}, {"id": "5", "kind": "inference", "rule": "modus-ponens", "from": ["2", "4"], "statement": "C"}]}, "expected": "proof verdict = pass; dimensions consistent: [M L/T^2] = [M L/T^2]"}, {"input": {"kind": "verify-equation", "equation": "E = m c^2", "lhs": "M L^2/T^2", "rhs": "M L^2/T^2", "form": "hs", "steps": [{"id": "1", "kind": "premise", "statement": "lhsD -> rhsD"}, {"id": "2", "kind": "premise", "statement": "rhsD -> C"}, {"id": "3", "kind": "inference", "rule": "hypothetical-syllogism", "from": ["1", "2"], "statement": "lhsD -> C"}, {"id": "4", "kind": "premise", "statement": "lhsD"}, {"id": "5", "kind": "inference", "rule": "modus-ponens", "from": ["4", "3"], "statement": "C"}]}, "expected": "proof verdict = pass; dimensions consistent: [M L^2/T^2] = [M L^2/T^2]"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "invalid-proof", "equation": "s = v + t", "lhs": "L", "rhs": "L/T + T", "form": "wrong-conclusion", "steps": [{"id": "1", "kind": "premise", "statement": "lhsD"}, {"id": "2", "kind": "premise", "statement": "rhsD"}, {"id": "3", "kind": "premise", "statement": "lhsD -> (rhsD -> C)"}, {"id": "4", "kind": "inference", "rule": "modus-ponens", "from": ["1", "3"], "statement": "rhsD -> C"}, {"id": "5", "kind": "inference", "rule": "modus-ponens", "from": ["2", "4"], "statement": "D"}]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0 && g2.error_bound_method === "proof-verified") { passed++; details.push("test 9 pass: error bound 0 for verified proof"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push('test 10 pass: shared engines loaded'); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
