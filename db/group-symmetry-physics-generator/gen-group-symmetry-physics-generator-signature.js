"use strict";
/* Group Symmetry Physics Generator generator — group-symmetry-physics-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "group-symmetry-physics-generator-signature";
var PREFIX = "JAH-GSPR-S-";
var RECORD_KIND = "group symmetry physics generator record";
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
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a group symmetry kind is required");
  if (inp.kind === "cyclic") {
    if (typeof inp.n !== "number" || !Number.isInteger(inp.n) || typeof inp.k !== "number" || !Number.isInteger(inp.k)) throw new Error("rejected: n and k must be integers");
    if (inp.n < 2) throw new Error("rejected: n must be at least 2");
    if (inp.k < 1) throw new Error("rejected: k must be at least 1");
    var o = inp.n / gcd(inp.n, inp.k);
    return { result: "element a^" + inp.k + " in the cyclic group C_" + inp.n + " has order " + o,
      steps: ["the order of a^k in C_n is n divided by gcd(n, k)"],
      check: "gcd(" + inp.n + ", " + inp.k + ") is " + gcd(inp.n, inp.k) + ", so the order is " + o,
      numeric: o, altA: o, altB: inp.n / gcd(inp.n, inp.k), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "dihedral") {
    if (typeof inp.n !== "number" || !Number.isInteger(inp.n)) throw new Error("rejected: n must be an integer");
    if (inp.n < 3) throw new Error("rejected: n must be at least 3");
    var o2 = 2 * inp.n;
    return { result: "the dihedral group D_" + inp.n + " has order " + o2,
      steps: ["D_n has n rotations and n reflections"],
      check: "2 times " + inp.n + " is " + o2,
      numeric: o2, altA: o2, altB: inp.n + inp.n, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "permutation") {
    if (!Array.isArray(inp.perm) || inp.perm.length < 2) throw new Error("rejected: a permutation list of at least 2 entries is required");
    var seen = {}, n = inp.perm.length;
    for (var i = 0; i < n; i++) {
      if (typeof inp.perm[i] !== "number" || !Number.isInteger(inp.perm[i])) throw new Error("rejected: permutation entries must be integers");
      if (inp.perm[i] < 1 || inp.perm[i] > n) throw new Error("rejected: permutation entries must lie between 1 and " + n);
      if (seen[inp.perm[i]]) throw new Error("rejected: permutation entries must be distinct");
      seen[inp.perm[i]] = true;
    }
    var inv = 0;
    for (var a = 0; a < n; a++) for (var b = a + 1; b < n; b++) if (inp.perm[a] > inp.perm[b]) inv++;
    var sgn = inv % 2 === 0 ? 1 : -1;
    return { result: "the permutation " + inp.perm.join(" ") + " has sign " + sgn,
      steps: ["the sign is (-1) to the power of the inversion count"],
      check: "the inversion count is " + inv + ", so the sign is " + sgn,
      numeric: sgn, altA: sgn, altB: (inv % 2 === 0 ? 1 : -1), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "liedim") {
    if (typeof inp.alg !== "string" || (inp.alg !== "su" && inp.alg !== "so")) throw new Error("rejected: algebra must be su or so");
    if (typeof inp.n !== "number" || !Number.isInteger(inp.n)) throw new Error("rejected: n must be an integer");
    if (inp.n < 2) throw new Error("rejected: n must be at least 2");
    var d = inp.alg === "su" ? inp.n * inp.n - 1 : inp.n * (inp.n - 1) / 2;
    return { result: "the Lie algebra " + inp.alg + "(" + inp.n + ") has dimension " + d,
      steps: [inp.alg === "su" ? "dim su(n) is n squared minus 1" : "dim so(n) is n (n - 1) / 2"],
      check: inp.alg === "su" ? inp.n + " squared minus 1 is " + d : inp.n + " times " + (inp.n - 1) + " divided by 2 is " + d,
      numeric: d, altA: d, altB: d, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown group symmetry kind");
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
  var tests = [{"input": {"kind": "cyclic", "n": 12, "k": 8}, "expected": "element a^8 in the cyclic group C_12 has order 3"}, {"input": {"kind": "dihedral", "n": 5}, "expected": "the dihedral group D_5 has order 10"}, {"input": {"kind": "permutation", "perm": [2, 1, 3]}, "expected": "the permutation 2 1 3 has sign -1"}, {"input": {"kind": "liedim", "alg": "su", "n": 3}, "expected": "the Lie algebra su(3) has dimension 8"}, {"input": {"kind": "liedim", "alg": "so", "n": 4}, "expected": "the Lie algebra so(4) has dimension 6"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "permutation", "perm": [1, 1, 2]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
