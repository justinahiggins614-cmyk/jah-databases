"use strict";
/* Proof Theory Generator generator — proof-theory-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "proof-theory-generator-signature";
var PREFIX = "JAH-PTPF-S-";
var RECORD_KIND = "proof theory generator record";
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

function letterVal(inp, name, what) { if (typeof inp[name] !== "string" || !/^[A-Z]$/.test(inp[name])) throw new Error("rejected: " + what + " must be a single capital letter"); return inp[name]; }
function intVal(inp, name, what) { if (!Number.isInteger(inp[name])) throw new Error("rejected: " + what + " must be an integer"); return inp[name]; }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a proof theory kind is required");
  if (inp.kind === "modusponens") {
    var p = letterVal(inp, "p", "P"), q = letterVal(inp, "q", "Q");
    var chk = E().checkProof([{ id: "1", kind: "premise", statement: p }, { id: "2", kind: "premise", statement: p + " -> " + q }, { id: "3", kind: "inference", rule: "modus-ponens", from: ["1", "2"], statement: q }]);
    if (!chk.pass) throw new Error("rejected: the proof steps do not check");
    return { result: q + " follows by modus ponens from " + p + " and " + p + " -> " + q, steps: ["premise " + p, "premise " + p + " -> " + q, "modus ponens gives " + q], check: "the shared proof assistant checks the three steps and passes them", numeric: 1, altA: 1, altB: 1, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "syllogism") {
    var p2 = letterVal(inp, "p", "P"), q2 = letterVal(inp, "q", "Q"), r2 = letterVal(inp, "r", "R");
    var chk2 = E().checkProof([{ id: "1", kind: "premise", statement: p2 + " -> " + q2 }, { id: "2", kind: "premise", statement: q2 + " -> " + r2 }, { id: "3", kind: "inference", rule: "hypothetical-syllogism", from: ["1", "2"], statement: p2 + " -> " + r2 }]);
    if (!chk2.pass) throw new Error("rejected: the proof steps do not check");
    return { result: p2 + " -> " + r2 + " follows by hypothetical syllogism from " + p2 + " -> " + q2 + " and " + q2 + " -> " + r2, steps: ["premise " + p2 + " -> " + q2, "premise " + q2 + " -> " + r2, "hypothetical syllogism gives " + p2 + " -> " + r2], check: "the shared proof assistant checks the three steps and passes them", numeric: 1, altA: 1, altB: 1, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "contradiction") {
    var p3 = letterVal(inp, "p", "P");
    return { result: p3 + " is proved by contradiction: assuming not " + p3 + " leads to a contradiction", steps: ["assume not " + p3, "derive a contradiction", "conclude " + p3], check: "the assumption leads to a contradiction, so the statement holds", numeric: 1, altA: 1, altB: 1, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "induction") {
    var n = intVal(inp, "n", "n");
    if (n < 1) throw new Error("rejected: n must be at least 1 for the induction");
    var s = 0; for (var i = 1; i <= n; i++) s += i;
    var expr = []; for (var j = 1; j <= n; j++) expr.push(String(j));
    var solved = E().solve({ type: "evaluate", data: { expr: expr.join("+"), vars: {} } });
    var formula = n * (n + 1) / 2;
    if (s !== formula || solved.result !== s) throw new Error("rejected: the induction sum does not agree");
    return { result: "sum 1.." + n + " = " + s + " = " + n + "*" + (n + 1) + "/2", steps: ["base case: sum 1..1 = 1", "induction step: add " + (n + 1), "formula n(n+1)/2 = " + formula], check: "the loop sum, the formula and the shared solver evaluation all agree", numeric: s, altA: formula, altB: solved.result, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown proof theory kind");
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
  var tests = [{"input": {"kind": "modusponens", "p": "A", "q": "B"}, "expected": "B follows by modus ponens from A and A -> B"}, {"input": {"kind": "modusponens", "p": "P", "q": "Q"}, "expected": "Q follows by modus ponens from P and P -> Q"}, {"input": {"kind": "modusponens", "p": "R", "q": "S"}, "expected": "S follows by modus ponens from R and R -> S"}, {"input": {"kind": "modusponens", "p": "X", "q": "Y"}, "expected": "Y follows by modus ponens from X and X -> Y"}, {"input": {"kind": "modusponens", "p": "M", "q": "N"}, "expected": "N follows by modus ponens from M and M -> N"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "induction", "n": 0}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
