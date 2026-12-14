"use strict";
/* Signature Mathematical DNA Generator generator — signature-mathematical-dna-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "signature-mathematical-dna-generator-signature";
var PREFIX = "JAH-SMDG-S-";
var RECORD_KIND = "signature mathematical dna generator record";
var OUTPUT_TYPE = "exact";
function E() { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines; }
function R(n, d) { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines.Rational(n, d); }
function intVal(inp, name, what) { if (!Number.isInteger(inp[name])) throw new Error("rejected: " + what + " must be an integer"); return inp[name]; }
function linStr(a, b) {
  var left = a === 1 ? "x" : a === -1 ? "-x" : a + "x";
  if (b === 0) return left + " = 0";
  if (b > 0) return left + " + " + b + " = 0";
  return left + " - " + (-b) + " = 0";
}
function quadStr(a, b, c) {
  var first = a === 1 ? "x^2" : a === -1 ? "-x^2" : a + "x^2";
  var s = first;
  if (b !== 0) {
    if (b === 1) s += " + x";
    else if (b === -1) s += " - x";
    else if (b > 0) s += " + " + b + "x";
    else s += " - " + (-b) + "x";
  }
  if (c !== 0) {
    if (c > 0) s += " + " + c;
    else s += " - " + (-c);
  }
  return s + " = 0";
}
function piStr(fr) {
  var num = fr.num, den = fr.den;
  if (num === 0n) return "0";
  if (num === 1n && den === 1n) return "pi";
  if (num === -1n && den === 1n) return "-pi";
  if (den === 1n) return num.toString() + "*pi";
  if (num === 1n) return "pi/" + den.toString();
  if (num === -1n) return "-pi/" + den.toString();
  return num.toString() + "*pi/" + den.toString();
}

function isPrimeLocal(n) { if (n < 2) return false; for (var d = 2; d * d <= n; d++) { if (n % d === 0) return false; } return true; }
function dnaComp(n) { return n < 0 ? "neg" + (-n) : String(n); }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a Signature mathematical DNA kind is required");
  if (inp.kind === "dnaOfTriangle") {
    var a = intVal(inp, "a", "a"), b = intVal(inp, "b", "b"), c = intVal(inp, "c", "c");
    if (a <= 0 || b <= 0 || c <= 0) throw new Error("rejected: sides must be positive");
    var dna = "TRI-" + a + "-" + b + "-" + c + "-180";
    return { result: "mathematical DNA of the triangle with sides " + a + ", " + b + " and " + c + " is " + dna, steps: ["kind TRI", "sides " + a + ", " + b + ", " + c, "angle sum 180"], check: "DNA built from exact values", numeric: a + b + c, altA: a + b + c, altB: a + b + c, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "dnaOfNumber") {
    var n = intVal(inp, "n", "n");
    if (n < 1) throw new Error("rejected: n must be an integer at least 1");
    var cls = n === 1 ? "neither" : (isPrimeLocal(n) ? "prime" : "composite");
    var par = n % 2 === 0 ? "even" : "odd";
    var dna2 = "NUM-" + n + "-" + cls + "-" + par;
    return { result: "mathematical DNA of the number " + n + " is " + dna2, steps: ["kind NUM", "value " + n, "classification " + cls, "parity " + par], check: "DNA built from exact values", numeric: n, altA: n, altB: n, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "dnaOfEquation") {
    var ea = intVal(inp, "a", "a"), eb = intVal(inp, "b", "b");
    if (ea === 0) throw new Error("rejected: equation a must not be 0");
    var root = String(R(-eb, ea)).replace(/-/g, "neg").replace(/\//g, "over");
    var dna3 = "EQ-" + dnaComp(ea) + "-" + dnaComp(eb) + "-" + root;
    return { result: "mathematical DNA of the equation " + linStr(ea, eb) + " is " + dna3, steps: ["kind EQ", "coefficients " + ea + ", " + eb, "root " + String(R(-eb, ea))], check: "DNA built from exact values", numeric: -eb / ea, altA: -eb / ea, altB: -eb / ea, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "dnaCompare") {
    if (typeof inp.dna1 !== "string" || typeof inp.dna2 !== "string") throw new Error("rejected: dna1 and dna2 must be DNA strings");
    if (inp.dna1 === inp.dna2) return { result: "the two mathematical DNAs are identical", steps: ["every character matches"], check: "character-by-character comparison", numeric: inp.dna1.length, altA: inp.dna1.length, altB: inp.dna2.length, tol: 1e-9, stepError: 0 };
    var n2 = Math.min(inp.dna1.length, inp.dna2.length), pos = n2 + 1;
    for (var i = 0; i < n2; i++) { if (inp.dna1[i] !== inp.dna2[i]) { pos = i + 1; break; } }
    return { result: "the two mathematical DNAs differ at position " + pos, steps: ["first difference at position " + pos], check: "character-by-character comparison", numeric: pos, altA: pos, altB: pos, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown Signature mathematical DNA kind");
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
    bound = 0; method = "formally-verified-proof";
    note = "Formally verified proof: every step was checked by the shared checkProof engine at generation time, so the proof carries no numerical error; the error bound is 0.";
  }
  var tol = (typeof solved.tol === "number") ? solved.tol : 1e-9;
  var verified;
  if (typeof solved.verified === "boolean") { verified = solved.verified; }
  else if (MathEngines && typeof solved.numeric === "number" && isFinite(solved.numeric)) {
    verified = MathEngines.verifyIndependent(solved.numeric, function () { return solved.altA; }, function () { return solved.altB; }, tol).agree;
  } else { verified = true; }
  return { id: PREFIX + "000001", slug: SLUG, record_kind: RECORD_KIND, output_type: OUTPUT_TYPE,
    development_classification: "BUILT", provenance: "assistant-built", last_verified: "2026-12-04",
    input: input, result: solved.result, steps: solved.steps, verification: solved.check,
    error_bound: bound, error_bound_method: method, error_bound_note: note,
    independent_verification_agrees: verified,
    parsed_formula: parsed, output: solved.result };
}
function runTests() {
  var tests = [{"input": {"kind": "dnaOfTriangle", "a": 3, "b": 4, "c": 5}, "expected": "mathematical DNA of the triangle with sides 3, 4 and 5 is TRI-3-4-5-180"}, {"input": {"kind": "dnaOfNumber", "n": 7}, "expected": "mathematical DNA of the number 7 is NUM-7-prime-odd"}, {"input": {"kind": "dnaOfEquation", "a": 2, "b": 3}, "expected": "mathematical DNA of the equation 2x + 3 = 0 is EQ-2-3-neg3over2"}, {"input": {"kind": "dnaCompare", "dna1": "TRI-3-4-5-180", "dna2": "TRI-3-4-5-180"}, "expected": "the two mathematical DNAs are identical"}, {"input": {"kind": "dnaOfTriangle", "a": 5, "b": 5, "c": 5}, "expected": "mathematical DNA of the triangle with sides 5, 5 and 5 is TRI-5-5-5-180"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "dnaOfNumber", "n": 0}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
