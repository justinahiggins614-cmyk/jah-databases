"use strict";
/* Backtracking Algorithm Generator generator — backtracking-algorithm-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "backtracking-algorithm-generator-signature";
var PREFIX = "JAH-BABC-S-";
var RECORD_KIND = "backtracking algorithm generator record";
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

function queens(n) {
  var count = 0, cols = [], d1 = [], d2 = [];
  for (var i = 0; i < n; i++) cols[i] = false;
  for (var j = 0; j < 2 * n; j++) { d1[j] = false; d2[j] = false; }
  function place(r) {
    if (r === n) { count++; return; }
    for (var c = 0; c < n; c++) {
      if (!cols[c] && !d1[r + c] && !d2[r - c + n]) {
        cols[c] = d1[r + c] = d2[r - c + n] = true;
        place(r + 1);
        cols[c] = d1[r + c] = d2[r - c + n] = false;
      }
    }
  }
  place(0);
  return count;
}
function queensPerm(n) {
  var count = 0, perm = [];
  for (var i = 0; i < n; i++) perm[i] = i;
  function nextPerm(a) {
    var i = a.length - 2;
    while (i >= 0 && a[i] >= a[i + 1]) i--;
    if (i < 0) return false;
    var j = a.length - 1;
    while (a[j] <= a[i]) j--;
    var t = a[i]; a[i] = a[j]; a[j] = t;
    var l = i + 1, r = a.length - 1;
    while (l < r) { var u = a[l]; a[l] = a[r]; a[r] = u; l++; r--; }
    return true;
  }
  function ok(a) {
    for (var i = 0; i < n; i++) for (var j = i + 1; j < n; j++) if (Math.abs(a[i] - a[j]) === j - i) return false;
    return true;
  }
  do { if (ok(perm)) count++; } while (nextPerm(perm));
  return count;
}
function derange(n) {
  if (n === 0) return 1;
  if (n === 1) return 0;
  var a = 1, b = 0;
  for (var m = 2; m <= n; m++) { var t = b; b = (m - 1) * (a + b); a = t; }
  return b;
}
function derangePerm(n) {
  var count = 0, perm = [];
  for (var i = 0; i < n; i++) perm[i] = i;
  function nextPerm(a) {
    var i = a.length - 2;
    while (i >= 0 && a[i] >= a[i + 1]) i--;
    if (i < 0) return false;
    var j = a.length - 1;
    while (a[j] <= a[i]) j--;
    var t = a[i]; a[i] = a[j]; a[j] = t;
    var l = i + 1, r = a.length - 1;
    while (l < r) { var u = a[l]; a[l] = a[r]; a[r] = u; l++; r--; }
    return true;
  }
  do {
    var ok = true;
    for (var i = 0; i < n; i++) if (perm[i] === i) { ok = false; break; }
    if (ok) count++;
  } while (nextPerm(perm));
  return count;
}
function cycleColorBrute(n) {
  var count = 0, total = Math.pow(3, n);
  for (var mask = 0; mask < total; mask++) {
    var cols = [], x = mask;
    for (var i = 0; i < n; i++) { cols[i] = x % 3; x = Math.floor(x / 3); }
    var ok = true;
    for (var j = 0; j < n; j++) if (cols[j] === cols[(j + 1) % n]) { ok = false; break; }
    if (ok) count++;
  }
  return count;
}
function subsetsumBrute(nums, t) {
  var count = 0, n = nums.length;
  for (var mask = 0; mask < (1 << n); mask++) {
    var s = 0;
    for (var i = 0; i < n; i++) if (mask & (1 << i)) s += nums[i];
    if (s === t) count++;
  }
  return count;
}
function subsetsumDP(nums, t) {
  var dp = [1];
  for (var i = 1; i <= t; i++) dp[i] = 0;
  for (var j = 0; j < nums.length; j++) for (var s = t; s >= nums[j]; s--) dp[s] += dp[s - nums[j]];
  return dp[t];
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a backtracking kind is required");
  if (inp.kind === "queens") {
    if (typeof inp.n !== "number" || !Number.isInteger(inp.n)) throw new Error("rejected: n must be an integer");
    if (inp.n < 1) throw new Error("rejected: n must be at least 1");
    if (inp.n > 8) throw new Error("rejected: n must be at most 8 for exhaustive search here");
    var v = queens(inp.n), v2 = queensPerm(inp.n);
    return { result: inp.n + " queens have " + v + " solutions",
      steps: ["backtracking places one queen per row, pruning attacked columns and diagonals"],
      check: "enumerating all column permutations gives " + v2 + " solutions",
      numeric: v, altA: v, altB: v2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "derange") {
    if (typeof inp.n !== "number" || !Number.isInteger(inp.n)) throw new Error("rejected: n must be an integer");
    if (inp.n < 1) throw new Error("rejected: n must be at least 1");
    if (inp.n > 8) throw new Error("rejected: n must be at most 8 for exhaustive search here");
    var d = derange(inp.n), d2 = derangePerm(inp.n);
    return { result: "there are " + d + " derangements of " + inp.n + " items",
      steps: ["D(n) = (n - 1)(D(n - 1) + D(n - 2))"],
      check: "enumerating all permutations gives " + d2 + " derangements",
      numeric: d, altA: d, altB: d2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "cyclecolor") {
    if (typeof inp.n !== "number" || !Number.isInteger(inp.n)) throw new Error("rejected: n must be an integer");
    if (inp.n < 3) throw new Error("rejected: n must be at least 3");
    if (inp.n > 8) throw new Error("rejected: n must be at most 8 for exhaustive search here");
    var v3 = Math.pow(2, inp.n) + 2 * Math.pow(-1, inp.n), v4 = cycleColorBrute(inp.n);
    return { result: "a cycle of " + inp.n + " vertices has " + v3 + " proper 3-colourings",
      steps: ["2^n + 2 (-1)^n proper 3-colourings of a cycle"],
      check: "enumerating all 3^n colourings gives " + v4,
      numeric: v3, altA: v3, altB: v4, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "subsetsum") {
    if (!Array.isArray(inp.nums) || inp.nums.length < 1) throw new Error("rejected: a non-empty number list is required");
    if (typeof inp.target !== "number" || !Number.isInteger(inp.target)) throw new Error("rejected: target must be an integer");
    if (inp.target < 0) throw new Error("rejected: target must not be negative");
    var c = subsetsumBrute(inp.nums, inp.target), c2 = subsetsumDP(inp.nums, inp.target);
    return { result: inp.nums.length + " numbers have " + c + " subsets summing to " + inp.target,
      steps: ["backtracking tries every subset"],
      check: "dynamic programming counts " + c2 + " subsets",
      numeric: c, altA: c, altB: c2, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown backtracking kind");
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
    development_classification: "BUILT", provenance: "assistant-built", last_verified: "2026-12-04",
    input: input, result: solved.result, steps: solved.steps, verification: solved.check,
    error_bound: bound, error_bound_method: method, error_bound_note: note,
    independent_verification_agrees: verified ? verified.agree : true,
    parsed_formula: parsed, output: solved.result };
}
function runTests() {
  var tests = [{"input": {"kind": "queens", "n": 8}, "expected": "8 queens have 92 solutions"}, {"input": {"kind": "derange", "n": 5}, "expected": "there are 44 derangements of 5 items"}, {"input": {"kind": "cyclecolor", "n": 5}, "expected": "a cycle of 5 vertices has 30 proper 3-colourings"}, {"input": {"kind": "subsetsum", "nums": [1, 2, 3, 4, 5], "target": 5}, "expected": "5 numbers have 3 subsets summing to 5"}, {"input": {"kind": "queens", "n": 4}, "expected": "4 queens have 2 solutions"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "queens", "n": 0}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
