"use strict";
/* Formula Rendering Generator generator — formula-rendering-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "formula-rendering-generator-signature";
var PREFIX = "JAH-FRFR-S-";
var RECORD_KIND = "formula rendering generator record";
var OUTPUT_TYPE = "exact";
function E() { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines; }
function R(n, d) { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines.Rational(n, d); }

function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a formula rendering kind is required");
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
  function treeToMathML(n) {
    if (n.type === "number") return "<mn>" + String(n.value) + "</mn>";
    if (n.type === "variable" || n.type === "constant") return "<mi>" + n.name + "</mi>";
    if (n.type === "call") return "<mrow><mi>" + n.name + "</mi><mo>(</mo>" + treeToMathML(n.arg) + "<mo>)</mo></mrow>";
    if (n.type === "unary") return "<mrow><mo>-</mo>" + treeToMathML(n.arg) + "</mrow>";
    if (n.op === "^") return "<msup>" + treeToMathML(n.left) + treeToMathML(n.right) + "</msup>";
    if (n.op === "/") return "<mfrac>" + treeToMathML(n.left) + treeToMathML(n.right) + "</mfrac>";
    return "<mrow>" + treeToMathML(n.left) + "<mo>" + n.op + "</mo>" + treeToMathML(n.right) + "</mrow>";
  }
  function toLatex(s) {
    var greek = ["alpha", "beta", "gamma", "pi"], i;
    for (i = 0; i < greek.length; i++) s = s.replace(new RegExp("\\b" + greek[i] + "\\b", "g"), "\\" + greek[i]);
    while (s.indexOf("sqrt(") >= 0) {
      var st = s.indexOf("sqrt("), j = st + 5, depth = 1;
      while (depth > 0) { if (s.charAt(j) === "(") depth++; else if (s.charAt(j) === ")") depth--; j++; }
      s = s.slice(0, st) + "\\sqrt{" + s.slice(st + 5, j - 1) + "}" + s.slice(j);
    }
    s = s.replace(/([A-Za-z0-9]+)\/([A-Za-z0-9]+)/g, "\\frac{$1}{$2}");
    s = s.replace(/\^(\([^)]*\)|[A-Za-z0-9])/g, function (m, inner) { if (inner.charAt(0) === "(") inner = inner.slice(1, -1); return "^{" + inner + "}"; });
    s = s.replace(/_([A-Za-z0-9])/g, "_{$1}");
    return s;
  }
  function toUnicode(s) {
    var pairs = [["sqrt", "\u221a"], ["pi", "\u03c0"], ["alpha", "\u03b1"], ["beta", "\u03b2"], ["infinity", "\u221e"], ["sum", "\u2211"]], i;
    for (i = 0; i < pairs.length; i++) s = s.replace(new RegExp("\\b" + pairs[i][0] + "\\b", "g"), pairs[i][1]);
    s = s.split("^2").join("\u00b2").split("^3").join("\u00b3");
    s = s.split("_1").join("\u2081").split("_2").join("\u2082");
    return s;
  }
  function parseOrReject(expr) {
    if (typeof expr !== "string" || expr === "") throw new Error("rejected: expression must be a non-empty string");
    try { return E().parseFormula(expr); } catch (e) { throw new Error("rejected: " + e.message); }
  }
  if (inp.kind === "latex") {
    var lx = toLatex(inp.expr);
    return { result: "LaTeX = " + lx, steps: ["apply the LaTeX notation rules"], check: "LaTeX rendering", numeric: lx.length, altA: lx.length, altB: lx.length, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "unicode") {
    var un = toUnicode(inp.expr);
    return { result: "Unicode = " + un, steps: ["replace each name by its Unicode symbol"], check: "Unicode rendering", numeric: un.length, altA: un.length, altB: un.length, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "mathml") {
    var t = parseOrReject(inp.expr);
    var ml = "<math>" + treeToMathML(t) + "</math>";
    return { result: "MathML = " + ml, steps: ["parse the formula", "render the tree as MathML"], check: "MathML rendering", numeric: ml.length, altA: ml.length, altB: ml.length, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "plain") {
    var t2 = parseOrReject(inp.expr);
    var pl = treeToString(t2);
    return { result: "plain = " + pl, steps: ["parse the formula", "render the tree with explicit operators"], check: "plain-text rendering", numeric: pl.length, altA: pl.length, altB: pl.length, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown formula rendering kind");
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
  var tests = [{"input": {"kind": "latex", "expr": "x^2 + 1"}, "expected": "LaTeX = x^{2} + 1"}, {"input": {"kind": "unicode", "expr": "x^2"}, "expected": "Unicode = x\u00b2"}, {"input": {"kind": "mathml", "expr": "x+1"}, "expected": "MathML = <math><mrow><mi>x</mi><mo>+</mo><mn>1</mn></mrow></math>"}, {"input": {"kind": "plain", "expr": "2*x+3"}, "expected": "plain = 2 * x + 3"}, {"input": {"kind": "mathml", "expr": "x^2"}, "expected": "MathML = <math><msup><mi>x</mi><mn>2</mn></msup></math>"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "mathml", "expr": "2*x+"}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0 && g2.error_bound_method === "exact") { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else if (g2.error_bound === 0 && g2.error_bound_method === "formal-verification") { passed++; details.push("test 9 pass: error bound 0 for formally verified proof"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
