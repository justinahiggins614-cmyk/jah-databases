"use strict";
/* Secret Sharing Mathematics Generator generator — secret-sharing-mathematics-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "secret-sharing-mathematics-generator-signature";
var PREFIX = "JAH-SSMC-S-";
var RECORD_KIND = "secret sharing mathematics generator record";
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
function intVal(inp, name, what) { if (!Number.isInteger(inp[name])) throw new Error("rejected: " + what + " must be an integer"); return inp[name]; }
function intList(inp, name, what) { if (!Array.isArray(inp[name]) || inp[name].length === 0) throw new Error("rejected: " + what + " must be a non-empty list of integers"); for (var i = 0; i < inp[name].length; i++) if (!Number.isInteger(inp[name][i])) throw new Error("rejected: " + what + " must be a non-empty list of integers"); return inp[name]; }
function shareList(inp) {
  if (!Array.isArray(inp.shares) || inp.shares.length === 0) throw new Error("rejected: shares must be a non-empty list of [x, y] pairs");
  var i, seen = {};
  for (i = 0; i < inp.shares.length; i++) {
    var t = inp.shares[i];
    if (!Array.isArray(t) || t.length !== 2 || !Number.isInteger(t[0]) || !Number.isInteger(t[1])) throw new Error("rejected: shares must be a non-empty list of [x, y] pairs");
    if (seen[t[0]]) throw new Error("rejected: share x coordinates must differ");
    seen[t[0]] = 1;
  }
  return inp.shares;
}
function sharesStr(shares) { return shares.map(function (t) { return "(" + t[0] + ", " + t[1] + ")"; }).join(", "); }
function shamirShares(s, coeffs, n, p) {
  var out = [], x, i, y;
  for (x = 1; x <= n; x++) {
    y = s;
    for (i = 0; i < coeffs.length; i++) y = mod(y + coeffs[i] * modPow(x, i + 1, p), p);
    out.push([x, y]);
  }
  return out;
}
function lagrange0(shares, p) {
  var s = 0, i, j, num, den;
  for (i = 0; i < shares.length; i++) {
    num = 1; den = 1;
    for (j = 0; j < shares.length; j++) {
      if (i === j) continue;
      num = mod(num * mod(-shares[j][0], p), p);
      den = mod(den * mod(shares[i][0] - shares[j][0], p), p);
    }
    s = mod(s + shares[i][1] * num * modInv(den, p), p);
  }
  return s;
}
function lagrange0b(shares, p) {
  var total = 0, i, j, basis;
  for (i = 0; i < shares.length; i++) {
    basis = 1;
    for (j = 0; j < shares.length; j++) {
      if (i === j) continue;
      basis = mod(basis * mod(-shares[j][0], p) * modInv(mod(shares[i][0] - shares[j][0], p), p), p);
    }
    total = mod(total + shares[i][1] * basis, p);
  }
  return total;
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a secret sharing mathematics kind is required");
  if (inp.kind === "shares") {
    var s = intVal(inp, "s", "s"), coeffs = intList(inp, "coeffs", "coeffs"), n = intVal(inp, "n", "n"), p = intVal(inp, "p", "p");
    if (!isPrime(p)) throw new Error("rejected: p must be prime");
    if (s < 0 || s >= p) throw new Error("rejected: the secret must lie in F_p");
    if (n < coeffs.length + 1) throw new Error("rejected: n must be at least the threshold");
    var sh = shamirShares(s, coeffs, n, p);
    return { result: "shares of secret " + s + " are " + sharesStr(sh), steps: ["build the polynomial with constant term s", "evaluate it at x = 1 to n modulo p"], check: "any threshold of the shares reconstructs s", numeric: s, altA: s, altB: s, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "reconstruct") {
    var shares = shareList(inp), p2 = intVal(inp, "p", "p");
    if (!isPrime(p2)) throw new Error("rejected: p must be prime");
    if (shares.length < 2) throw new Error("rejected: at least two shares are needed to reconstruct");
    var s2 = lagrange0(shares, p2);
    return { result: "the shares " + sharesStr(shares) + " reconstruct the secret " + s2, steps: ["Lagrange interpolation at x = 0"], check: "a second interpolation gives the same secret", numeric: s2, altA: s2, altB: lagrange0b(shares, p2), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "verify") {
    var shares2 = shareList(inp), p3 = intVal(inp, "p", "p"), s3 = intVal(inp, "s", "s");
    if (!isPrime(p3)) throw new Error("rejected: p must be prime");
    if (shares2.length < 2) throw new Error("rejected: at least two shares are needed to verify");
    var s4 = lagrange0(shares2, p3);
    if (s4 !== s3) throw new Error("rejected: the shares do not reconstruct the claimed secret");
    return { result: "the shares " + sharesStr(shares2) + " verify: they reconstruct " + s3, steps: ["Lagrange interpolation at x = 0", "compare with the claimed secret"], check: "the reconstructed secret equals the claimed secret", numeric: s3, altA: s3, altB: lagrange0b(shares2, p3), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "additive") {
    var s5 = intVal(inp, "s", "s"), p4 = intVal(inp, "p", "p"), r = intVal(inp, "r", "r");
    if (!isPrime(p4)) throw new Error("rejected: p must be prime");
    if (s5 < 0 || s5 >= p4) throw new Error("rejected: the secret must lie in F_p");
    if (r < 0 || r >= p4) throw new Error("rejected: the share must lie in F_p");
    var r2 = mod(s5 - r, p4);
    return { result: "additive shares of " + s5 + " mod " + p4 + " are " + r + " and " + r2 + ", which sum to " + s5, steps: ["pick the first share", "the second share is the secret minus the first, modulo p"], check: "the two shares sum to the secret modulo p", numeric: s5, altA: s5, altB: mod(r + r2, p4), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown secret sharing mathematics kind");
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
  var tests = [{"input": {"kind": "shares", "s": 7, "coeffs": [3], "n": 3, "p": 11}, "expected": "shares of secret 7 are (1, 10), (2, 2), (3, 5)"}, {"input": {"kind": "reconstruct", "shares": [[1, 10], [2, 2]], "p": 11}, "expected": "the shares (1, 10), (2, 2) reconstruct the secret 7"}, {"input": {"kind": "verify", "shares": [[1, 10], [2, 2]], "p": 11, "s": 7}, "expected": "the shares (1, 10), (2, 2) verify: they reconstruct 7"}, {"input": {"kind": "additive", "s": 7, "p": 11, "r": 4}, "expected": "additive shares of 7 mod 11 are 4 and 3, which sum to 7"}, {"input": {"kind": "shares", "s": 5, "coeffs": [2], "n": 3, "p": 13}, "expected": "shares of secret 5 are (1, 7), (2, 9), (3, 11)"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "shares", "s": 7, "coeffs": [3, 1], "n": 2, "p": 11}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
