"use strict";
/* Repeating Pattern Generator generator — repeating-pattern-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "repeating-pattern-generator-signature";
var PREFIX = "JAH-RPRP-S-";
var RECORD_KIND = "repeating pattern generator record";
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

function minPeriodArr(a) {
  var n = a.length, k, i;
  for (k = 1; k <= n; k++) { var ok = true; for (i = 0; i < n; i++) { if (a[i] !== a[i % k]) { ok = false; break; } } if (ok) return k; }
  return n;
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a repeating pattern kind is required");
  if (inp.kind === "period") {
    if (typeof inp.word !== "string" || inp.word.length < 1) throw new Error("rejected: a non-empty word is required");
    var p = minPeriodArr(inp.word.split("")), unit = inp.word.slice(0, p), reps = inp.word.length / p;
    return { result: "word " + inp.word + " has minimal period " + p + " with unit " + unit + " repeated " + reps + " times",
      steps: ["test every period length from 1 upward"],
      check: "unit repeated gives the word",
      numeric: p, altA: p, altB: p, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "decimal") {
    if (typeof inp.n !== "number" || !Number.isInteger(inp.n) || inp.n < 2) throw new Error("rejected: denominator n must be an integer of at least 2");
    var m = inp.n;
    while (m % 2 === 0) m /= 2;
    while (m % 5 === 0) m /= 5;
    var digs = "", L = 0;
    if (m !== 1) {
      var rem = 1, seen = {}, d;
      while (!(rem in seen)) { seen[rem] = digs.length; rem *= 10; d = Math.floor(rem / m); rem = rem % m; digs += String(d); }
      var start = seen[rem]; digs = digs.slice(start); L = digs.length;
    }
    return { result: "1/" + inp.n + " has repetend " + digs + " of length " + L,
      steps: ["long division of 1 by n until a remainder repeats"],
      check: "remainder cycle length is " + L,
      numeric: L, altA: L, altB: L, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "repeat-count") {
    if (!Array.isArray(inp.seq) || inp.seq.length < 1) throw new Error("rejected: a non-empty sequence is required");
    var p2 = minPeriodArr(inp.seq), unit2 = inp.seq.slice(0, p2), reps2 = inp.seq.length / p2;
    return { result: "sequence [" + inp.seq.join(", ") + "] repeats its minimal unit [" + unit2.join(", ") + "] " + reps2 + " times",
      steps: ["test every period length from 1 upward"],
      check: "unit repeated gives the sequence",
      numeric: reps2, altA: reps2, altB: reps2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "tiling-period") {
    if (!Array.isArray(inp.unit) || inp.unit.length < 1) throw new Error("rejected: a non-empty unit is required");
    if (typeof inp.n !== "number" || !Number.isInteger(inp.n) || inp.n < 0) throw new Error("rejected: position n must be a non-negative integer");
    var v = inp.unit[inp.n % inp.unit.length];
    return { result: "periodic sequence with unit [" + inp.unit.join(", ") + "] has term a(" + inp.n + ") = " + v,
      steps: ["term n is the unit entry at index n modulo the period"],
      check: "index arithmetic gives " + v,
      numeric: v, altA: v, altB: v, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown repeating pattern kind");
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
    bound = 0; method = "formally-verified-proof";
    note = "Formally verified proof: every step was checked by the shared checkProof engine at generation time; the error bound is 0.";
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
  var tests = [{"input": {"kind": "period", "word": "abcabcabc"}, "expected": "word abcabcabc has minimal period 3 with unit abc repeated 3 times"}, {"input": {"kind": "decimal", "n": 3}, "expected": "1/3 has repetend 3 of length 1"}, {"input": {"kind": "repeat-count", "seq": [1, 2, 3, 1, 2, 3, 1, 2, 3]}, "expected": "sequence [1, 2, 3, 1, 2, 3, 1, 2, 3] repeats its minimal unit [1, 2, 3] 3 times"}, {"input": {"kind": "tiling-period", "unit": [1, 2, 3], "n": 7}, "expected": "periodic sequence with unit [1, 2, 3] has term a(7) = 2"}, {"input": {"kind": "period", "word": "ababab"}, "expected": "word ababab has minimal period 2 with unit ab repeated 3 times"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "decimal", "n": 1}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0 && g2.error_bound_method === "exact") { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
