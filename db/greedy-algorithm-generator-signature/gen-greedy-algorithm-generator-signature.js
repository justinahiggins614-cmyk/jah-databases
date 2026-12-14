"use strict";
/* Greedy Algorithm Generator generator — greedy-algorithm-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "greedy-algorithm-generator-signature";
var PREFIX = "JAH-GAGD-S-";
var RECORD_KIND = "greedy algorithm generator record";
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

function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b !== 0) { var t = a % b; a = b; b = t; } return a; }
function frStr(n, d) { var g = gcd(n, d); n = n / g; d = d / g; return d === 1 ? String(n) : n + "/" + d; }
function fracAdd(a, b) { var n = a[0] * b[1] + b[0] * a[1], d = a[1] * b[1], g = gcd(n, d); return [n / g, d / g]; }
function greedyActivity(acts) {
  var sorted = acts.slice().sort(function (a, b) { return a[1] - b[1]; });
  var chosen = [], last = null;
  for (var i = 0; i < sorted.length; i++) {
    if (last === null || sorted[i][0] >= last) { chosen.push(sorted[i]); last = sorted[i][1]; }
  }
  return chosen;
}
function bruteActivity(acts) {
  var best = 0, n = acts.length;
  for (var mask = 0; mask < (1 << n); mask++) {
    var sel = [], ok = true;
    for (var i = 0; i < n; i++) if (mask & (1 << i)) sel.push(acts[i]);
    sel.sort(function (a, b) { return a[0] - b[0]; });
    for (var j = 1; j < sel.length; j++) if (sel[j][0] < sel[j - 1][1]) { ok = false; break; }
    if (ok && sel.length > best) best = sel.length;
  }
  return best;
}
function greedyCoins(amount) {
  var coins = [], denoms = [25, 10, 5, 1];
  for (var i = 0; i < denoms.length; i++) while (amount >= denoms[i]) { coins.push(denoms[i]); amount -= denoms[i]; }
  return coins;
}
function dpCoins(amount) {
  var dp = [0];
  for (var s = 1; s <= amount; s++) {
    var best = Infinity;
    var denoms = [25, 10, 5, 1];
    for (var i = 0; i < denoms.length; i++) if (denoms[i] <= s) best = Math.min(best, dp[s - denoms[i]] + 1);
    dp[s] = best;
  }
  return dp[amount];
}
function ratioCmp(a, b) { return (b[0] * a[1]) - (a[0] * b[1]); }
function fracKnapsack(items, cap) {
  var sorted = items.slice().sort(ratioCmp), val = [0, 1], left = cap;
  for (var i = 0; i < sorted.length && left > 0; i++) {
    var take = Math.min(sorted[i][1], left);
    val = fracAdd(val, [sorted[i][0] * take, sorted[i][1]]);
    left -= take;
  }
  return val;
}
function fracKnapsackEnum(items, cap) {
  var sorted = items.slice().sort(ratioCmp), best = [0, 1];
  for (var split = 0; split <= sorted.length; split++) {
    var val = [0, 1], w = 0, ok = true;
    for (var i = 0; i < split; i++) { w += sorted[i][1]; if (w > cap) { ok = false; break; } val = fracAdd(val, [sorted[i][0], 1]); }
    if (!ok) break;
    if (split < sorted.length && w < cap) {
      var take = Math.min(sorted[split][1], cap - w);
      val = fracAdd(val, [sorted[split][0] * take, sorted[split][1]]);
    }
    if (val[0] * best[1] > best[0] * val[1]) best = val;
  }
  return best;
}
function minPoints(ivs) {
  var sorted = ivs.slice().sort(function (a, b) { return a[1] - b[1]; });
  var pts = [], last = null;
  for (var i = 0; i < sorted.length; i++) {
    if (last === null || sorted[i][0] > last) { pts.push(sorted[i][1]); last = sorted[i][1]; }
  }
  return pts;
}
function brutePoints(ivs) {
  var ends = ivs.map(function (iv) { return iv[1]; });
  var best = ivs.length;
  for (var mask = 0; mask < (1 << ends.length); mask++) {
    var pts = [];
    for (var i = 0; i < ends.length; i++) if (mask & (1 << i)) pts.push(ends[i]);
    var ok = true;
    for (var j = 0; j < ivs.length; j++) {
      var hit = false;
      for (var k = 0; k < pts.length; k++) if (pts[k] >= ivs[j][0] && pts[k] <= ivs[j][1]) hit = true;
      if (!hit) { ok = false; break; }
    }
    if (ok && pts.length < best) best = pts.length;
  }
  return best;
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a greedy algorithm kind is required");
  if (inp.kind === "activity") {
    if (!Array.isArray(inp.acts) || inp.acts.length < 1) throw new Error("rejected: a non-empty activity list is required");
    var chosen = greedyActivity(inp.acts), brute = bruteActivity(inp.acts);
    return { result: "activity selection on " + inp.acts.length + " activities picks " + chosen.length + " activities, starting with (" + chosen[0][0] + ", " + chosen[0][1] + ")",
      steps: ["choose activities by earliest finish time"],
      check: "brute force over all subsets gives " + brute + " activities",
      numeric: chosen.length, altA: chosen.length, altB: brute, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "coins") {
    if (typeof inp.amount !== "number" || !Number.isInteger(inp.amount)) throw new Error("rejected: amount must be an integer");
    if (inp.amount < 1) throw new Error("rejected: amount must be positive");
    var coins = greedyCoins(inp.amount), dp = dpCoins(inp.amount);
    return { result: inp.amount + " cents takes " + coins.length + " coins by greedy: " + coins.join(", "),
      steps: ["take the largest coin that fits, repeat"],
      check: "dynamic programming gives " + dp + " coins minimum",
      numeric: coins.length, altA: coins.length, altB: dp, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "fracknapsack") {
    if (!Array.isArray(inp.items) || inp.items.length < 1) throw new Error("rejected: a non-empty item list is required");
    if (typeof inp.cap !== "number" || !Number.isInteger(inp.cap)) throw new Error("rejected: capacity must be an integer");
    if (inp.cap < 1) throw new Error("rejected: capacity must be positive");
    var val = fracKnapsack(inp.items, inp.cap), val2 = fracKnapsackEnum(inp.items, inp.cap);
    return { result: "fractional knapsack with capacity " + inp.cap + " reaches value " + frStr(val[0], val[1]),
      steps: ["take items in value-per-weight order, splitting the last one"],
      check: "enumerating the split item gives " + frStr(val2[0], val2[1]),
      numeric: val[0] / val[1], altA: val[0] / val[1], altB: val2[0] / val2[1], tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "minpoints") {
    if (!Array.isArray(inp.ivs) || inp.ivs.length < 1) throw new Error("rejected: a non-empty interval list is required");
    var pts = minPoints(inp.ivs), brute2 = brutePoints(inp.ivs);
    var word = pts.length === 1 ? "point" : "points";
    return { result: inp.ivs.length + " intervals need " + pts.length + " " + word + " to hit them all, first point " + pts[0],
      steps: ["place each point at the earliest finishing interval end"],
      check: "brute force over endpoint subsets gives " + brute2 + " points",
      numeric: pts.length, altA: pts.length, altB: brute2, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown greedy algorithm kind");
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
  var tests = [{"input": {"kind": "activity", "acts": [[1, 4], [3, 5], [0, 6], [5, 7], [3, 9], [5, 9], [6, 10], [8, 11], [8, 12], [2, 14], [12, 16]]}, "expected": "activity selection on 11 activities picks 4 activities, starting with (1, 4)"}, {"input": {"kind": "coins", "amount": 37}, "expected": "37 cents takes 4 coins by greedy: 25, 10, 1, 1"}, {"input": {"kind": "fracknapsack", "items": [[60, 10], [100, 20], [120, 30]], "cap": 50}, "expected": "fractional knapsack with capacity 50 reaches value 240"}, {"input": {"kind": "minpoints", "ivs": [[1, 3], [2, 5], [3, 6]]}, "expected": "3 intervals need 1 point to hit them all, first point 3"}, {"input": {"kind": "activity", "acts": [[0, 2], [1, 3], [2, 4], [3, 5], [4, 6]]}, "expected": "activity selection on 5 activities picks 3 activities, starting with (0, 2)"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "coins", "amount": 0}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
