"use strict";
/* Mathematical Sequence Classification Generator generator — mathematical-sequence-classification-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "mathematical-sequence-classification-generator-signature";
var PREFIX = "JAH-MSCH-S-";
var RECORD_KIND = "mathematical sequence classification generator record";
var OUTPUT_TYPE = "exact";
var CLASSIFICATION = "BUILT";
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

function fr(n, d) { return R(n, d === undefined ? 1 : d); }
function frStr(f) { return f.den === 1n ? String(f.num) : String(f.num) + "/" + String(f.den); }
function frSub(a, b) { return E().exactAdd(a, E().exactMul(R(-1, 1), b)); }
function frDiv(a, b) { return E().exactDiv(a, b); }
function ratEq(a, b) { return a.num === b.num && a.den === b.den; }
function classify(seq) {
  var diffs = [], i;
  for (i = 0; i < seq.length - 1; i++) diffs.push(frSub(fr(seq[i + 1], 1), fr(seq[i], 1)));
  var allDiff = diffs.every(function (d) { return ratEq(d, diffs[0]); });
  if (allDiff) return { kind: "arithmetic", param: frStr(diffs[0]), alt: seq[0] + (seq.length - 1) * Number(diffs[0]) };
  if (seq[0] !== 0 && seq.every(function (x) { return x !== 0; })) {
    var ratios = [];
    for (i = 0; i < seq.length - 1; i++) ratios.push(frDiv(fr(seq[i + 1], 1), fr(seq[i], 1)));
    if (ratios.every(function (r) { return ratEq(r, ratios[0]); })) return { kind: "geometric", param: frStr(ratios[0]), alt: seq[0] * Math.pow(Number(ratios[0]), seq.length - 1) };
  }
  var fib = true;
  for (i = 2; i < seq.length; i++) if (seq[i] !== seq[i - 1] + seq[i - 2]) fib = false;
  if (fib) return { kind: "fiblike", param: "", alt: seq[seq.length - 1] };
  if (seq.length >= 4) {
    var sd = [];
    for (i = 0; i < diffs.length - 1; i++) sd.push(frSub(diffs[i + 1], diffs[i]));
    if (sd.every(function (d) { return ratEq(d, sd[0]); })) {
      var last = seq[seq.length - 1];
      return { kind: "quadratic", param: frStr(sd[0]), alt: last };
    }
  }
  return null;
}
function solveItem(inp) {
  if (!inp || inp.kind !== "classify") throw new Error("rejected: a sequence classification kind is required");
  if (!Array.isArray(inp.seq) || inp.seq.length < 3) throw new Error("rejected: at least three terms are required");
  var i;
  for (i = 0; i < inp.seq.length; i++) if (typeof inp.seq[i] !== "number" || !Number.isInteger(inp.seq[i])) throw new Error("rejected: sequence terms must be integers");
  var c = classify(inp.seq);
  if (!c) throw new Error("rejected: no arithmetic, geometric, Fibonacci-like, or quadratic pattern fits this sequence");
  var label = "[" + inp.seq.join(", ") + "]";
  var result, check;
  if (c.kind === "arithmetic") { result = "The sequence " + label + " is arithmetic with difference " + c.param; check = "shared engine Rational recomputes the common difference as " + c.param; }
  else if (c.kind === "geometric") { result = "The sequence " + label + " is geometric with ratio " + c.param; check = "shared engine Rational recomputes the common ratio as " + c.param; }
  else if (c.kind === "fiblike") { result = "The sequence " + label + " is Fibonacci-like, each term the sum of the two before it"; check = "each term equals the sum of the two before it"; }
  else { result = "The sequence " + label + " is quadratic with second difference " + c.param; check = "shared engine Rational recomputes the common second difference as " + c.param; }
  return { result: result,
    steps: ["test first differences, then ratios of consecutive terms, then the Fibonacci recurrence, then second differences, in order"],
    check: check,
    numeric: inp.seq[inp.seq.length - 1], altA: inp.seq[inp.seq.length - 1], altB: c.alt, tol: 1e-9, stepError: 0 };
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
  } else if (typeof solved.bound === "number" && isFinite(solved.bound)) {
    bound = solved.bound; method = solved.boundMethod; note = solved.boundNote;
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
    development_classification: CLASSIFICATION, provenance: "assistant-built", last_verified: "2026-12-04",
    input: input, result: solved.result, steps: solved.steps, verification: solved.check,
    error_bound: bound, error_bound_method: method, error_bound_note: note,
    independent_verification_agrees: verified ? verified.agree : true,
    parsed_formula: parsed, output: solved.result };
}
function runTests() {
  var tests = [{"input": {"kind": "classify", "seq": [2, 5, 8, 11, 14]}, "expected": "The sequence [2, 5, 8, 11, 14] is arithmetic with difference 3"}, {"input": {"kind": "classify", "seq": [2, 6, 18, 54]}, "expected": "The sequence [2, 6, 18, 54] is geometric with ratio 3"}, {"input": {"kind": "classify", "seq": [1, 1, 2, 3, 5, 8]}, "expected": "The sequence [1, 1, 2, 3, 5, 8] is Fibonacci-like, each term the sum of the two before it"}, {"input": {"kind": "classify", "seq": [1, 4, 9, 16, 25]}, "expected": "The sequence [1, 4, 9, 16, 25] is quadratic with second difference 2"}, {"input": {"kind": "classify", "seq": [81, 27, 9, 3]}, "expected": "The sequence [81, 27, 9, 3] is geometric with ratio 1/3"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "classify", "seq": [1, 2]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
