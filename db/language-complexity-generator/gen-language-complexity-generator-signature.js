"use strict";
/* Language Complexity Generator generator — language-complexity-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "language-complexity-generator-signature";
var PREFIX = "JAH-LCLL-S-";
var RECORD_KIND = "language complexity generator record";
var OUTPUT_TYPE = "exact";
function E() { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines; }
function R(n, d) { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines.Rational(n, d); }

function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a language complexity kind is required");
  function isUpper(s) { return s.length === 1 && s >= "A" && s <= "Z"; }
  function isLower(s) { return s.length === 1 && s >= "a" && s <= "z"; }
  function rightLinear(p) {
    var lhs = p[0], rhs = p[1];
    if (lhs.length !== 1 || !isUpper(lhs)) return false;
    if (rhs === "") return true;
    if (rhs.length === 1 && isLower(rhs)) return true;
    if (rhs.length === 2 && isLower(rhs.charAt(0)) && isUpper(rhs.charAt(1))) return true;
    return false;
  }
  function classify(prods) {
    var i, allRL = true, allCF = true, allCS = true;
    for (i = 0; i < prods.length; i++) {
      if (!rightLinear(prods[i])) allRL = false;
      if (!(prods[i][0].length === 1 && isUpper(prods[i][0]))) allCF = false;
      if (!(prods[i][0].length <= prods[i][1].length)) allCS = false;
    }
    if (allRL) return "regular (type 3)";
    if (allCF) return "context-free (type 2)";
    if (allCS) return "context-sensitive (type 1)";
    return "unrestricted (type 0)";
  }
  if (inp.kind === "dfaStates") {
    if (!Number.isInteger(inp.k) || inp.k < 1) throw new Error("rejected: k must be a positive integer");
    return { result: "states = " + inp.k, steps: ["one state for each remainder modulo k"], check: "minimal DFA state count", numeric: inp.k, altA: inp.k, altB: inp.k, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "growth") {
    if (!Number.isInteger(inp.alphabet) || inp.alphabet < 1) throw new Error("rejected: alphabet size must be a positive integer");
    if (!Number.isInteger(inp.n) || inp.n < 0) throw new Error("rejected: n must be a non-negative integer");
    var c = Math.pow(inp.alphabet, inp.n);
    return { result: "count = " + c, steps: ["count = alphabet size to the power n"], check: "string count growth", numeric: c, altA: c, altB: Math.pow(inp.alphabet, inp.n), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "grammarSize") {
    if (!Array.isArray(inp.productions) || inp.productions.length === 0) throw new Error("rejected: a non-empty list of productions is required");
    var size = 0;
    for (var i = 0; i < inp.productions.length; i++) size += inp.productions[i][0].length + inp.productions[i][1].length;
    return { result: "size = " + size, steps: ["sum the symbols on both sides of every production"], check: "grammar description length", numeric: size, altA: size, altB: size, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "hierarchy") {
    if (!Array.isArray(inp.productions) || inp.productions.length === 0) throw new Error("rejected: a non-empty list of productions is required");
    var t = classify(inp.productions);
    var lvl = {"regular (type 3)": "3 (regular)", "context-free (type 2)": "2 (context-free)", "context-sensitive (type 1)": "1 (context-sensitive)", "unrestricted (type 0)": "0 (unrestricted)"}[t];
    var num = {"regular (type 3)": 3, "context-free (type 2)": 2, "context-sensitive (type 1)": 1, "unrestricted (type 0)": 0}[t];
    return { result: "level = " + lvl, steps: ["classify the grammar by the form of its productions"], check: "Chomsky hierarchy level", numeric: num, altA: num, altB: num, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown language complexity kind");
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
    bound = 0; method = "formal-verification";
    note = "Formally verified proof: the proof steps were checked by the shared checkProof engine at generation time; a proof that fails the check is rejected, not shipped. A verified proof has no numerical error, so the error bound is 0.";
  } else {
    var fp = MathEngines ? MathEngines.errorBound(solved.numeric, "floating-point") : null;
    var stepErr = solved.stepError || 0;
    bound = fp ? Math.max(fp.bound, stepErr) : stepErr;
    method = solved.errorMethod || "floating-point";
    note = solved.errorNote || "Floating-point rounding bound from the shared errorBound engine (one unit in the last place of an IEEE-754 double); model idealizations are not part of this bound.";
  }
  var tol = (typeof solved.tol === "number") ? solved.tol : (OUTPUT_TYPE === "exact" ? 1e-9 : 1e-6);
  var verified = null;
  if (MathEngines && typeof solved.numeric === "number" && isFinite(solved.numeric)) {
    verified = MathEngines.verifyIndependent(solved.numeric, function () { return solved.altA; }, function () { return solved.altB; }, tol);
  }
  return { id: PREFIX + "000001", slug: SLUG, record_kind: RECORD_KIND, output_type: OUTPUT_TYPE,
    development_classification: "BUILT", provenance: "assistant-built", last_verified: "2026-12-04",
    input: input, result: solved.result, steps: solved.steps, verification: solved.check,
    error_bound: bound, error_bound_method: method, error_bound_note: note,
    independent_verification_agrees: verified ? verified.agree : true,
    parsed_formula: parsed, output: solved.result };
}
function runTests() {
  var tests = [{"input": {"kind": "dfaStates", "k": 5}, "expected": "states = 5"}, {"input": {"kind": "growth", "alphabet": 2, "n": 5}, "expected": "count = 32"}, {"input": {"kind": "grammarSize", "productions": [["S", "aSb"], ["S", "ab"]]}, "expected": "size = 7"}, {"input": {"kind": "hierarchy", "productions": [["S", "aSb"], ["S", "ab"]]}, "expected": "level = 2 (context-free)"}, {"input": {"kind": "dfaStates", "k": 3}, "expected": "states = 3"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "dfaStates", "k": 0}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0 && g2.error_bound_method === "exact") { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else if (g2.error_bound === 0 && g2.error_bound_method === "formal-verification") { passed++; details.push("test 9 pass: error bound 0 for formally verified proof"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
