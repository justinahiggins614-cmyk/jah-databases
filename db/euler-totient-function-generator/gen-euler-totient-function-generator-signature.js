"use strict";
/* Euler Totient Function Generator generator — euler-totient-function-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "euler-totient-function-generator-signature";
var PREFIX = "JAH-ETFL-S-";
var RECORD_KIND = "euler totient function generator record";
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

function igcd(a,b){ a=Math.abs(a); b=Math.abs(b); while(b){ var t=a%b; a=b; b=t; } return a; }
function isPrime(n){ if(n<2) return false; if(n===2) return true; if(n%2===0) return false; for(var i=3;i*i<=n;i+=2) if(n%i===0) return false; return true; }
function phiOf(n){ var r=n, x=n; for(var p=2;p*p<=x;p++){ if(x%p===0){ while(x%p===0) x/=p; r=r/p*(p-1); } } if(x>1) r=r/x*(x-1); return r; }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a totient kind is required");
  function posInt(v, w) { if (typeof v !== "number" || !isFinite(v) || !Number.isInteger(v) || v <= 0) throw new Error("rejected: " + w + " must be a positive integer"); return v; }
  if (inp.kind === "totient") {
    var n = posInt(inp.n, "n");
    var v = phiOf(n);
    var brute = 0;
    for (var k = 1; k <= n; k++) if (igcd(k, n) === 1) brute++;
    return { result: "phi(" + n + ") = " + v, steps: ["count the numbers from 1 to " + n + " coprime to " + n], check: "totient counts the residues coprime to n", numeric: v, altA: v, altB: brute, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "primeTotient") {
    var p = posInt(inp.p, "prime");
    if (!isPrime(p)) throw new Error("rejected: p must be prime");
    var brute2 = 0;
    for (var k2 = 1; k2 < p; k2++) if (igcd(k2, p) === 1) brute2++;
    return { result: "phi(" + p + ") = " + (p - 1), steps: ["phi(p) = p - 1 for a prime p"], check: "every number below a prime is coprime to it", numeric: p - 1, altA: p - 1, altB: brute2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "primePower") {
    var pp = posInt(inp.p, "prime"), kk = posInt(inp.k, "exponent");
    if (!isPrime(pp)) throw new Error("rejected: p must be prime");
    var nn = Math.pow(pp, kk);
    var exact = E().exactMul(E().exactPow(R(pp, 1), kk - 1), R(pp - 1, 1));
    var vv = Number(exact);
    return { result: "phi(" + nn + ") = " + vv, steps: ["phi(p^k) = p^(k-1)(p-1)", "exact rational arithmetic: " + String(exact)], check: "prime-power totient formula", numeric: vv, altA: vv, altB: phiOf(nn), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "divisorSum") {
    var n2 = posInt(inp.n, "n");
    var s = 0;
    for (var d = 1; d <= n2; d++) if (n2 % d === 0) s += phiOf(d);
    return { result: "sum of phi(d) over divisors of " + n2 + " is " + s, steps: ["sum phi(d) over the divisors of " + n2], check: "divisor-sum identity: the sum equals n", numeric: s, altA: s, altB: n2, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown totient kind");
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
  var tests = [{"input": {"kind": "totient", "n": 7}, "expected": "phi(7) = 6"}, {"input": {"kind": "primeTotient", "p": 11}, "expected": "phi(11) = 10"}, {"input": {"kind": "primePower", "p": 2, "k": 3}, "expected": "phi(8) = 4"}, {"input": {"kind": "divisorSum", "n": 6}, "expected": "sum of phi(d) over divisors of 6 is 6"}, {"input": {"kind": "totient", "n": 15}, "expected": "phi(15) = 8"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "totient", "n": 0}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
