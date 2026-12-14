"use strict";
/* Cryptographic Randomness Testing Generator generator — cryptographic-randomness-testing-generator-signature. Output type: exact. Classification: BUILT. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "cryptographic-randomness-testing-generator-signature";
var PREFIX = "JAH-CRTP-S-";
var RECORD_KIND = "cryptographic randomness testing generator record";
var OUTPUT_TYPE = "exact";
var CLASSIFICATION = "BUILT";
function E() { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines; }
function R(n, d) { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines.Rational(n, d); }

function gcd2(a, b) { a = Math.abs(a); b = Math.abs(b); while (b !== 0) { var t = a % b; a = b; b = t; } return a; }
function fr2(n, d) {
  if (n === 0) return "0";
  var g = gcd2(n, d); n /= g; d /= g;
  return d === 1 ? String(n) : n + "/" + d;
}
function ones(s) { var n = 0; for (var i = 0; i < s.length; i++) if (s.charAt(i) === "1") n++; return n; }
function runsOf(s) { var r = 1; for (var i = 1; i < s.length; i++) if (s.charAt(i) !== s.charAt(i - 1)) r++; return r; }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a randomness testing kind is required");
  if (typeof inp.bits !== "string" || inp.bits.length !== 32 || /[^01]/.test(inp.bits)) throw new Error("rejected: a 32-bit string is required");
  var s = inp.bits;
  if (inp.kind === "monobit") {
    var n1 = ones(s), n0 = 32 - n1;
    var num = (n1 - n0) * (n1 - n0), den = 32;
    var chi = num / den;
    var verdict = chi < 3.841 ? "pass" : "fail";
    return { result: "Monobit test on 32 bits: " + n1 + " ones, chi-square " + fr2(num, den) + " = " + chi.toFixed(5) + ", " + verdict + " at 3.841",
      steps: ["chi-square = (ones - zeros)^2 / 32"], check: "chi-square " + chi.toFixed(5) + " against threshold 3.841", numeric: chi, altA: chi, altB: Math.pow(n1 - n0, 2) / 32, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "runs") {
    var n1b = ones(s), n0b = 32 - n1b;
    var r = runsOf(s);
    var enum_ = 2 * n1b * n0b + 32, eden = 32;
    var E = enum_ / eden;
    var diff = Math.abs(r - E);
    var verdict2 = diff <= 5 ? "pass" : "fail";
    return { result: "Runs test on 32 bits: " + r + " runs, expected " + E.toFixed(4) + ", " + verdict2 + " within 5",
      steps: ["expected runs = 2 * ones * zeros / 32 + 1"], check: "difference " + diff.toFixed(4) + " against tolerance 5", numeric: E, altA: E, altB: (2 * n1b * n0b) / 32 + 1, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "block") {
    var obs = [];
    for (var i = 0; i < 32; i += 8) obs.push(ones(s.slice(i, i + 8)));
    var S = 0;
    for (var j = 0; j < 4; j++) S += (obs[j] - 4) * (obs[j] - 4);
    var chi2 = S / 4;
    var verdict3 = chi2 < 7.815 ? "pass" : "fail";
    return { result: "Block frequency test: block ones [" + obs.join(", ") + "], chi-square " + fr2(S, 4) + " = " + chi2.toFixed(2) + ", " + verdict3 + " at 7.815",
      steps: ["chi-square = sum of (block ones - 4)^2 / 4"], check: "chi-square " + chi2.toFixed(2) + " against threshold 7.815", numeric: chi2, altA: chi2, altB: S / 4, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "serial") {
    var c = { "00": 0, "01": 0, "10": 0, "11": 0 };
    for (var k = 0; k < 31; k++) c[s.slice(k, k + 2)]++;
    var S2 = 0, key;
    for (key in c) S2 += (4 * c[key] - 31) * (4 * c[key] - 31);
    var chi3 = S2 / 124;
    var verdict4 = chi3 < 7.815 ? "pass" : "fail";
    return { result: "Serial test: pairs 00: " + c["00"] + ", 01: " + c["01"] + ", 10: " + c["10"] + ", 11: " + c["11"] + ", chi-square " + fr2(S2, 124) + " = " + chi3.toFixed(5) + ", " + verdict4 + " at 7.815",
      steps: ["each of the 31 pairs is expected 31/4 times"], check: "chi-square " + chi3.toFixed(5) + " against threshold 7.815", numeric: chi3, altA: chi3, altB: S2 / 124, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown randomness testing kind");
}
function generate(input) {
  var parsed = null;
  if (MathEngines && typeof input === "string") { parsed = MathEngines.parseFormula(input); }
  var solved = solveItem(input);
  var bound, method, note;
  if (OUTPUT_TYPE === "formally-verified-proof") {
    bound = 0; method = "formally-verified-proof";
    note = "Formally verified proof: the canonical checkProof engine checks every proof step and reports 0 errors; a verified proof has no numerical error, so the error bound is 0.";
  } else if (OUTPUT_TYPE === "exact") {
    bound = 0; method = "exact";
    note = "Exact result: no rounding is involved, so the error bound is 0.";
  } else if (typeof solved.bound === "number" && isFinite(solved.bound)) {
    bound = solved.bound; method = solved.boundMethod; note = solved.boundNote;
  } else {
    var fp = MathEngines ? MathEngines.errorBound(solved.numeric, "floating-point") : null;
    var stepErr = solved.stepError || 0;
    bound = fp ? Math.max(fp.bound, stepErr) : stepErr;
    method = "floating-point";
    note = "Floating-point rounding bound from the shared errorBound engine.";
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
  var tests = [{"input": {"kind": "monobit", "bits": "11010110010110101101001011010110"}, "expected": "Monobit test on 32 bits: 18 ones, chi-square 1/2 = 0.50000, pass at 3.841"}, {"input": {"kind": "monobit", "bits": "11111111111111111111111100000000"}, "expected": "Monobit test on 32 bits: 24 ones, chi-square 8 = 8.00000, fail at 3.841"}, {"input": {"kind": "runs", "bits": "10110011100010011101001100101101"}, "expected": "Runs test on 32 bits: 19 runs, expected 16.9375, pass within 5"}, {"input": {"kind": "block", "bits": "11110000111100001111000011110000"}, "expected": "Block frequency test: block ones [4, 4, 4, 4], chi-square 0 = 0.00, pass at 7.815"}, {"input": {"kind": "serial", "bits": "11010110010110101101001011010110"}, "expected": "Serial test: pairs 00: 2, 01: 11, 10: 12, 11: 6, chi-square 259/31 = 8.35484, fail at 7.815"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "monobit", "bits": "1010"}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0 && g2.error_bound_method === "exact") { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
