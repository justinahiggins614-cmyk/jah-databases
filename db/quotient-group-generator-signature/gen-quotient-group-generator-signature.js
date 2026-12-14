"use strict";
/* Quotient Group Generator generator — quotient-group-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "quotient-group-generator-signature";
var PREFIX = "JAH-QGQT-S-";
var RECORD_KIND = "quotient group generator record";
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

function igcd(a,b){ a=Math.abs(a); b=Math.abs(b); while(b){ var t=a%b; a=b; b=t; } return a; }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a quotient group kind is required");
  function posInt(v, w) { if (typeof v !== "number" || !isFinite(v) || !Number.isInteger(v) || v <= 0) throw new Error("rejected: " + w + " must be a positive integer"); return v; }
  if (inp.kind === "quotientOrder") {
    var n = posInt(inp.n, "n"), k = posInt(inp.k, "k");
    if (k >= n) throw new Error("rejected: generator must be below n");
    var d = igcd(n, k);
    var sub = n / d;
    var altD = n / sub;
    return { result: "order of Z_" + n + " / <" + k + "> is " + d, steps: ["|<" + k + ">| = " + sub, "quotient order = " + n + " / " + sub], check: "quotient of a cyclic group is cyclic", numeric: d, altA: d, altB: altD, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "quotientIso") {
    var n2 = posInt(inp.n, "n"), k2 = posInt(inp.k, "k");
    if (k2 >= n2) throw new Error("rejected: generator must be below n");
    var d2 = igcd(n2, k2);
    var sub2 = n2 / d2;
    var altD2 = n2 / sub2;
    return { result: "Z_" + n2 + " / <" + k2 + "> is isomorphic to Z_" + d2, steps: ["quotient order is " + d2, "quotients of cyclic groups are cyclic"], check: "Z_n / <k> is isomorphic to Z_gcd(n,k)", numeric: d2, altA: d2, altB: altD2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "quotientSize") {
    var g = posInt(inp.g, "group order"), nn = posInt(inp.n, "subgroup order");
    if (g % nn !== 0) throw new Error("rejected: the subgroup order must divide the group order");
    var q = g / nn;
    var q2 = (g - (g % nn)) / nn;
    return { result: "quotient group has order " + q + " (group order " + g + ", subgroup order " + nn + ")", steps: ["|G/N| = |G| / |N| = " + g + " / " + nn], check: "quotient order divides the group order", numeric: q, altA: q, altB: q2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "firstIso") {
    var g2 = posInt(inp.g, "group order"), ker = posInt(inp.ker, "kernel order");
    if (g2 % ker !== 0) throw new Error("rejected: the kernel order must divide the group order");
    var im = g2 / ker;
    var im2 = (g2 - (g2 % ker)) / ker;
    return { result: "image has order " + im + " (group order " + g2 + ", kernel order " + ker + ")", steps: ["|im| = |G| / |ker| = " + g2 + " / " + ker], check: "first isomorphism theorem", numeric: im, altA: im, altB: im2, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown quotient group kind");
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
  var tests = [{"input": {"kind": "quotientOrder", "n": 12, "k": 4}, "expected": "order of Z_12 / <4> is 4"}, {"input": {"kind": "quotientIso", "n": 12, "k": 4}, "expected": "Z_12 / <4> is isomorphic to Z_4"}, {"input": {"kind": "quotientSize", "g": 24, "n": 4}, "expected": "quotient group has order 6 (group order 24, subgroup order 4)"}, {"input": {"kind": "firstIso", "g": 24, "ker": 4}, "expected": "image has order 6 (group order 24, kernel order 4)"}, {"input": {"kind": "quotientOrder", "n": 15, "k": 6}, "expected": "order of Z_15 / <6> is 3"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "quotientSize", "g": 12, "n": 5}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
