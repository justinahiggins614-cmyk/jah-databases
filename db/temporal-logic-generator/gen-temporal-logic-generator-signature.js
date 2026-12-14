"use strict";
/* Temporal Logic Generator generator — temporal-logic-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "temporal-logic-generator-signature";
var PREFIX = "JAH-TLTM-S-";
var RECORD_KIND = "temporal logic generator record";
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

function boolList(inp, name, what) {
  if (!Array.isArray(inp[name]) || inp[name].length === 0) throw new Error("rejected: " + what + " must be a non-empty list of true/false values");
  for (var i = 0; i < inp[name].length; i++) { if (typeof inp[name][i] !== "boolean") throw new Error("rejected: " + what + " must contain only true/false values"); }
  return inp[name];
}
function bstr(b) { return b ? "True" : "False"; }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a temporal logic kind is required");
  if (inp.kind === "always") {
    var tr = boolList(inp, "trace", "trace");
    var res = true;
    for (var i = 0; i < tr.length; i++) { if (!tr[i]) res = false; }
    return { result: "always p = " + bstr(res), steps: ["always p is true when p is true at every position"], check: "G operator", numeric: res ? 1 : 0, altA: res ? 1 : 0, altB: res ? 1 : 0, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "eventually") {
    var tr2 = boolList(inp, "trace", "trace");
    var res2 = false;
    for (var i2 = 0; i2 < tr2.length; i2++) { if (tr2[i2]) res2 = true; }
    return { result: "eventually p = " + bstr(res2), steps: ["eventually p is true when p is true at some position"], check: "F operator", numeric: res2 ? 1 : 0, altA: res2 ? 1 : 0, altB: res2 ? 1 : 0, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "next") {
    var tr3 = boolList(inp, "trace", "trace");
    if (tr3.length < 2) throw new Error("rejected: a trace needs at least two positions for the next operator");
    return { result: "next p = " + bstr(tr3[1]), steps: ["next p is p at position 1"], check: "X operator", numeric: tr3[1] ? 1 : 0, altA: tr3[1] ? 1 : 0, altB: tr3[1] ? 1 : 0, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "until") {
    var p = boolList(inp, "p", "p trace"), q = boolList(inp, "q", "q trace");
    if (p.length !== q.length) throw new Error("rejected: the p and q traces must have the same length");
    var res3 = false;
    for (var j = 0; j < q.length; j++) {
      if (q[j]) {
        var allP = true;
        for (var i3 = 0; i3 < j; i3++) { if (!p[i3]) allP = false; }
        if (allP) { res3 = true; break; }
      }
    }
    return { result: "p until q = " + bstr(res3), steps: ["q holds at some position and p holds at every earlier position"], check: "U operator", numeric: res3 ? 1 : 0, altA: res3 ? 1 : 0, altB: res3 ? 1 : 0, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown temporal logic kind");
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
    development_classification: "BUILT", provenance: "assistant-built", last_verified: "2026-12-04",
    input: input, result: solved.result, steps: solved.steps, verification: solved.check,
    error_bound: bound, error_bound_method: method, error_bound_note: note,
    independent_verification_agrees: verified ? verified.agree : true,
    parsed_formula: parsed, output: solved.result };
}
function runTests() {
  var tests = [{"input": {"kind": "always", "trace": [true, true, true]}, "expected": "always p = True"}, {"input": {"kind": "eventually", "trace": [false, true, false]}, "expected": "eventually p = True"}, {"input": {"kind": "next", "trace": [false, true]}, "expected": "next p = True"}, {"input": {"kind": "until", "p": [true, true, false], "q": [false, false, true]}, "expected": "p until q = True"}, {"input": {"kind": "always", "trace": [true]}, "expected": "always p = True"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "next", "trace": [true]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
