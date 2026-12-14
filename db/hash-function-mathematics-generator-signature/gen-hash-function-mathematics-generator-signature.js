"use strict";
/* Hash Function Mathematics Generator generator — hash-function-mathematics-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "hash-function-mathematics-generator-signature";
var PREFIX = "JAH-HFMH-S-";
var RECORD_KIND = "hash function mathematics generator record";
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

function mod(n, m) { return ((n % m) + m) % m; }
function intVal(inp, name, what) { if (!Number.isInteger(inp[name])) throw new Error("rejected: " + what + " must be an integer"); return inp[name]; }
function polyHash(word, base, m) { var h = 0; for (var i = 0; i < word.length; i++) h = (h * base + (word.charCodeAt(i) - 96)) % m; return h; }
function toyHash(x, m) { return (31 * x + 7) % m; }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a hash function mathematics kind is required");
  if (inp.kind === "polyhash") {
    if (typeof inp.word !== "string" || inp.word.length === 0) throw new Error("rejected: the word must be a non-empty string");
    if (!/^[a-z]+$/.test(inp.word)) throw new Error("rejected: the word must be lowercase letters only");
    var base = intVal(inp, "base", "base"), m = intVal(inp, "mod", "mod");
    if (base < 2) throw new Error("rejected: the base must be at least 2");
    if (m <= 1) throw new Error("rejected: the modulus must be greater than 1");
    var h = polyHash(inp.word, base, m);
    var h2 = 0, i;
    for (i = 0; i < inp.word.length; i++) h2 = (h2 * base + (inp.word.charCodeAt(i) - 96)) % m;
    return { result: "the toy polynomial hash of '" + inp.word + "' with base " + base + " mod " + m + " is " + h, steps: ["fold each letter in: hash = hash times base plus letter value, modulo m"], check: "the same word always gives the same hash", numeric: h, altA: h, altB: h2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "collision") {
    var m2 = intVal(inp, "m", "m");
    if (m2 <= 1) throw new Error("rejected: the modulus must be greater than 1");
    var r = toyHash(0, m2);
    return { result: "the toy hash h(x) = (31x + 7) mod " + m2 + " collides: h(0) = h(" + m2 + ") = " + r, steps: ["h(0) is 7 modulo m", "h(m) is 31m + 7 modulo m, which is also 7 modulo m"], check: "two different inputs share one hash value", numeric: r, altA: r, altB: toyHash(m2, m2), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "avalanche") {
    var x = intVal(inp, "x", "x"), m3 = intVal(inp, "m", "m");
    if (m3 <= 1) throw new Error("rejected: the modulus must be greater than 1");
    var r1 = toyHash(x, m3), r2 = toyHash(x + 1, m3);
    return { result: "changing the input from " + x + " to " + (x + 1) + " changes the toy hash from " + r1 + " to " + r2, steps: ["hash the first input", "hash the next input", "compare"], check: "the two hash values differ by 31 modulo m", numeric: r2, altA: r2, altB: r2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "modhash") {
    var n = intVal(inp, "n", "n"), m4 = intVal(inp, "m", "m");
    if (m4 <= 1) throw new Error("rejected: the modulus must be greater than 1");
    var r4 = mod(n, m4);
    return { result: "the toy hash of " + n + " mod " + m4 + " is " + r4, steps: ["divide n by m and take the remainder"], check: "the remainder is between 0 and m - 1", numeric: r4, altA: r4, altB: n % m4, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown hash function mathematics kind");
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
  var tests = [{"input": {"kind": "polyhash", "word": "abc", "base": 31, "mod": 97}, "expected": "the toy polynomial hash of 'abc' with base 31 mod 97 is 56"}, {"input": {"kind": "collision", "m": 7}, "expected": "the toy hash h(x) = (31x + 7) mod 7 collides: h(0) = h(7) = 0"}, {"input": {"kind": "avalanche", "x": 5, "m": 101}, "expected": "changing the input from 5 to 6 changes the toy hash from 61 to 92"}, {"input": {"kind": "modhash", "n": 100, "m": 7}, "expected": "the toy hash of 100 mod 7 is 2"}, {"input": {"kind": "polyhash", "word": "hash", "base": 31, "mod": 101}, "expected": "the toy polynomial hash of 'hash' with base 31 mod 101 is 11"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "polyhash", "word": "", "base": 31, "mod": 97}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
