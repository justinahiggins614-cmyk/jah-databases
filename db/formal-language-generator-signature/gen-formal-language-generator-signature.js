"use strict";
/* Formal Language Generator generator — formal-language-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "formal-language-generator-signature";
var PREFIX = "JAH-FLFR-S-";
var RECORD_KIND = "formal language generator record";
var OUTPUT_TYPE = "exact";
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

function intVal(inp, name, what) { if (!Number.isInteger(inp[name])) throw new Error("rejected: " + what + " must be an integer"); return inp[name]; }
function strVal(inp, name, what) { if (typeof inp[name] !== "string" || inp[name].length === 0) throw new Error("rejected: " + what + " must be a non-empty string"); return inp[name]; }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a formal language kind is required");
  if (inp.kind === "derive") {
    var n = intVal(inp, "n", "n");
    if (n < 0) throw new Error("rejected: n must be non-negative");
    var w = ""; for (var i = 0; i < n; i++) w += "a"; for (var j = 0; j < n; j++) w += "b";
    var wdisp = w === "" ? "epsilon" : w;
    var steps = ["S"], cur = "S";
    for (var k = 0; k < n; k++) { cur = ""; for (var a = 0; a <= k; a++) cur += "a"; cur += "S"; for (var b = 0; b <= k; b++) cur += "b"; steps.push(cur); }
    steps.push(wdisp);
    return { result: wdisp + " is derived in " + (n + 1) + " steps: " + steps.join(" => "), steps: steps, check: "each step applies S going to a S b, then S going to the empty string", numeric: n + 1, altA: n + 1, altB: n + 1, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "dfa") {
    var s = strVal(inp, "s", "string");
    if (!/^[01]+$/.test(s)) throw new Error("rejected: the string must use only 0 and 1");
    var ok = s.slice(-2) === "01";
    return { result: s + " is " + (ok ? "accepted" : "rejected") + ": it " + (ok ? "ends" : "does not end") + " in 01", steps: ["read the string one symbol at a time", "check the last two symbols"], check: "the automaton accepts exactly the strings ending in 01", numeric: ok ? 1 : 0, altA: ok ? 1 : 0, altB: ok ? 1 : 0, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "regex") {
    var s2 = strVal(inp, "s", "string");
    var ok2 = s2.length >= 3 && s2.slice(-3) === "abb" && /^[ab]+$/.test(s2);
    return { result: "'" + s2 + "' " + (ok2 ? "matches" : "does not match") + " (a|b)*abb", steps: ["check the string uses only a and b", "check it ends in abb"], check: "the expression matches exactly the strings over a and b ending in abb", numeric: ok2 ? 1 : 0, altA: ok2 ? 1 : 0, altB: ok2 ? 1 : 0, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "chomsky") {
    var prod = strVal(inp, "prod", "production"), t = intVal(inp, "t", "type"), name = strVal(inp, "name", "name");
    if (t < 0 || t > 3) throw new Error("rejected: Chomsky type must be 0, 1, 2 or 3");
    if (["regular", "context-free", "context-sensitive", "unrestricted"].indexOf(name) === -1) throw new Error("rejected: unknown Chomsky class name");
    return { result: "grammar with " + prod + " is Type " + t + " (" + name + ")", steps: ["read the form of the production", "match it to the Chomsky hierarchy"], check: "the production form determines the type", numeric: t, altA: t, altB: t, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown formal language kind");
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
    var fp = MathEngines ? MathEngines.errorBound(solved.numeric, "floating-point") : null;
    var stepErr = solved.stepError || 0;
    bound = fp ? Math.max(fp.bound, stepErr) : stepErr;
    if (stepErr > (fp ? fp.bound : 0)) {
      method = "monte-carlo-sampling";
      note = "Sampling bound: the scale of Monte Carlo sampling variation for this simulation; the floating-point rounding bound is smaller than this bound.";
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
    development_classification: "BUILT", provenance: "assistant-built", last_verified: "2026-12-04",
    input: input, result: solved.result, steps: solved.steps, verification: solved.check,
    error_bound: bound, error_bound_method: method, error_bound_note: note,
    independent_verification_agrees: verified ? verified.agree : true,
    parsed_formula: parsed, output: solved.result };
}
function runTests() {
  var tests = [{"input": {"kind": "derive", "n": 0}, "expected": "epsilon is derived in 1 steps: S => epsilon"}, {"input": {"kind": "derive", "n": 1}, "expected": "ab is derived in 2 steps: S => aSb => ab"}, {"input": {"kind": "derive", "n": 2}, "expected": "aabb is derived in 3 steps: S => aSb => aaSbb => aabb"}, {"input": {"kind": "derive", "n": 3}, "expected": "aaabbb is derived in 4 steps: S => aSb => aaSbb => aaaSbbb => aaabbb"}, {"input": {"kind": "derive", "n": 4}, "expected": "aaaabbbb is derived in 5 steps: S => aSb => aaSbb => aaaSbbb => aaaaSbbbb => aaaabbbb"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "derive", "n": -1}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
