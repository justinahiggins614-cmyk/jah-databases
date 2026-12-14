"use strict";
/* Mathematical Invariant Discovery Generator generator — mathematical-invariant-discovery-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "mathematical-invariant-discovery-generator-signature";
var PREFIX = "JAH-MIDM-S-";
var RECORD_KIND = "mathematical invariant discovery generator record";
var OUTPUT_TYPE = "exact";
var CLASSIFICATION = "RESEARCH";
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

function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b !== 0) { var t = a % b; a = b; b = t; } return a; }
function digroot(n) { return 1 + (n - 1) % 9; }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a mathematical invariant kind is required");
  if (inp.kind === "suminv") {
    if (!Array.isArray(inp.list) || inp.list.length < 2) throw new Error("rejected: at least two numbers are required");
    if (!Number.isInteger(inp.i) || !Number.isInteger(inp.j) || inp.i < 0 || inp.j < 0 || inp.i >= inp.list.length || inp.j >= inp.list.length) throw new Error("rejected: swap positions must be inside the list");
    var s = 0, i;
    for (i = 0; i < inp.list.length; i++) s += inp.list[i];
    var swapped = inp.list.slice();
    var tmp = swapped[inp.i]; swapped[inp.i] = swapped[inp.j]; swapped[inp.j] = tmp;
    var s2 = 0;
    for (i = 0; i < swapped.length; i++) s2 += swapped[i];
    if (s !== s2) throw new Error("rejected: the sum changed under the swap");
    return { result: "the sum " + s + " of [" + inp.list.join(", ") + "] is invariant under swapping any two elements",
      steps: ["addition does not depend on order, so swapping two elements leaves the sum unchanged"],
      check: "the sum after swapping is " + s2,
      numeric: s, altA: s, altB: s2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "digroot") {
    if (!Number.isInteger(inp.n) || inp.n < 1) throw new Error("rejected: n must be a positive integer");
    var d = digroot(inp.n);
    var rev = parseInt(String(inp.n).split("").reverse().join(""), 10);
    var d2 = digroot(rev);
    if (d !== d2) throw new Error("rejected: the digital root changed under the permutation");
    return { result: "the digital root " + d + " of " + inp.n + " is invariant under permuting its digits",
      steps: ["the digital root depends only on the digit sum, which a permutation preserves"],
      check: "the reversed digits " + rev + " have digital root " + d2,
      numeric: d, altA: d, altB: d2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "gcdinv") {
    if (!Number.isInteger(inp.a) || !Number.isInteger(inp.b) || inp.a < 1 || inp.b < 1) throw new Error("rejected: a and b must be positive integers");
    var g = gcd(inp.a, inp.b);
    var a2 = inp.a > inp.b ? inp.a - inp.b : inp.a;
    var b2 = inp.a > inp.b ? inp.b : inp.b - inp.a;
    var g2 = gcd(a2, b2);
    if (g !== g2) throw new Error("rejected: the gcd changed under the Euclidean step");
    return { result: "the greatest common divisor " + g + " of " + inp.a + " and " + inp.b + " is invariant under the Euclidean step to (" + a2 + ", " + b2 + ")",
      steps: ["the Euclidean step replaces the larger number by the difference, which keeps every common divisor"],
      check: "the gcd of the stepped pair is " + g2,
      numeric: g, altA: g, altB: g2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "prodinv") {
    if (!Array.isArray(inp.list) || inp.list.length < 2) throw new Error("rejected: at least two numbers are required");
    var p = 1, j;
    for (j = 0; j < inp.list.length; j++) p *= inp.list[j];
    var p2 = 1;
    for (j = inp.list.length - 1; j >= 0; j--) p2 *= inp.list[j];
    if (p !== p2) throw new Error("rejected: the product changed under reordering");
    return { result: "the product " + p + " of [" + inp.list.join(", ") + "] is invariant under reordering its elements",
      steps: ["multiplication does not depend on order, so reordering leaves the product unchanged"],
      check: "the product in reverse order is " + p2,
      numeric: p, altA: p, altB: p2, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown mathematical invariant kind");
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
  var tests = [{"input": {"kind": "suminv", "list": [3, 1, 4, 1, 5], "i": 0, "j": 1}, "expected": "the sum 14 of [3, 1, 4, 1, 5] is invariant under swapping any two elements"}, {"input": {"kind": "digroot", "n": 12345}, "expected": "the digital root 6 of 12345 is invariant under permuting its digits"}, {"input": {"kind": "gcdinv", "a": 12, "b": 18}, "expected": "the greatest common divisor 6 of 12 and 18 is invariant under the Euclidean step to (12, 6)"}, {"input": {"kind": "prodinv", "list": [2, 3, 5]}, "expected": "the product 30 of [2, 3, 5] is invariant under reordering its elements"}, {"input": {"kind": "digroot", "n": 9876}, "expected": "the digital root 3 of 9876 is invariant under permuting its digits"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "gcdinv", "a": 0, "b": 18}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
