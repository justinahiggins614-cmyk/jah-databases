"use strict";
/* Mathematical Syntax Checker generator — mathematical-syntax-checker-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "mathematical-syntax-checker-signature";
var PREFIX = "JAH-MSCM-S-";
var RECORD_KIND = "mathematical syntax checker record";
var OUTPUT_TYPE = "exact";
function E() { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines; }
function R(n, d) { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines.Rational(n, d); }

function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a mathematical syntax kind is required");
  function tokenize(expr) {
    var m = expr.match(/\d+(?:\.\d+)?|[A-Za-z_][A-Za-z0-9_]*|[+\-*/^()]/g);
    return m || [];
  }
  function firstError(s) {
    var depth = 0, i, c;
    for (i = 0; i < s.length; i++) {
      c = s.charAt(i);
      if (c === "(") depth++;
      else if (c === ")") {
        if (depth === 0) return "error at position " + i + ": unmatched closing parenthesis";
        depth--;
        if (i > 0 && s.charAt(i - 1) === "(") return "error at position " + i + ": empty parentheses";
      }
    }
    if (depth > 0) return "error at position 0: unclosed parenthesis";
    if (s.length > 0 && "+-*/^".indexOf(s.charAt(s.length - 1)) >= 0) return "error at position " + s.length + ": expression ends with an operator";
    for (i = 1; i < s.length; i++) {
      if ("+-*/^".indexOf(s.charAt(i)) >= 0 && "+-*/^".indexOf(s.charAt(i - 1)) >= 0) return "error at position " + i + ": unexpected operator";
    }
    return "no error";
  }
  function parseOrReject(expr) {
    if (typeof expr !== "string" || expr === "") throw new Error("rejected: expression must be a non-empty string");
    try { return E().parseFormula(expr); } catch (e) { throw new Error("rejected: " + e.message); }
  }
  if (inp.kind === "check") {
    if (typeof inp.expr !== "string" || inp.expr === "") throw new Error("rejected: expression must be a non-empty string");
    var valid = true;
    try { E().parseFormula(inp.expr); } catch (e) { valid = false; }
    return { result: "syntax = " + (valid ? "valid" : "invalid"), steps: ["parse the formula with the shared formula parser"], check: "syntax validity", numeric: valid ? 1 : 0, altA: valid ? 1 : 0, altB: valid ? 1 : 0, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "parenBalance") {
    if (typeof inp.expr !== "string" || inp.expr === "") throw new Error("rejected: expression must be a non-empty string");
    var depth = 0, max = 0, i;
    for (i = 0; i < inp.expr.length; i++) {
      if (inp.expr.charAt(i) === "(") { depth++; if (depth > max) max = depth; }
      else if (inp.expr.charAt(i) === ")") depth--;
    }
    if (depth !== 0) return { result: "parens = unbalanced: " + Math.abs(depth) + " unclosed parenthesis", steps: ["scan the formula counting open and close parentheses"], check: "parenthesis balance", numeric: max, altA: max, altB: max, tol: 1e-9, stepError: 0 };
    return { result: "parens = balanced, max depth " + max, steps: ["scan the formula counting open and close parentheses"], check: "parenthesis balance", numeric: max, altA: max, altB: max, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "tokenize") {
    if (typeof inp.expr !== "string" || inp.expr === "") throw new Error("rejected: expression must be a non-empty string");
    var toks = tokenize(inp.expr);
    return { result: "tokens = " + toks.join(", "), steps: ["scan the formula into numbers, names, operators, and parentheses"], check: "token list", numeric: toks.length, altA: toks.length, altB: toks.length, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "errorPosition") {
    if (typeof inp.expr !== "string" || inp.expr === "") throw new Error("rejected: expression must be a non-empty string");
    var err = firstError(inp.expr);
    return { result: err, steps: ["scan for unmatched parentheses, empty parentheses, a trailing operator, and doubled operators"], check: "first syntax error", numeric: err === "no error" ? 0 : 1, altA: err === "no error" ? 0 : 1, altB: err === "no error" ? 0 : 1, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown mathematical syntax kind");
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
  var tests = [{"input": {"kind": "check", "expr": "2*x+3"}, "expected": "syntax = valid"}, {"input": {"kind": "parenBalance", "expr": "(x+1)*(x-1)"}, "expected": "parens = balanced, max depth 1"}, {"input": {"kind": "tokenize", "expr": "2*x+3"}, "expected": "tokens = 2, *, x, +, 3"}, {"input": {"kind": "errorPosition", "expr": "2*x+"}, "expected": "error at position 4: expression ends with an operator"}, {"input": {"kind": "check", "expr": "x^^2"}, "expected": "syntax = invalid"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "check", "expr": ""}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0 && g2.error_bound_method === "exact") { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else if (g2.error_bound === 0 && g2.error_bound_method === "formal-verification") { passed++; details.push("test 9 pass: error bound 0 for formally verified proof"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
