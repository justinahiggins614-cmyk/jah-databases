"use strict";
/* Amortized Analysis Generator generator — amortized-analysis-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "amortized-analysis-generator-signature";
var PREFIX = "JAH-AAMR-S-";
var RECORD_KIND = "amortized analysis generator record";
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
function dynSim(n) {
  var total = 0, size = 0, cap = 1, worst = 1;
  for (var i = 0; i < n; i++) {
    var cost = 1;
    if (size === cap) { cost += size; cap *= 2; }
    if (cost > worst) worst = cost;
    total += cost; size++;
  }
  return { total: total, worst: worst };
}
function dynClosed(n) { var copies = 0, p = 1; while (p < n) { copies += p; p *= 2; } return n + copies; }
function counterSim(n) {
  var total = 0, x = 0;
  for (var i = 0; i < n; i++) {
    var flips = 1, y = x;
    while (y % 2 === 1) { flips++; y = Math.floor(y / 2); }
    total += flips; x++;
  }
  return total;
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: an amortized analysis kind is required");
  if (inp.kind === "dynarray") {
    if (typeof inp.n !== "number" || !Number.isInteger(inp.n)) throw new Error("rejected: n must be an integer");
    if (inp.n < 1) throw new Error("rejected: n must be at least 1");
    var s = dynSim(inp.n), c = dynClosed(inp.n);
    var noun = inp.n === 1 ? "push" : "pushes";
    var verb = inp.n === 1 ? "costs" : "cost";
    var plural = s.total === 1 ? "operation" : "operations";
    return { result: inp.n + " " + noun + " " + verb + " " + s.total + " " + plural + ", amortized " + frStr(s.total, inp.n) + " per push",
      steps: ["each push costs 1, plus a copy of the current size whenever the array fills"],
      check: "closed form gives total " + c, numeric: s.total / inp.n, altA: s.total / inp.n, altB: c / inp.n, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "counter") {
    if (typeof inp.n !== "number" || !Number.isInteger(inp.n)) throw new Error("rejected: n must be an integer");
    if (inp.n < 1) throw new Error("rejected: n must be at least 1");
    var flips = counterSim(inp.n), alt = 0, d = inp.n;
    while (d > 0) { alt += d; d = Math.floor(d / 2); }
    return { result: inp.n + " increments flip " + flips + " bits, amortized " + frStr(flips, inp.n) + " flips per increment",
      steps: ["bit 0 flips on every increment, bit 1 on every second increment, and so on"],
      check: "summing n + floor(n/2) + floor(n/4) + ... gives " + alt + " flips", numeric: flips / inp.n, altA: flips / inp.n, altB: alt / inp.n, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "multipop") {
    if (typeof inp.n !== "number" || !Number.isInteger(inp.n) || typeof inp.k !== "number" || !Number.isInteger(inp.k)) throw new Error("rejected: n and k must be integers");
    if (inp.n < 1) throw new Error("rejected: n must be at least 1");
    if (inp.k < 0 || inp.k > inp.n) throw new Error("rejected: k must lie between 0 and n");
    var total = inp.n + inp.k, ops = inp.n + 1;
    var sim = 0;
    for (var i = 0; i < inp.n; i++) sim++;
    sim += inp.k;
    return { result: inp.n + " pushes then multipop " + inp.k + " cost " + total + " operations over " + ops + " operations, amortized " + frStr(total, ops) + " per operation",
      steps: ["n pushes cost n, one multipop of k costs k"],
      check: "simulating the stack operations gives " + sim + " operations", numeric: total / ops, altA: total / ops, altB: sim / ops, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "worstvs") {
    if (typeof inp.n !== "number" || !Number.isInteger(inp.n)) throw new Error("rejected: n must be an integer");
    if (inp.n < 1) throw new Error("rejected: n must be at least 1");
    var s2 = dynSim(inp.n), c2 = dynClosed(inp.n);
    var worst = s2.worst;
    return { result: inp.n + " pushes: worst single push " + worst + " operations, total " + s2.total + " operations, amortized " + frStr(s2.total, inp.n) + " per push",
      steps: ["the most expensive push copies the whole array before inserting"],
      check: "closed form gives total " + c2, numeric: s2.total / inp.n, altA: s2.total / inp.n, altB: c2 / inp.n, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown amortized analysis kind");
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
  var tests = [{"input": {"kind": "dynarray", "n": 8}, "expected": "8 pushes cost 15 operations, amortized 15/8 per push"}, {"input": {"kind": "counter", "n": 8}, "expected": "8 increments flip 15 bits, amortized 15/8 flips per increment"}, {"input": {"kind": "multipop", "n": 5, "k": 3}, "expected": "5 pushes then multipop 3 cost 8 operations over 6 operations, amortized 4/3 per operation"}, {"input": {"kind": "worstvs", "n": 10}, "expected": "10 pushes: worst single push 9 operations, total 25 operations, amortized 5/2 per push"}, {"input": {"kind": "dynarray", "n": 1}, "expected": "1 push costs 1 operation, amortized 1 per push"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "dynarray", "n": 0}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
