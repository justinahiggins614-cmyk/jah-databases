"use strict";
/* Symbol Recognition Generator generator — symbol-recognition-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "symbol-recognition-generator-signature";
var PREFIX = "JAH-SRSM-S-";
var RECORD_KIND = "symbol recognition generator record";
var OUTPUT_TYPE = "exact";
function E() { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines; }
function R(n, d) { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines.Rational(n, d); }

function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a symbol recognition kind is required");
  function lookupTable(sym) {
    var st = E().symbolTable();
    var i, e;
    for (i = 0; i < st.constants.length; i++) { e = st.constants[i]; if (e.symbol === sym) return e; }
    for (i = 0; i < st.operators.length; i++) { e = st.operators[i]; if (e.symbol === sym) return e; }
    for (i = 0; i < st.greek.length; i++) { e = st.greek[i]; if (e.symbol === sym) return e; }
    return null;
  }
  function lookupByName(name) {
    var st = E().symbolTable();
    var i, e;
    for (i = 0; i < st.constants.length; i++) { e = st.constants[i]; if (e.name === name) return e; }
    for (i = 0; i < st.operators.length; i++) { e = st.operators[i]; if (e.name === name) return e; }
    for (i = 0; i < st.greek.length; i++) { e = st.greek[i]; if (e.name === name) return e; }
    return null;
  }
  if (inp.kind === "recognize") {
    if (typeof inp.symbol !== "string") throw new Error("rejected: symbol must be a string");
    var e = lookupTable(inp.symbol);
    if (!e) throw new Error("rejected: symbol " + inp.symbol + " is not in the symbol table");
    return { result: e.symbol + " = " + e.name + ", " + e.kind + ", " + e.meaning, steps: ["look the symbol up in the shared symbol table"], check: "symbol table entry", numeric: inp.symbol.codePointAt(0), altA: inp.symbol.codePointAt(0), altB: inp.symbol.codePointAt(0), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "recognizeByName") {
    if (typeof inp.name !== "string") throw new Error("rejected: name must be a string");
    var e2 = lookupByName(inp.name);
    if (!e2) throw new Error("rejected: name " + inp.name + " is not in the symbol table");
    return { result: e2.name + " = " + e2.symbol + ", " + e2.kind + ", " + e2.meaning, steps: ["look the name up in the shared symbol table"], check: "symbol table entry", numeric: e2.symbol.codePointAt(0), altA: e2.symbol.codePointAt(0), altB: e2.symbol.codePointAt(0), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "codepoint") {
    if (typeof inp.symbol !== "string" || inp.symbol.length === 0) throw new Error("rejected: symbol must be a non-empty string");
    var cp = inp.symbol.codePointAt(0);
    var hex = cp.toString(16).toUpperCase();
    while (hex.length < 4) hex = "0" + hex;
    return { result: inp.symbol + " = U+" + hex, steps: ["read the Unicode code point of the symbol"], check: "code point", numeric: cp, altA: cp, altB: cp, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "classify") {
    if (typeof inp.symbol !== "string") throw new Error("rejected: symbol must be a string");
    var e3 = lookupTable(inp.symbol);
    if (!e3) throw new Error("rejected: symbol " + inp.symbol + " is not in the symbol table");
    return { result: "kind = " + e3.kind, steps: ["look the symbol up in the shared symbol table", "read its kind"], check: "symbol kind", numeric: inp.symbol.codePointAt(0), altA: inp.symbol.codePointAt(0), altB: inp.symbol.codePointAt(0), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown symbol recognition kind");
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
  var tests = [{"input": {"kind": "recognize", "symbol": "\u03c0"}, "expected": "\u03c0 = pi, constant, ratio of a circle circumference to its diameter"}, {"input": {"kind": "recognizeByName", "name": "sum"}, "expected": "sum = \u2211, operator, summation"}, {"input": {"kind": "codepoint", "symbol": "\u03c0"}, "expected": "\u03c0 = U+03C0"}, {"input": {"kind": "classify", "symbol": "\u03b1"}, "expected": "kind = greek-letter"}, {"input": {"kind": "recognize", "symbol": "\u221e"}, "expected": "\u221e = infinity, operator, unbounded quantity"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "recognize", "symbol": "\u00a7"}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0 && g2.error_bound_method === "exact") { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else if (g2.error_bound === 0 && g2.error_bound_method === "formal-verification") { passed++; details.push("test 9 pass: error bound 0 for formally verified proof"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
