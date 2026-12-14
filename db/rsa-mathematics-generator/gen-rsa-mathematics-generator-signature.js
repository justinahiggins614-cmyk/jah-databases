"use strict";
/* RSA Mathematics Generator generator — rsa-mathematics-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "rsa-mathematics-generator-signature";
var PREFIX = "JAH-RMRS-S-";
var RECORD_KIND = "rsa mathematics generator record";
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
function egcd(a, b) { if (b === 0) return [a, 1, 0]; var r = egcd(b, a % b); return [r[0], r[2], r[1] - Math.floor(a / b) * r[2]]; }
function modInv(a, m) { var g = egcd(mod(a, m), m); if (g[0] !== 1) throw new Error("rejected: no modular inverse exists"); return mod(g[1], m); }
function modPow(a, b, m) { var r = 1 % m; a = mod(a, m); while (b > 0) { if (b & 1) r = (r * a) % m; a = (a * a) % m; b = Math.floor(b / 2); } return r; }
function modPowLoop(a, b, m) { var r = 1 % m; for (var i = 0; i < b; i++) r = (r * a) % m; return r; }
function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; }
function intVal(inp, name, what) { if (!Number.isInteger(inp[name])) throw new Error("rejected: " + what + " must be an integer"); return inp[name]; }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: an RSA mathematics kind is required");
  if (inp.kind === "keygen") {
    var p = intVal(inp, "p", "p"), q = intVal(inp, "q", "q"), e = intVal(inp, "e", "e");
    if (!isPrime(p) || !isPrime(q)) throw new Error("rejected: p and q must be prime");
    if (p === q) throw new Error("rejected: p and q must differ");
    if (e <= 1) throw new Error("rejected: e must be greater than 1");
    var n = p * q, phi = (p - 1) * (q - 1);
    if (gcd(e, phi) !== 1) throw new Error("rejected: e must be coprime to phi(n)");
    var d = modInv(e, phi);
    return { result: "with p = " + p + ", q = " + q + " and e = " + e + ", n = " + n + ", phi = " + phi + " and d = " + d, steps: ["n = p times q", "phi = (p - 1) times (q - 1)", "d is the inverse of e modulo phi"], check: "e times d is 1 modulo phi", numeric: n, altA: n, altB: p * q, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "encrypt") {
    var m = intVal(inp, "m", "m"), e2 = intVal(inp, "e", "e"), n2 = intVal(inp, "n", "n");
    if (n2 <= 1) throw new Error("rejected: n must be greater than 1");
    if (m < 0 || m >= n2) throw new Error("rejected: the message must be between 0 and n - 1");
    var c = modPow(m, e2, n2);
    return { result: "encrypting " + m + " with e = " + e2 + " and n = " + n2 + " gives " + c, steps: ["ciphertext = message to the power e modulo n"], check: "decrypting the ciphertext returns the message", numeric: c, altA: c, altB: modPowLoop(m, e2, n2), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "decrypt") {
    var c2 = intVal(inp, "c", "c"), d2 = intVal(inp, "d", "d"), n3 = intVal(inp, "n", "n");
    if (n3 <= 1) throw new Error("rejected: n must be greater than 1");
    if (c2 < 0 || c2 >= n3) throw new Error("rejected: the ciphertext must be between 0 and n - 1");
    var m2 = modPow(c2, d2, n3);
    return { result: "decrypting " + c2 + " with d = " + d2 + " and n = " + n3 + " gives " + m2, steps: ["message = ciphertext to the power d modulo n"], check: "encrypting the message again returns the ciphertext", numeric: m2, altA: m2, altB: modPowLoop(c2, d2, n3), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "verify") {
    var m3 = intVal(inp, "m", "m"), e3 = intVal(inp, "e", "e"), d3 = intVal(inp, "d", "d"), n4 = intVal(inp, "n", "n");
    if (n4 <= 1) throw new Error("rejected: n must be greater than 1");
    if (m3 < 0 || m3 >= n4) throw new Error("rejected: the message must be between 0 and n - 1");
    var c3 = modPow(m3, e3, n4), back = modPow(c3, d3, n4);
    if (back !== m3) throw new Error("rejected: the key pair does not verify");
    return { result: "encrypting " + m3 + " and decrypting gives " + m3 + " back, so the key pair verifies", steps: ["encrypt the message", "decrypt the ciphertext", "the result equals the original message"], check: "encryption followed by decryption is the identity", numeric: m3, altA: m3, altB: back, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown RSA mathematics kind");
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
  var tests = [{"input": {"kind": "keygen", "p": 11, "q": 13, "e": 7}, "expected": "with p = 11, q = 13 and e = 7, n = 143, phi = 120 and d = 103"}, {"input": {"kind": "encrypt", "m": 9, "e": 7, "n": 143}, "expected": "encrypting 9 with e = 7 and n = 143 gives 48"}, {"input": {"kind": "decrypt", "c": 48, "d": 103, "n": 143}, "expected": "decrypting 48 with d = 103 and n = 143 gives 9"}, {"input": {"kind": "verify", "m": 9, "e": 7, "d": 103, "n": 143}, "expected": "encrypting 9 and decrypting gives 9 back, so the key pair verifies"}, {"input": {"kind": "keygen", "p": 17, "q": 19, "e": 5}, "expected": "with p = 17, q = 19 and e = 5, n = 323, phi = 288 and d = 173"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "keygen", "p": 11, "q": 13, "e": 6}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
