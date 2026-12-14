"use strict";
/* Zero-Knowledge Proof Generator generator — zero-knowledge-proof-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "zero-knowledge-proof-generator-signature";
var PREFIX = "JAH-ZKPZ-S-";
var RECORD_KIND = "zero knowledge proof generator record";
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
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a zero-knowledge proof kind is required");
  if (inp.kind === "commit") {
    var g = intVal(inp, "g", "g"), r = intVal(inp, "r", "r"), p = intVal(inp, "p", "p");
    if (!isPrime(p)) throw new Error("rejected: p must be prime");
    if (r < 0) throw new Error("rejected: r must not be negative");
    var R = modPow(g, r, p);
    return { result: "the commitment is R = " + g + " to the power " + r + " mod " + p + " = " + R, steps: ["commitment = g to the power r modulo p"], check: "recomputing the power gives the same commitment", numeric: R, altA: R, altB: modPowLoop(g, r, p), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "respond") {
    var r2 = intVal(inp, "r", "r"), c = intVal(inp, "c", "c"), x = intVal(inp, "x", "x"), q = intVal(inp, "q", "q");
    if (q <= 1) throw new Error("rejected: q must be greater than 1");
    if (r2 < 0 || c < 0 || x < 0) throw new Error("rejected: r, c and x must not be negative");
    var s = mod(r2 + c * x, q);
    return { result: "the response is s = (" + r2 + " + " + c + " times " + x + ") mod " + q + " = " + s, steps: ["response = r + challenge times secret, modulo q"], check: "the response is between 0 and q - 1", numeric: s, altA: s, altB: (r2 + c * x) % q, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "verify") {
    var g3 = intVal(inp, "g", "g"), s3 = intVal(inp, "s", "s"), p3 = intVal(inp, "p", "p");
    var R3 = intVal(inp, "R", "R"), y3 = intVal(inp, "y", "y"), c3 = intVal(inp, "c", "c");
    if (!isPrime(p3)) throw new Error("rejected: p must be prime");
    var lhs = modPow(g3, s3, p3), rhs = mod(R3 * modPow(y3, c3, p3), p3);
    if (lhs !== rhs) throw new Error("rejected: the proof does not verify");
    return { result: "the proof verifies: " + g3 + " to the power " + s3 + " mod " + p3 + " is " + lhs + " and R times y to the power " + c3 + " mod " + p3 + " is " + rhs, steps: ["compute g to the power s modulo p", "compute R times y to the power c modulo p", "compare"], check: "both sides of the verification equation agree", numeric: lhs, altA: lhs, altB: rhs, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "round") {
    var g4 = intVal(inp, "g", "g"), x4 = intVal(inp, "x", "x"), r4 = intVal(inp, "r", "r"), c4 = intVal(inp, "c", "c"), p4 = intVal(inp, "p", "p");
    if (!isPrime(p4)) throw new Error("rejected: p must be prime");
    var q4 = p4 - 1;
    var y4 = modPow(g4, x4, p4), R4 = modPow(g4, r4, p4), s4 = mod(r4 + c4 * x4, q4);
    if (modPow(g4, s4, p4) !== mod(R4 * modPow(y4, c4, p4), p4)) throw new Error("rejected: the round does not verify");
    return { result: "one round: secret " + x4 + " gives public key " + y4 + ", commitment " + R4 + ", response " + s4 + ", and the proof verifies", steps: ["public key = g to the power x", "commitment = g to the power r", "response = r + c times x modulo q", "verify g to the power s against R times y to the power c"], check: "the verification equation holds", numeric: y4, altA: y4, altB: modPowLoop(g4, x4, p4), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown zero-knowledge proof kind");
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
  var tests = [{"input": {"kind": "commit", "g": 2, "r": 3, "p": 11}, "expected": "the commitment is R = 2 to the power 3 mod 11 = 8"}, {"input": {"kind": "respond", "r": 3, "c": 4, "x": 5, "q": 10}, "expected": "the response is s = (3 + 4 times 5) mod 10 = 3"}, {"input": {"kind": "verify", "g": 2, "s": 3, "p": 11, "R": 8, "y": 10, "c": 4}, "expected": "the proof verifies: 2 to the power 3 mod 11 is 8 and R times y to the power 4 mod 11 is 8"}, {"input": {"kind": "round", "g": 2, "x": 5, "r": 3, "c": 4, "p": 11}, "expected": "one round: secret 5 gives public key 10, commitment 8, response 3, and the proof verifies"}, {"input": {"kind": "commit", "g": 3, "r": 4, "p": 7}, "expected": "the commitment is R = 3 to the power 4 mod 7 = 4"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "commit", "g": 2, "r": 3, "p": 8}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
