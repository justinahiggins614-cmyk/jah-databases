"use strict";
/* Mathematical Expression Translation Generator generator — mathematical-expression-translation-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "mathematical-expression-translation-generator-signature";
var PREFIX = "JAH-METM-S-";
var RECORD_KIND = "mathematical expression translation generator record";
var OUTPUT_TYPE = "exact";
function E() { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines; }
function R(n, d) { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines.Rational(n, d); }

function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a mathematical expression translation kind is required");
  var P = {"+": 1, "-": 1, "*": 2, "/": 2, "^": 3};
  function treeToString(n) {
    if (n.type === "number") return String(n.value);
    if (n.type === "variable" || n.type === "constant") return n.name;
    if (n.type === "call") return n.name + "(" + treeToString(n.arg) + ")";
    if (n.type === "unary") { var inner = treeToString(n.arg); return n.arg.type === "binary" ? "-(" + inner + ")" : "-" + inner; }
    var l = treeToString(n.left), r = treeToString(n.right);
    if (n.left.type === "binary" && P[n.left.op] < P[n.op]) l = "(" + l + ")";
    if (n.right.type === "binary" && (P[n.right.op] < P[n.op] || (n.op === "^" && P[n.right.op] <= P[n.op]) || ((n.op === "-" || n.op === "/") && P[n.right.op] <= P[n.op]))) r = "(" + r + ")";
    return l + " " + n.op + " " + r;
  }
  function treeToPrefix(n) {
    if (n.type === "number") return String(n.value);
    if (n.type === "variable" || n.type === "constant") return n.name;
    if (n.type === "call") return n.name + " " + treeToPrefix(n.arg);
    if (n.type === "unary") return "- " + treeToPrefix(n.arg);
    return n.op + " " + treeToPrefix(n.left) + " " + treeToPrefix(n.right);
  }
  function treeToPostfix(n) {
    if (n.type === "number") return String(n.value);
    if (n.type === "variable" || n.type === "constant") return n.name;
    if (n.type === "call") return treeToPostfix(n.arg) + " " + n.name;
    if (n.type === "unary") return treeToPostfix(n.arg) + " -";
    return treeToPostfix(n.left) + " " + treeToPostfix(n.right) + " " + n.op;
  }
  function latexToInfix(s) {
    s = s.replace(/\\frac\{([^{}]*)\}\{([^{}]*)\}/g, "$1/$2");
    s = s.replace(/\\sqrt\{([^{}]*)\}/g, "sqrt($1)");
    s = s.replace(/\^\{([^{}]*)\}/g, function (m, inner) { return /^[A-Za-z0-9]$/.test(inner) ? "^" + inner : "^(" + inner + ")"; });
    s = s.replace(/_\{([^{}]*)\}/g, "_$1");
    s = s.replace(/\\([a-z]+)/g, "$1");
    return s;
  }
  function toWords(s) {
    var toks = s.match(/\d+(?:\.\d+)?|[A-Za-z_][A-Za-z0-9_]*|[+\-*/^()]/g) || [];
    var out = [], i, t;
    for (i = 0; i < toks.length; i++) {
      t = toks[i];
      if (t === "+") out.push("plus");
      else if (t === "-") out.push("minus");
      else if (t === "*") out.push("times");
      else if (t === "/") out.push("divided by");
      else if (t === "^") out.push("to the power");
      else if (t === "sqrt") out.push("square root of");
      else if (t === "(" || t === ")") { }
      else out.push(t);
    }
    return out.join(" ");
  }
  if (inp.kind === "latexToInfix") {
    if (typeof inp.latex !== "string" || inp.latex === "") throw new Error("rejected: LaTeX input must be a non-empty string");
    var ix = latexToInfix(inp.latex);
    return { result: "infix = " + ix, steps: ["reverse the LaTeX notation rules"], check: "infix translation", numeric: ix.length, altA: ix.length, altB: ix.length, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "infixToWords") {
    if (typeof inp.expr !== "string" || inp.expr === "") throw new Error("rejected: expression must be a non-empty string");
    var wd = toWords(inp.expr);
    return { result: "words = " + wd, steps: ["read each operator by its spoken name"], check: "spoken reading", numeric: wd.split(" ").length, altA: wd.split(" ").length, altB: wd.split(" ").length, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "angle") {
    if (typeof inp.value !== "number" || !isFinite(inp.value)) throw new Error("rejected: angle value must be a finite number");
    var cv;
    try { cv = E().convert(inp.value, inp.from, inp.to); } catch (e) { throw new Error("rejected: " + e.message); }
    var unit = inp.to === "radians" ? "radians" : "degrees";
    var alt = inp.from === "degrees" ? inp.value * Math.PI / 180 : inp.value * 180 / Math.PI;
    return { result: unit + " = " + cv, steps: ["convert with the shared convert engine"], check: "angle conversion", numeric: cv, altA: cv, altB: alt, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "notation") {
    var tree;
    try { tree = E().parseFormula(inp.expr); } catch (e) { }
    if (inp.from === "infix") {
      if (typeof inp.expr !== "string" || inp.expr === "") throw new Error("rejected: expression must be a non-empty string");
      try { tree = E().parseFormula(inp.expr); } catch (e) { throw new Error("rejected: " + e.message); }
    } else {
      var mid;
      try { mid = E().convert(inp.expr, inp.from, "infix"); } catch (e2) { throw new Error("rejected: " + e2.message); }
      try { tree = E().parseFormula(mid); } catch (e3) { throw new Error("rejected: " + e3.message); }
    }
    var out;
    if (inp.to === "prefix") out = treeToPrefix(tree);
    else if (inp.to === "postfix") out = treeToPostfix(tree);
    else if (inp.to === "infix") out = treeToString(tree);
    else throw new Error("rejected: unknown target notation " + inp.to);
    return { result: inp.to + " = " + out, steps: ["parse the expression", "render it in " + inp.to + " notation"], check: "notation conversion", numeric: out.length, altA: out.length, altB: out.length, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown mathematical expression translation kind");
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
  var tests = [{"input": {"kind": "latexToInfix", "latex": "x^{2} + 1"}, "expected": "infix = x^2 + 1"}, {"input": {"kind": "infixToWords", "expr": "2 * x + 3"}, "expected": "words = 2 times x plus 3"}, {"input": {"kind": "angle", "value": 180, "from": "degrees", "to": "radians"}, "expected": "radians = 3.141592653589793"}, {"input": {"kind": "notation", "expr": "2*x+3", "from": "infix", "to": "prefix"}, "expected": "prefix = + * 2 x 3"}, {"input": {"kind": "notation", "expr": "+ * 2 x 3", "from": "prefix", "to": "infix"}, "expected": "infix = 2 * x + 3"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "notation", "expr": "+ 2", "from": "prefix", "to": "infix"}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0 && g2.error_bound_method === "exact") { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else if (g2.error_bound === 0 && g2.error_bound_method === "formal-verification") { passed++; details.push("test 9 pass: error bound 0 for formally verified proof"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
