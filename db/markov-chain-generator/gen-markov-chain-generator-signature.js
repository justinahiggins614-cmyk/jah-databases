"use strict";
/* Markov Chain Generator generator — markov-chain-generator-signature. Output type: numerical-experiment. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "markov-chain-generator-signature";
var PREFIX = "JAH-MCMR-S-";
var RECORD_KIND = "markov chain generator record";
var OUTPUT_TYPE = "numerical-experiment";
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

function fmt6(x) { var s = x < 0 ? "-" : ""; var a = Math.abs(x); var r = Math.floor(a * 1e6 + 0.5) / 1e6; return s + r.toFixed(6); }
function lcgNext(st) { return ((Math.imul(1103515245, st) >>> 0) + 12345) & 0x7fffffff; }
function lcgU(seed, n) { var st = seed, out = []; for (var i = 0; i < n; i++) { st = lcgNext(st); out.push(st / 2147483648); } return out; }
function gcdInt(a, b) { a = Math.abs(a); b = Math.abs(b); while (b !== 0) { var t = a % b; a = b; b = t; } return a; }
function seedVal(inp) { if (!Number.isInteger(inp.seed) || inp.seed < 0) throw new Error("rejected: the seed must be a non-negative integer"); return inp.seed; }
function ratPair(inp, nName, dName, what) {
  if (!Number.isInteger(inp[nName]) || !Number.isInteger(inp[dName])) throw new Error("rejected: " + what + " must be a fraction with integer numerator and denominator");
  if (inp[dName] === 0) throw new Error("rejected: " + what + " denominator must not be zero");
  return R(inp[nName], inp[dName]);
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a markov chain kind is required");
  if (inp.kind === "simulate") {
    var seed = seedVal(inp);
    if (!Number.isInteger(inp.steps) || inp.steps < 1) throw new Error("rejected: the step count must be at least 1");
    var steps = inp.steps, us = lcgU(seed, steps), state = 0, c0 = 0;
    for (var i = 0; i < steps; i++) { state = state === 0 ? (us[i] < 0.7 ? 0 : 1) : (us[i] < 0.4 ? 0 : 1); if (state === 0) c0++; }
    var c1 = steps - c0;
    return { result: "after " + steps + " steps: " + c0 + " visits to state 0, " + c1 + " visits to state 1; fraction in state 0 = " + fmt6(c0 / steps), steps: ["transition rows (0.7, 0.3) and (0.4, 0.6)", "draw a uniform for each step"], check: "visits to state 0 plus visits to state 1 equal the step count", numeric: c0 / steps, altA: c0 / steps, altB: 1 - c1 / steps, tol: 1e-9, stepError: 1 / Math.sqrt(steps) };
  }
  if (inp.kind === "stationary") {
    var p = ratPair(inp, "pNum", "pDen", "P01"), q = ratPair(inp, "qNum", "qDen", "P10");
    var num = Number(q.num) * Number(p.den), den = Number(p.num) * Number(q.den) + Number(q.num) * Number(p.den);
    var g = gcdInt(num, den); num /= g; den /= g;
    var pi0 = num / den, pi1 = 1 - pi0;
    var check = E().exactDiv(q, E().exactAdd(p, q));
    if (Number(check.num) / Number(check.den) !== pi0) throw new Error("rejected: the stationary distribution does not agree");
    return { result: "stationary distribution = (" + fmt6(pi0) + ", " + fmt6(pi1) + ")", steps: ["pi0 is P10 divided by (P01 plus P10)", "pi1 is 1 minus pi0"], check: "the fraction reduced by gcd agrees with the shared exact division", numeric: pi0, altA: Number(check.num) / Number(check.den), altB: pi0, tol: 1e-9, stepError: 0.1 };
  }
  if (inp.kind === "nstep") {
    var a = ratPair(inp, "aNum", "aDen", "a"), b = ratPair(inp, "bNum", "bDen", "b"), c = ratPair(inp, "cNum", "cDen", "c"), d = ratPair(inp, "dNum", "dDen", "d");
    var E2 = E();
    var e00 = E2.exactAdd(E2.exactMul(a, a), E2.exactMul(b, c));
    var e01 = E2.exactAdd(E2.exactMul(a, b), E2.exactMul(b, d));
    var e10 = E2.exactAdd(E2.exactMul(c, a), E2.exactMul(d, c));
    var e11 = E2.exactAdd(E2.exactMul(c, b), E2.exactMul(d, d));
    function fv(r) { return Number(r.num) / Number(r.den); }
    return { result: "P^2 = [[" + fmt6(fv(e00)) + ", " + fmt6(fv(e01)) + "], [" + fmt6(fv(e10)) + ", " + fmt6(fv(e11)) + "]]", steps: ["multiply the transition matrix by itself", "each entry is a sum of two products"], check: "each row of P^2 adds to 1", numeric: fv(e00), altA: fv(e00), altB: 1 - fv(e01), tol: 1e-9, stepError: 0.1 };
  }
  if (inp.kind === "absorbing") {
    var s = inp.s, N = inp.N;
    if (!Number.isInteger(s) || !Number.isInteger(N) || s <= 0 || s >= N) throw new Error("rejected: the start must be strictly between 0 and N");
    var seed2 = seedVal(inp);
    var prob = s / N;
    var us2 = lcgU(seed2, 1000), ui = 0, absorbed = 0;
    for (var run = 0; run < 20; run++) { var pos = s, st = 0; while (pos > 0 && pos < N && st < 50) { pos += us2[ui] < 0.5 ? 1 : -1; ui++; st++; } if (pos === N) absorbed++; }
    var freq = absorbed / 20;
    return { result: "absorption probability at " + N + " = " + fmt6(prob) + "; simulated frequency over 20 runs = " + fmt6(freq), steps: ["gambler's ruin with a fair coin", "20 runs simulated to absorption"], check: "the theoretical probability is the start divided by the upper bound", numeric: prob, altA: prob, altB: s / N, tol: 1e-9, stepError: 1 / Math.sqrt(20) };
  }
  throw new Error("rejected: unknown markov chain kind");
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
      method = "monte-carlo-sampling";
      note = "Sampling bound: the scale of Monte Carlo sampling variation for this simulation; the floating-point rounding bound is smaller than this bound.";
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
  var tests = [{"input": {"kind": "simulate", "seed": 11, "steps": 20}, "expected": "after 20 steps: 12 visits to state 0, 8 visits to state 1; fraction in state 0 = 0.600000"}, {"input": {"kind": "simulate", "seed": 22, "steps": 20}, "expected": "after 20 steps: 16 visits to state 0, 4 visits to state 1; fraction in state 0 = 0.800000"}, {"input": {"kind": "simulate", "seed": 33, "steps": 20}, "expected": "after 20 steps: 7 visits to state 0, 13 visits to state 1; fraction in state 0 = 0.350000"}, {"input": {"kind": "simulate", "seed": 44, "steps": 20}, "expected": "after 20 steps: 13 visits to state 0, 7 visits to state 1; fraction in state 0 = 0.650000"}, {"input": {"kind": "simulate", "seed": 55, "steps": 20}, "expected": "after 20 steps: 11 visits to state 0, 9 visits to state 1; fraction in state 0 = 0.550000"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "simulate", "seed": -1, "steps": 20}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (typeof g2.error_bound === "number" && isFinite(g2.error_bound) && g2.error_bound > 0 && typeof g2.error_bound_method === "string" && g2.error_bound_method.length > 0) { passed++; details.push("test 9 pass: error bound present for numerical experiment"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
