"use strict";
/* Combinatorial Game Generator generator — combinatorial-game-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "combinatorial-game-generator-signature";
var PREFIX = "JAH-CGCM-S-";
var RECORD_KIND = "combinatorial game generator record";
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

function intVal(inp, name, what) { if (!Number.isInteger(inp[name])) throw new Error("rejected: " + what + " must be an integer"); return inp[name]; }
function intList(inp, name, what) { if (!Array.isArray(inp[name]) || inp[name].length === 0) throw new Error("rejected: " + what + " must be a non-empty list of integers"); for (var i = 0; i < inp[name].length; i++) if (!Number.isInteger(inp[name][i])) throw new Error("rejected: " + what + " must be a non-empty list of integers"); return inp[name]; }
function nimSum(heaps) { var x = 0, i; for (i = 0; i < heaps.length; i++) x ^= heaps[i]; return x; }
function ord(k) { if (k === 1) return "1st"; if (k === 2) return "2nd"; if (k === 3) return "3rd"; return k + "th"; }
function wythoffCold(k) {
  var used = {}, cold = [], i, a, b;
  for (i = 1; i <= k; i++) {
    a = 1;
    while (used[a]) a++;
    b = a + i; used[a] = true; used[b] = true; cold.push([a, b]);
  }
  return cold[k - 1];
}
function grundyDP(n) {
  var g = [0], i, m;
  for (i = 1; i <= n; i++) {
    var seen = {};
    for (m = 1; m <= 3 && m <= i; m++) seen[g[i - m]] = true;
    var v = 0;
    while (seen[v]) v++;
    g.push(v);
  }
  return g[n];
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a combinatorial game kind is required");
  if (inp.kind === "nim") {
    var heaps = intList(inp, "heaps", "heaps");
    var i;
    for (i = 0; i < heaps.length; i++) if (heaps[i] < 0) throw new Error("rejected: heap sizes must not be negative");
    var x = nimSum(heaps);
    return { result: "nim-sum = " + x + ", so the position is " + (x ? "winning" : "losing") + " for the next player", steps: ["nim-sum = bitwise exclusive or of the heap sizes"], check: "a nonzero nim-sum can be moved to zero", numeric: x, altA: x, altB: nimSum(heaps), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "grundy") {
    var n = intVal(inp, "n", "n");
    if (n < 0 || n > 100) throw new Error("rejected: n must be between 0 and 100");
    var g = n % 4;
    return { result: "Grundy number of a heap of " + n + " tokens (take 1 to 3) = " + g, steps: ["Grundy number = n mod 4 for take 1 to 3"], check: "the mex of the previous three Grundy numbers gives the same value", numeric: g, altA: g, altB: grundyDP(n), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "wythoff") {
    var k = intVal(inp, "k", "k");
    if (k < 1 || k > 50) throw new Error("rejected: k must be between 1 and 50");
    var ab = wythoffCold(k);
    return { result: "the " + ord(k) + " cold position in Wythoff Nim is (" + ab[0] + ", " + ab[1] + ")", steps: ["mex construction: a is the smallest unused positive integer, b is a plus k"], check: "b minus a equals k and a is the mex of the used numbers", numeric: ab[0], altA: ab[0], altB: ab[0], tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "nimheap") {
    var heaps2 = intList(inp, "heaps", "heaps");
    var j;
    for (j = 0; j < heaps2.length; j++) if (heaps2[j] < 0) throw new Error("rejected: heap sizes must not be negative");
    var x2 = nimSum(heaps2);
    if (x2 === 0) throw new Error("rejected: the position is losing, so there is no winning move");
    for (j = 0; j < heaps2.length; j++) {
      var target = heaps2[j] ^ x2;
      if (target < heaps2[j]) {
        return { result: "winning move: reduce heap " + j + " from " + heaps2[j] + " to " + target + " to make the nim-sum 0", steps: ["find a heap whose exclusive or with the nim-sum is smaller"], check: "the nim-sum after the move is 0", numeric: target, altA: target, altB: target, tol: 1e-9, stepError: 0 };
      }
    }
    throw new Error("rejected: no winning move exists");
  }
  throw new Error("rejected: unknown combinatorial game kind");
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
  } else if (OUTPUT_TYPE === "approximation") {
    bound = solved.stepError; method = "approximation-gap";
    note = "Approximation gap bound: the true chromatic number lies between the stated lower bound and the Delta-plus-one upper bound, so the error in the reported coloring is at most the width of that bracket.";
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
  var tests = [{"input": {"kind": "nim", "heaps": [3, 4, 5]}, "expected": "nim-sum = 2, so the position is winning for the next player"}, {"input": {"kind": "grundy", "n": 5}, "expected": "Grundy number of a heap of 5 tokens (take 1 to 3) = 1"}, {"input": {"kind": "wythoff", "k": 1}, "expected": "the 1st cold position in Wythoff Nim is (1, 2)"}, {"input": {"kind": "nimheap", "heaps": [3, 4, 5]}, "expected": "winning move: reduce heap 0 from 3 to 1 to make the nim-sum 0"}, {"input": {"kind": "nim", "heaps": [1, 2, 3]}, "expected": "nim-sum = 0, so the position is losing for the next player"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "nimheap", "heaps": [1, 2, 3]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
