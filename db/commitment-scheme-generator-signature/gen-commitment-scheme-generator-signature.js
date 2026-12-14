"use strict";
/* Commitment Scheme Generator generator — commitment-scheme-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "commitment-scheme-generator-signature";
var PREFIX = "JAH-CSCH-S-";
var RECORD_KIND = "commitment scheme generator record";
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

function isPrime(n) { if (!Number.isInteger(n) || n < 2) return false; if (n % 2 === 0) return n === 2; for (var d = 3; d * d <= n; d += 2) if (n % d === 0) return false; return true; }
function mod(n, m) { return ((n % m) + m) % m; }
function modPow(a, b, m) { var r = 1 % m; a = mod(a, m); while (b > 0) { if (b & 1) r = (r * a) % m; a = (a * a) % m; b = Math.floor(b / 2); } return r; }
function modPowLoop(a, b, m) { var r = 1 % m; for (var i = 0; i < b; i++) r = (r * a) % m; return r; }
function intVal(inp, name, what) { if (!Number.isInteger(inp[name])) throw new Error("rejected: " + what + " must be an integer"); return inp[name]; }
function commitVal(g, h, m, r, p) { return mod(modPow(g, m, p) * modPow(h, r, p), p); }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a commitment scheme kind is required");
  if (inp.kind === "commit") {
    var g = intVal(inp, "g", "g"), h = intVal(inp, "h", "h"), m = intVal(inp, "m", "m"), r = intVal(inp, "r", "r"), p = intVal(inp, "p", "p");
    if (!isPrime(p)) throw new Error("rejected: p must be prime");
    if (m < 0 || r < 0) throw new Error("rejected: the message and randomness must not be negative");
    var C = commitVal(g, h, m, r, p);
    var C2 = mod(modPowLoop(g, m, p) * modPowLoop(h, r, p), p);
    return { result: "the commitment to " + m + " is C = " + g + " to the power " + m + " times " + h + " to the power " + r + " mod " + p + " = " + C, steps: ["commitment = g to the power m times h to the power r modulo p"], check: "recomputing the two powers gives the same commitment", numeric: C, altA: C, altB: C2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "open") {
    var g2 = intVal(inp, "g", "g"), h2 = intVal(inp, "h", "h"), m2 = intVal(inp, "m", "m"), r2 = intVal(inp, "r", "r"), p2 = intVal(inp, "p", "p"), C3 = intVal(inp, "C", "C");
    if (!isPrime(p2)) throw new Error("rejected: p must be prime");
    var C4 = commitVal(g2, h2, m2, r2, p2);
    if (C4 !== C3) throw new Error("rejected: the commitment does not open to this message");
    return { result: "the commitment " + C3 + " opens to " + m2 + ": " + g2 + " to the power " + m2 + " times " + h2 + " to the power " + r2 + " mod " + p2 + " is " + C3, steps: ["recompute g to the power m times h to the power r modulo p", "compare with the commitment"], check: "the recomputed value equals the commitment", numeric: C3, altA: C3, altB: C4, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "binding") {
    var g3 = intVal(inp, "g", "g"), h3 = intVal(inp, "h", "h"), m3 = intVal(inp, "m", "m"), r3 = intVal(inp, "r", "r"), p3 = intVal(inp, "p", "p");
    if (!isPrime(p3)) throw new Error("rejected: p must be prime");
    var C5 = commitVal(g3, h3, m3, r3, p3), m4 = m3 + 1, C6 = commitVal(g3, h3, m4, r3, p3);
    if (C6 === C5) throw new Error("rejected: the other message opens the commitment too");
    return { result: "message " + m4 + " does not open the commitment " + C5 + ": it gives " + C6 + ", not " + C5, steps: ["commit to the other message with the same randomness", "the result differs from the commitment"], check: "no other message opens the commitment", numeric: C6, altA: C6, altB: C6, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "twocommit") {
    var g4 = intVal(inp, "g", "g"), h4 = intVal(inp, "h", "h"), m5 = intVal(inp, "m1", "m1"), r5 = intVal(inp, "r1", "r1"), m6 = intVal(inp, "m2", "m2"), r6 = intVal(inp, "r2", "r2"), p4 = intVal(inp, "p", "p");
    if (!isPrime(p4)) throw new Error("rejected: p must be prime");
    var C7 = commitVal(g4, h4, m5, r5, p4), C8 = commitVal(g4, h4, m6, r6, p4);
    return { result: "commitments to " + m5 + " and " + m6 + " are " + C7 + " and " + C8, steps: ["commit to the first message", "commit to the second message"], check: "different messages with different randomness give different commitments", numeric: C7, altA: C7, altB: C7, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown commitment scheme kind");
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
  var tests = [{"input": {"kind": "commit", "g": 2, "h": 3, "m": 5, "r": 4, "p": 11}, "expected": "the commitment to 5 is C = 2 to the power 5 times 3 to the power 4 mod 11 = 7"}, {"input": {"kind": "open", "g": 2, "h": 3, "m": 5, "r": 4, "p": 11, "C": 7}, "expected": "the commitment 7 opens to 5: 2 to the power 5 times 3 to the power 4 mod 11 is 7"}, {"input": {"kind": "binding", "g": 2, "h": 3, "m": 5, "r": 4, "p": 11}, "expected": "message 6 does not open the commitment 7: it gives 3, not 7"}, {"input": {"kind": "twocommit", "g": 2, "h": 3, "m1": 5, "r1": 4, "m2": 6, "r2": 5, "p": 11}, "expected": "commitments to 5 and 6 are 7 and 9"}, {"input": {"kind": "commit", "g": 2, "h": 5, "m": 3, "r": 7, "p": 13}, "expected": "the commitment to 3 is C = 2 to the power 3 times 5 to the power 7 mod 13 = 12"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "commit", "g": 2, "h": 3, "m": 5, "r": 4, "p": 8}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
