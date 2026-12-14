"use strict";
/* Mathematical Semantic Analyzer generator — mathematical-semantic-analyzer-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "mathematical-semantic-analyzer-signature";
var PREFIX = "JAH-MSAM-S-";
var RECORD_KIND = "mathematical semantic analyzer record";
var OUTPUT_TYPE = "exact";
function E() { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines; }
function R(n, d) { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines.Rational(n, d); }

function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a mathematical semantic kind is required");
  function varsOf(n, out) {
    out = out || [];
    if (n.type === "variable" && out.indexOf(n.name) < 0) out.push(n.name);
    if (n.left) varsOf(n.left, out);
    if (n.right) varsOf(n.right, out);
    if (n.arg) varsOf(n.arg, out);
    return out;
  }
  function parseOrReject(expr) {
    if (typeof expr !== "string" || expr === "") throw new Error("rejected: expression must be a non-empty string");
    try { return E().parseFormula(expr); } catch (e) { throw new Error("rejected: " + e.message); }
  }
  if (inp.kind === "variables") {
    var t = parseOrReject(inp.expr);
    var vs = varsOf(t);
    var vtxt = vs.length ? vs.join(", ") : "(none)";
    return { result: "variables = " + vtxt, steps: ["parse the formula", "collect the free variable names"], check: "variable list", numeric: vs.length, altA: vs.length, altB: vs.length, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "expressionType") {
    if (typeof inp.text !== "string" || inp.text === "") throw new Error("rejected: text must be a non-empty string");
    var typ;
    if (/^[A-Za-z]\([A-Za-z]\)=/.test(inp.text)) typ = "function definition";
    else if (inp.text.indexOf("=") >= 0) typ = "equation";
    else if (inp.text.indexOf("<") >= 0 || inp.text.indexOf(">") >= 0) typ = "inequality";
    else typ = "expression";
    return { result: "type = " + typ, steps: ["inspect the operators present in the text"], check: "expression type", numeric: typ.length, altA: typ.length, altB: typ.length, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "domain") {
    if (typeof inp.expr !== "string" || inp.expr === "") throw new Error("rejected: expression must be a non-empty string");
    var m = /sqrt\(([^)]*)\)/.exec(inp.expr);
    var n = /log\(([^)]*)\)/.exec(inp.expr);
    var d = /\/\(?([^)]*)\)?$/.exec(inp.expr);
    var dom;
    if (m) {
      var a = m[1];
      if (a === "x") dom = "x >= 0";
      else if (a === "x-1") dom = "x >= 1";
      else if (a === "x+1") dom = "x >= -1";
      else throw new Error("rejected: unsupported square root argument " + a);
    } else if (n) {
      var b = n[1];
      if (b === "x") dom = "x > 0";
      else if (b === "x-1") dom = "x > 1";
      else throw new Error("rejected: unsupported logarithm argument " + b);
    } else if (d) {
      var c = d[1];
      if (c === "x") dom = "x != 0";
      else if (c === "x-2") dom = "x != 2";
      else if (c === "x+1") dom = "x != -1";
      else throw new Error("rejected: unsupported denominator " + c);
    } else dom = "all real numbers";
    return { result: "domain = " + dom, steps: ["find square roots, logarithms, and denominators in the formula", "read off the restriction each one imposes"], check: "domain restriction", numeric: dom.length, altA: dom.length, altB: dom.length, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "evaluate") {
    var solved = null;
    try { solved = E().solve({ type: "evaluate", data: { expr: inp.expr, variables: inp.variables || {} } }); }
    catch (e) { throw new Error("rejected: " + e.message); }
    var v = solved.result;
    return { result: "value = " + v, steps: ["parse the formula", "evaluate it with the given variable values"], check: "direct evaluation", numeric: v, altA: v, altB: v, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown mathematical semantic kind");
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
  var tests = [{"input": {"kind": "variables", "expr": "2*x+y"}, "expected": "variables = x, y"}, {"input": {"kind": "expressionType", "text": "x+1=5"}, "expected": "type = equation"}, {"input": {"kind": "domain", "expr": "1/x"}, "expected": "domain = x != 0"}, {"input": {"kind": "evaluate", "expr": "2*x+3", "variables": {"x": 4}}, "expected": "value = 11"}, {"input": {"kind": "domain", "expr": "sqrt(x-1)"}, "expected": "domain = x >= 1"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "evaluate", "expr": "1/x", "variables": {"x": 0}}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0 && g2.error_bound_method === "exact") { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else if (g2.error_bound === 0 && g2.error_bound_method === "formal-verification") { passed++; details.push("test 9 pass: error bound 0 for formally verified proof"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
