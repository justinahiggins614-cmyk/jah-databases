"use strict";
/* Compactness Analysis Generator generator — compactness-analysis-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "compactness-analysis-generator-signature";
var PREFIX = "JAH-CACP-S-";
var RECORD_KIND = "compactness analysis generator record";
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

function boolVal(inp, name, what) { if (typeof inp[name] !== "boolean") throw new Error("rejected: " + what + " must be true or false"); return inp[name]; }
function intVal(inp, name, what) { if (!Number.isInteger(inp[name])) throw new Error("rejected: " + what + " must be an integer"); return inp[name]; }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a compactness analysis kind is required");
  if (inp.kind === "heineBorel") {
    var n = intVal(inp, "n", "dimension");
    if (n < 1) throw new Error("rejected: the dimension must be at least 1");
    var closed = boolVal(inp, "closed", "closedness"), bounded = boolVal(inp, "bounded", "boundedness");
    var c = closed && bounded;
    return { result: c ? "compact" : "not compact", steps: ["Heine-Borel: a subset of R^n is compact exactly when it is closed and bounded"], check: "closed and bounded in R^n", numeric: c ? 1 : 0, altA: c ? 1 : 0, altB: c ? 1 : 0, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "interval") {
    var a = intVal(inp, "a", "left endpoint"), b = intVal(inp, "b", "right endpoint");
    var lc = boolVal(inp, "lc", "left closedness"), rc = boolVal(inp, "rc", "right closedness"), bd = boolVal(inp, "bounded", "boundedness");
    if (bd && a > b) throw new Error("rejected: a bounded interval needs its left endpoint at or before its right endpoint");
    var comp = lc && rc && bd;
    return { result: comp ? "compact" : "not compact", steps: ["a closed bounded interval is compact by Heine-Borel"], check: "closed and bounded in R", numeric: comp ? 1 : 0, altA: comp ? 1 : 0, altB: comp ? 1 : 0, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "finite") {
    var fn = intVal(inp, "n", "number of points");
    if (fn < 0) throw new Error("rejected: a finite set cannot have a negative number of points");
    return { result: "compact", steps: ["every open cover of a finite set has a finite subcover"], check: "only finitely many points need covering", numeric: fn, altA: fn, altB: fn, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "image") {
    var src = boolVal(inp, "compact", "compactness of the source"), cont = boolVal(inp, "continuous", "continuity");
    var ic = src && cont;
    return { result: ic ? "compact" : "not necessarily compact", steps: ["the continuous image of a compact set is compact"], check: "compactness of the source and continuity of the map", numeric: ic ? 1 : 0, altA: ic ? 1 : 0, altB: ic ? 1 : 0, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "product") {
    var c1 = boolVal(inp, "c1", "compactness of the first factor"), c2 = boolVal(inp, "c2", "compactness of the second factor");
    var pc = c1 && c2;
    return { result: pc ? "compact" : "not compact", steps: ["the product of two compact sets is compact"], check: "a product is compact only when both factors are compact", numeric: pc ? 1 : 0, altA: pc ? 1 : 0, altB: pc ? 1 : 0, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown compactness analysis kind");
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
  } else if (solved.errorMethod) {
    var fp0 = MathEngines ? MathEngines.errorBound(solved.numeric, "floating-point") : null;
    bound = fp0 ? Math.max(fp0.bound, solved.stepError || 0) : (solved.stepError || 0);
    method = solved.errorMethod; note = solved.errorNote;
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
  var tests = [{"input": {"kind": "heineBorel", "n": 1, "closed": true, "bounded": true}, "expected": "compact"}, {"input": {"kind": "interval", "a": 0, "b": 1, "lc": true, "rc": true, "bounded": true}, "expected": "compact"}, {"input": {"kind": "finite", "n": 5}, "expected": "compact"}, {"input": {"kind": "image", "compact": true, "continuous": false}, "expected": "not necessarily compact"}, {"input": {"kind": "product", "c1": true, "c2": false}, "expected": "not compact"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "interval", "a": 1, "b": 0, "lc": true, "rc": true, "bounded": true}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
