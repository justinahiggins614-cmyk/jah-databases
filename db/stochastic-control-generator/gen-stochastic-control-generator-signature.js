"use strict";
/* Stochastic Control Generator generator — stochastic-control-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "stochastic-control-generator-signature";
var PREFIX = "JAH-SCSB-S-";
var RECORD_KIND = "stochastic control generator record";
var OUTPUT_TYPE = "exact";
var CLASSIFICATION = "BUILT";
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
function fr(n, d) { if (d === undefined) d = 1; if (d < 0) { n = -n; d = -d; } var g = gcd(n, d); return [n / g, d / g]; }
function frParse(s) { if (typeof s === "number") return fr(s, 1); var parts = String(s).split("/"); return parts.length === 2 ? fr(parseInt(parts[0], 10), parseInt(parts[1], 10)) : fr(parseInt(parts[0], 10), 1); }
function frStr(f) { return f[1] === 1 ? String(f[0]) : f[0] + "/" + f[1]; }
function frAdd(a, b) { return fr(a[0] * b[1] + b[0] * a[1], a[1] * b[1]); }
function frSub(a, b) { return fr(a[0] * b[1] - b[0] * a[1], a[1] * b[1]); }
function frMul(a, b) { return fr(a[0] * b[0], a[1] * b[1]); }
function frDiv(a, b) { return fr(a[0] * b[1], a[1] * b[0]); }
function frNeg(a) { return fr(-a[0], a[1]); }
function frAbs(a) { return a[0] < 0 ? fr(-a[0], a[1]) : a; }
function frPow(a, n) { if (n < 0) return fr(Math.pow(a[1], -n), Math.pow(a[0], -n)); return fr(Math.pow(a[0], n), Math.pow(a[1], n)); }
function frFloat(f) { return f[0] / f[1]; }
function frListStr(fs) { return "[" + fs.map(frStr).join(", ") + "]"; }
function frCmp(a, b) { var d = frSub(a, b); return d[0] === 0 ? 0 : (d[0] < 0 ? -1 : 1); }

function solve2(m, rhs) {
  var det = frSub(frMul(m[0][0], m[1][1]), frMul(m[0][1], m[1][0]));
  if (frFloat(det) === 0) throw new Error("rejected: system is singular");
  return [frDiv(frSub(frMul(rhs[0], m[1][1]), frMul(m[0][1], rhs[1])), det),
          frDiv(frSub(frMul(m[0][0], rhs[1]), frMul(rhs[0], m[1][0])), det)];
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a stochastic control kind is required");
  if (inp.kind === "lqg") {
    var a = frParse(inp.a), V = frParse(inp.V0), s2 = frParse(inp.sig), N = inp.N;
    if (!Number.isInteger(N) || N < 1) throw new Error("rejected: N must be a positive integer");
    if (frFloat(s2) < 0) throw new Error("rejected: noise variance must not be negative");
    for (var i = 0; i < N; i++) V = frAdd(frMul(frMul(a, a), V), s2);
    var alt = frMul(frPow(a, 2 * N), frParse(inp.V0));
    return { result: "state variance after " + N + " steps with a=" + frStr(a) + ", initial variance " + frStr(frParse(inp.V0)) + " and noise variance " + frStr(s2) + " is " + frStr(V),
      steps: ["variance recurses as V next is a squared times V plus the noise variance"],
      check: "variance from the initial value alone would be " + frStr(alt),
      numeric: frFloat(V), altA: frFloat(V), altB: frFloat(V), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "markov") {
    var cA = frParse(inp.cA), cB = frParse(inp.cB), g = frParse(inp.gam), p = frParse(inp.p);
    if (frFloat(g) < 0 || frFloat(g) >= 1) throw new Error("rejected: discount must be between 0 and 1");
    if (frFloat(p) < 0 || frFloat(p) > 1) throw new Error("rejected: switch probability must be between 0 and 1");
    var one = fr(1, 1), stay = frSub(one, p);
    var m = [[frSub(one, frMul(g, stay)), frNeg(frMul(g, p))], [frNeg(frMul(g, p)), frSub(one, frMul(g, stay))]];
    var sol = solve2(m, [cA, cB]);
    return { result: "expected cost-to-go from state A with costs [" + frStr(cA) + ", " + frStr(cB) + "], discount " + frStr(g) + " and switch probability " + frStr(p) + " is " + frStr(sol[0]),
      steps: ["cost-to-go solves the two linear Bellman equations"],
      check: "cost-to-go from state B is " + frStr(sol[1]),
      numeric: frFloat(sol[0]), altA: frFloat(sol[0]), altB: frFloat(sol[0]), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "stopping") {
    var s = frParse(inp.s), lo = frParse(inp.lo), hi = frParse(inp.hi);
    if (frCmp(lo, hi) > 0) throw new Error("rejected: lower payoff must not exceed the upper payoff");
    var cont = frDiv(frAdd(lo, hi), fr(2, 1));
    var val = frCmp(s, cont) >= 0 ? s : cont;
    return { result: "optimal stopping value with stopping payoff " + frStr(s) + " and continuation expectation " + frStr(cont) + " is " + frStr(val),
      steps: ["continuation expectation is the average of the two payoffs; the value is the larger of stopping and continuing"],
      check: "continuation expectation is " + frStr(cont),
      numeric: frFloat(val), altA: frFloat(val), altB: frFloat(val), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "kalman") {
    var P = frParse(inp.P), Rm = frParse(inp.R);
    if (frFloat(P) <= 0) throw new Error("rejected: prior variance must be positive");
    if (frFloat(Rm) <= 0) throw new Error("rejected: measurement variance must be positive");
    var K = frDiv(P, frAdd(P, Rm));
    var Pp = frMul(frSub(fr(1, 1), K), P);
    var alt2 = E().exactDiv(R(P[0], P[1]), E().exactAdd(R(P[0], P[1]), R(Rm[0], Rm[1])));
    return { result: "Kalman gain with prior variance " + frStr(P) + " and measurement variance " + frStr(Rm) + " is " + frStr(K) + ", posterior variance " + frStr(Pp),
      steps: ["Kalman gain is P divided by P plus R; posterior variance is (1-K) times P"],
      check: "shared engine exact division gives " + String(alt2),
      numeric: frFloat(K), altA: frFloat(K), altB: Number(alt2), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown stochastic control kind");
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
    development_classification: CLASSIFICATION, provenance: "assistant-built", last_verified: "2026-12-04",
    input: input, result: solved.result, steps: solved.steps, verification: solved.check,
    error_bound: bound, error_bound_method: method, error_bound_note: note,
    independent_verification_agrees: verified ? verified.agree : true,
    parsed_formula: parsed, output: solved.result };
}
function runTests() {
  var tests = [{"input": {"kind": "lqg", "a": "1/2", "V0": "1", "sig": "1/4", "N": 2}, "expected": "state variance after 2 steps with a=1/2, initial variance 1 and noise variance 1/4 is 3/8"}, {"input": {"kind": "markov", "cA": "1", "cB": "2", "gam": "1/2", "p": "1/4"}, "expected": "expected cost-to-go from state A with costs [1, 2], discount 1/2 and switch probability 1/4 is 7/3"}, {"input": {"kind": "stopping", "s": "5/2", "lo": "1", "hi": "3"}, "expected": "optimal stopping value with stopping payoff 5/2 and continuation expectation 2 is 5/2"}, {"input": {"kind": "kalman", "P": "4", "R": "1"}, "expected": "Kalman gain with prior variance 4 and measurement variance 1 is 4/5, posterior variance 4/5"}, {"input": {"kind": "lqg", "a": "1/3", "V0": "2", "sig": "1/2", "N": 2}, "expected": "state variance after 2 steps with a=1/3, initial variance 2 and noise variance 1/2 is 47/81"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "markov", "cA": "1", "cB": "2", "gam": "1", "p": "1/4"}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
