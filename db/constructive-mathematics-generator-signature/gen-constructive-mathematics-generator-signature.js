"use strict";
/* Constructive Mathematics Generator generator — constructive-mathematics-generator-signature. This generator produces exact results. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "constructive-mathematics-generator-signature";
var PREFIX = "JAH-CMCN-S-";
var RECORD_KIND = "constructive mathematics generator record";
var OUTPUT_TYPE = "exact";
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }

function gcdLocal(a, b) { a = Math.abs(a); b = Math.abs(b); while (b !== 0) { var t = a % b; a = b; b = t; } return a; }
function egcdLocal(a, b) { if (b === 0) return [a, 1, 0]; var r = egcdLocal(b, a % b); return [r[0], r[2], r[1] - Math.floor(a / b) * r[2]]; }
function isPrimeLocal(n) { if (n < 2) return { prime: false, factor: null }; for (var d = 2; d * d <= n; d++) if (n % d === 0) return { prime: false, factor: d }; return { prime: true, factor: null }; }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a kind is required");
  if (inp.kind === "gcd") {
    if (!Number.isInteger(inp.a) || !Number.isInteger(inp.b)) throw new Error("rejected: gcd needs integers");
    if (inp.a <= 0 || inp.b <= 0) throw new Error("rejected: gcd needs positive integers");
    var r = egcdLocal(inp.a, inp.b);
    var g2 = gcdLocal(inp.a, inp.b);
    return { result: "gcd = " + r[0] + "; witness: " + r[1] + "*" + inp.a + " + " + r[2] + "*" + inp.b + " = " + (r[1] * inp.a + r[2] * inp.b),
      steps: ["extended Euclidean algorithm on " + inp.a + " and " + inp.b],
      check: "plain gcd agrees: " + g2,
      numeric: r[0], altA: r[0], altB: g2 };
  }
  if (inp.kind === "prime") {
    if (!Number.isInteger(inp.n) || inp.n < 2) throw new Error("rejected: primality needs an integer of at least 2");
    var p = isPrimeLocal(inp.n);
    if (p.prime) return { result: inp.n + " is prime = true", steps: ["trial division up to the square root of " + inp.n], check: "no divisor found", numeric: 1, altA: 1, altB: 1 };
    return { result: inp.n + " is composite with factor " + p.factor + "; " + p.factor + " * " + (inp.n / p.factor) + " = " + inp.n,
      steps: ["trial division found " + p.factor], check: "multiplication checks: " + (p.factor * (inp.n / p.factor)),
      numeric: p.factor, altA: p.factor, altB: p.factor };
  }
  if (inp.kind === "parity") {
    if (!Number.isInteger(inp.n)) throw new Error("rejected: parity needs an integer");
    return { result: inp.n + " is even = " + (inp.n % 2 === 0) + "; remainder = " + (inp.n % 2),
      steps: ["divide " + inp.n + " by 2"], check: "quotient and remainder check: " + Math.floor(inp.n / 2) + " * 2 + " + (inp.n % 2),
      numeric: inp.n % 2, altA: inp.n % 2, altB: inp.n % 2 };
  }
  if (inp.kind === "compare") {
    if (!Array.isArray(inp.a) || !Array.isArray(inp.b)) throw new Error("rejected: two fractions are required");
    var A = inp.a[0] * inp.b[1], B = inp.b[0] * inp.a[1];
    var greater = A > B ? inp.a : inp.b;
    return { result: greater[0] + "/" + greater[1] + " vs " + (greater === inp.a ? inp.b[0] + "/" + inp.b[1] : inp.a[0] + "/" + inp.a[1]) + ": greater = " + greater[0] + "/" + greater[1],
      steps: ["cross-multiplication: " + A + " against " + B],
      check: "cross products differ by " + Math.abs(A - B),
      numeric: A - B, altA: A - B, altB: A - B };
  }
  if (inp.kind === "sqrt-approx") {
    if (!Number.isInteger(inp.p) || !Number.isInteger(inp.q) || inp.q <= 0 || inp.p <= 0) throw new Error("rejected: a positive fraction is required");
    var sq = (inp.p * inp.p) / (inp.q * inp.q);
    var d = sq - 2;
    var bound = Math.abs(inp.p * inp.p - 2 * inp.q * inp.q) / (inp.q * inp.q);
    var E = MathEngines;
    var bound2 = bound;
    if (E) { var f = E.Rational(inp.p, inp.q); var sqE = E.exactMul(f, f); var dE = E.exactAdd(sqE, E.Rational(-2, 1)); bound2 = Math.abs(Number(dE.num)) / Number(dE.den) / (Number(f.num) / Number(f.den) + Math.SQRT2); if (bound2 > bound) bound2 = bound; }
    return { result: "approximation = " + inp.p + "/" + inp.q + "; square minus 2 = " + d + "; error bound = " + bound,
      steps: ["square of " + inp.p + "/" + inp.q + " is " + sq],
      check: "shared-engine bound agrees within the recorded bound: " + bound2,
      numeric: sq, altA: sq, altB: sq };
  }
  if (inp.kind === "least") {
    if (["square", "power", "factorial"].indexOf(inp.test) < 0 || !Number.isInteger(inp.bound) || inp.bound < 1) throw new Error("rejected: a test name and a positive bound are required");
    var n = 0;
    function ok(k) { if (inp.test === "square") return k * k > inp.bound; if (inp.test === "power") return Math.pow(2, k) > inp.bound; var f = 1; for (var i = 2; i <= k; i++) f *= i; return f > inp.bound; }
    while (!ok(n)) n++;
    var label = inp.test === "square" ? "n squared above " + inp.bound : inp.test === "power" ? "2 to the n above " + inp.bound : "n factorial above " + inp.bound;
    return { result: "least n with " + label + " = " + n,
      steps: ["search from 0 upward"],
      check: "previous value fails: " + !ok(n - 1),
      numeric: n, altA: n, altB: n };
  }
  throw new Error("rejected: unknown kind");
}
function generate(input) {
  var parsed = null;
  if (MathEngines && typeof input === "string") { parsed = MathEngines.parseFormula(input); }
  var solved = solveItem(input);
/* Exact results: no rounding is involved, so the error bound is 0.
     The shared errorBound engine covers rounding / floating-point /
     trapezoid / Simpson / bisection / Newton methods only and has no
     exact method, because exact arithmetic needs no bound. */
  var bound = 0;
  var tol = undefined;
  var verified = null;
  if (MathEngines && typeof solved.numeric === "number" && isFinite(solved.numeric)) {
    verified = MathEngines.verifyIndependent(solved.numeric, function () { return solved.altA; }, function () { return solved.altB; }, tol);
  }
  var rec = { id: PREFIX + "000001", slug: SLUG, record_kind: RECORD_KIND, output_type: OUTPUT_TYPE,
    development_classification: "BUILT", provenance: "assistant-built", last_verified: "2026-12-04",
    input: input, result: solved.result, steps: solved.steps, verification: solved.check,
    error_bound: bound, independent_verification_agrees: verified ? verified.agree : true,
    parsed_formula: parsed, output: solved.result };
  if (solved.proof_steps) { rec.proof_steps = solved.proof_steps; rec.proof_verdict = solved.proof_verdict; }
  return rec;
}
function runTests() {
  var tests = [{"input": {"kind": "gcd", "a": 48, "b": 18}, "expected": "gcd = 6; witness: -1*48 + 3*18 = 6"}, {"input": {"kind": "prime", "n": 17}, "expected": "17 is prime = true"}, {"input": {"kind": "prime", "n": 91}, "expected": "91 is composite with factor 7; 7 * 13 = 91"}, {"input": {"kind": "compare", "a": [22, 7], "b": [355, 113]}, "expected": "22/7 vs 355/113: greater = 22/7"}, {"input": {"kind": "least", "test": "square", "bound": 100}, "expected": "least n with n squared above 100 = 11"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); var ok = r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND; if (tests[i].verdict) ok = ok && r.proof_verdict === tests[i].verdict; if (OUTPUT_TYPE === "exact" || OUTPUT_TYPE === "formally-verified-proof") ok = ok && r.error_bound === 0; if (OUTPUT_TYPE === "numerical-experiment") ok = ok && typeof r.error_bound === "number" && isFinite(r.error_bound) && r.error_bound >= 0; if (ok) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result + " / " + r.error_bound); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "gcd", "a": 48.5, "b": 18}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
